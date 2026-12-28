import { RpcError } from '@mysten/sui/grpc';
import { fromBase64 } from '@mysten/sui/utils';

/**
 * Decodificación mínima de `grpc-status-details-bin` (un `google.rpc.Status` con detalles `Any`): alcanza para leer el
 * `ErrorInfo.reason` que el nodo pone en `OUT_OF_RANGE` (#76). Status, Any y ErrorInfo solo usan campos length-delimited
 * y varint en el camino que leemos.
 */

/** `reason` con el que el nodo avisa que el checkpoint pedido está por encima de su último checkpoint indexado. */
export const ABOVE_LATEST_AVAILABLE_REASON = 'ABOVE_LATEST_AVAILABLE';

const ERROR_INFO_TYPE_URL_SUFFIX = 'google.rpc.ErrorInfo';

type LengthDelimitedField = { field: number; value: Uint8Array };

function readVarint(bytes: Uint8Array, start: number): { value: number; next: number } | null {
  let value = 0;
  let shift = 0;
  for (let i = start; i < bytes.length && shift <= 28; i += 1, shift += 7) {
    const byte = bytes[i];
    if (byte === undefined) return null;
    value |= (byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return { value: value >>> 0, next: i + 1 };
  }
  return null;
}

/** Campos length-delimited de un mensaje protobuf; los otros wire types se saltan, y un mensaje truncado da `[]`. */
function lengthDelimitedFields(bytes: Uint8Array): LengthDelimitedField[] {
  const fields: LengthDelimitedField[] = [];
  let offset = 0;
  while (offset < bytes.length) {
    const tag = readVarint(bytes, offset);
    if (tag === null) return [];
    const field = tag.value >>> 3;
    const wire = tag.value & 0x7;
    offset = tag.next;
    if (wire === 2) {
      const length = readVarint(bytes, offset);
      if (length === null || length.next + length.value > bytes.length) return [];
      fields.push({ field, value: bytes.slice(length.next, length.next + length.value) });
      offset = length.next + length.value;
    } else if (wire === 0) {
      const skipped = readVarint(bytes, offset);
      if (skipped === null) return [];
      offset = skipped.next;
    } else if (wire === 1) {
      offset += 8;
    } else if (wire === 5) {
      offset += 4;
    } else {
      return [];
    }
  }
  return fields;
}

/**
 * `ErrorInfo.reason` de `grpc-status-details-bin` (`Status.details[].value`), o `null` si el nodo no lo trae, el base64
 * no decodifica, el protobuf está truncado o el `Any` no es un `google.rpc.ErrorInfo`. El SDK entrega los trailers como
 * texto base64 en `RpcError.meta`.
 *
 * No se exige un `ErrorInfo.domain` concreto: el dominio es informativo y el `type_url` ya identifica el mensaje; los
 * `reason` de `ListEvents` (`ABOVE_LATEST_AVAILABLE`/`BELOW_EARLIEST_AVAILABLE`) son propios de este nodo.
 */
export function errorInfoReason(error: RpcError): string | null {
  const meta = error.meta as Record<string, unknown> | undefined;
  if (!meta) return null;
  const key = Object.keys(meta).find((name) => name.toLowerCase() === 'grpc-status-details-bin');
  if (!key) return null;
  const raw = meta[key];
  const encoded: unknown = Array.isArray(raw) ? (raw as unknown[])[0] : raw;
  if (typeof encoded !== 'string' || encoded.length === 0) return null;
  let bytes: Uint8Array;
  try {
    bytes = fromBase64(encoded);
  } catch {
    return null;
  }
  const decoder = new TextDecoder();
  for (const detail of lengthDelimitedFields(bytes)) {
    if (detail.field !== 3) continue;
    let typeUrl = '';
    let payload: Uint8Array | null = null;
    for (const field of lengthDelimitedFields(detail.value)) {
      if (field.field === 1) typeUrl = decoder.decode(field.value);
      else if (field.field === 2) payload = field.value;
    }
    if (payload === null || !typeUrl.endsWith(ERROR_INFO_TYPE_URL_SUFFIX)) continue;
    for (const field of lengthDelimitedFields(payload)) {
      if (field.field === 1) return decoder.decode(field.value);
    }
  }
  return null;
}
