# Revisión del MAYOR: `documents/HANDOFF_MULTIGAME_147.md` v1

## Veredicto: APPROVE CON CAMBIOS (2026-12-28)

Refs #73. Branch `feature/issue-73-multigame`, HEAD `3720b44`; handoff v1 sin commitear, 406 líneas, sha256 `b9839c9bf3bc`. Lo leí entero. Primera ronda: no hay hallazgos anteriores.

### Resumen
- El alcance es correcto en lo esencial: costo, SEG-5, reservas, reglas del nodo y clique caliente se re-miden sobre una PV 147 medida. Ningún paso deja que un agente toque testnet. **0 🔴, 5 🟠, 9 🟡, 6 🔵**; los cinco 🟠 se corrigen **antes de arrancar al DEV**.
- **Gas de la PV 147:** nada de lo que el §2 justifica con #94 queda invalidado, pero el MID espera el efecto contrario al que muestra el fuente. El cargo por tipos solo cuenta nodos por encima de 2 y `duel`/`coinflip` no los superan en su propio código; lo esperable es gas **igual** y, por lo tanto, la rama reducida **3b-min**.
- El cambio de la 147 que sí afecta al owner es otro: el presupuesto mínimo al firmar y el cobro del cargo también con error temprano. La sonda 2.5b, como está, mide solo una parte y puede dejar una frase falsa en el runbook.

## Hallazgos

Las líneas sin archivo son del handoff v1.

| # | Regla | Archivo:Líneas | Problema | Corrección esperada |
|---|---|---|---|---|
| H-1 🟠 | SEG-4, PROY-20 | `:189` (2.5b), `:215` (4.1 c), `:218`; `contracts/README.md:1497-1503` | **La sonda prueba un solo presupuesto (`P`) y con eso reescribe una frase que habla de otro rango.** Con `P` = 1 060 000 000 el nodo rechaza al firmar: el mínimo es `P` + 1 000 000 = 1 061 000 000 (`check_pre_execution_charge`). El README habla de un presupuesto **menor que el neto**, que también incluye de 1 061 000 000 a ≈ 1 145 679 461: ahí la transacción **se envía, falla y cobra**. **Escenario:** 2.5b da "rechazada sin cobro", 4.1 (c) lo escribe como regla general y el owner cree que un presupuesto corto es gratis. Además, "se pierde el presupuesto entero" vale si el gas se agota en la ejecución; si se agota en el almacenamiento, el snapshot `execution_oog.snap` (tareas 8 y 9) cobra cargo + cómputo + almacenamiento de la moneda de gas. | 2.5b con **dos puntos**, los dos antes de 2.6 y con `Pub.v1.probe.toml`: (a) `P` = 1 060 000 000 ⇒ rechazo al firmar, mínimo 1 061 000 000, saldo igual; (b) **1 100 000 000** ⇒ enviada, `InsufficientGas`, con digest, `gasUsed` y saldo antes y después (esperado ≈ 1 061 000 000 más el almacenamiento de los objetos mutados, no 1 100 000 000). Un éxito en cualquiera es S-5. 4.1 (c) describe los **tres** tramos: bajo el mínimo, entre el mínimo y el neto, y desde el neto. |
| H-2 🟠 | Regla de evidencia, SEG-5 | `:10`, `:57` (M-9, última frase), `:190`, `:201`, `:202`, `:351` | **Expectativa invertida y causa escrita de antemano.** "Casi seguro mueve el gas de `duel`" no se sostiene con el fuente (ver "La pregunta del gas"). El upgrade tampoco debería cambiar: no ejecuta genéricos del paquete. **Escenario:** `E` sale distinto, el DEV anota "cargo por instanciaciones genéricas" porque el handoff se lo ofrece, y un cambio real (paquete base, framework, dependencias) pasa sin investigar antes de un paso irreversible. En 3.3, el motivo "la 147 agrega el cargo previo" tampoco aplica al atacante: ese cargo es 0 sin `Publish`/`Upgrade` ni los objetos `0xfa`/`0xcf`. | (1) Escribir la **predicción**: publicar, `E`, `R`, `B` y las transacciones de `duel` iguales a la PV 146. (2) Borrar las causas de ejemplo de 2.6 y 3.4 y el texto fijo del commit 2: una diferencia se declara "sin explicar" salvo prueba. (3) Una diferencia de **cómputo o `storageCost`** en publicar o en el upgrade no es S-5, pero **se espera al orquestador en el punto de control 2** antes de abrir G-2. (4) M-9: la rama esperada es **3b-min**. |
| H-3 🟠 | PROY-20, SEG-4 | `:215` (4.1 c), `:284`; `contracts/README.md:1526-1531` | **La cota de STOP de U3 no está entre los pasajes a editar.** El README fija `E` = 1 146 667 363 ± 20 000 000 como "la última señal barata antes de algo irreversible". 4.1 cita U2.5, `:1566` y `:1619`, pero no U3. **Escenario:** el `E` de la 147 cambia, U2.5 se actualiza y U3 queda con la cifra vieja: el owner tiene un STOP falso o compara contra un número que no es el de su red. | Agregar a 4.1 (c) y al DoD: `:1526-1531` con el `E` medido y "PV 147", también si la cifra no cambia. Agregar `:1168` por su frase "≈ 1,06 SUI … no medido", no solo por la versión. `:1512` queda "no medido" salvo que se mida. |
| H-4 🟠 | FLUJO §5, PROY-19 | `:49`, `:153`, `:165`, `:172` | **El scratchpad está vacío hoy.** No existen `capture.sh`, `forma.sh`, `audit_dev.sh`, el log de los 7 rojos ni los temporales del MID. **Escenarios:** (a) el DEV se frena en 1.0; (b) un reinicio a mitad de la tarea borra `_parte1` a `_parte3` y los anexos, y con ellos la evidencia de G-1. | Precondición del orquestador: recrear los tres scripts con Write y pasar su sha256 en el mensaje de arranque. En cada punto de control, el orquestador revisa la parte y la guarda en `documents/REPORTES_MULTIGAME_147.md` **antes** de autorizar la siguiente TASK. El `<SMOKE_DIR>` de G-1 se borra recién después. |
| H-5 🟠 | SEG-4 | `:57` (M-9), `:108`, `:209` | **3b-min, que es la rama probable (H-2), no ejecuta ninguna salida por reloj que mueva fondos.** `claim_timeout` y `refund_stalled` solo aparecen rechazadas en AT-1 y AT-2. Son parte de lo que el upgrade congela, el sandbox ya está publicado en esa génesis y el costo de medirlas es bajo. | En 3b-min agregar, **antes de D1/D2**, **C2** (`claim_timeout` exitoso de un tercero) y **C4** (`refund_stalled` exitoso tras la gracia), con las formas de 146 3b.3: unas 8 transacciones y dos esperas cortas. Comparar estado, montos y `gasUsed` con `claimTimeoutByThirdParty` (1 000 000 / 6 399 200 / 5 235 876) y `refundStalledOnePendingAfterGrace` (1 000 000 / 5 616 400 / 3 708 429) de la `duel-clock` de `HEAD`. Otro resultado: S-13 (b). El resto de C1-C8 y la captura sí se pueden omitir. |
| H-6 🟡 | PROY-18 | `:220` (4.6) | **El comando no ve lo que tiene que detectar.** `git diff C′..HEAD` compara commits y el DEV no commitea: si 3.7 edita un test de `app`, la salida sigue vacía y se "justifica" por error. | Comparar contra el **árbol de trabajo**: `git diff --name-only 6f89dc3c3ae762348c189e9a8165cfc11d2983b8 -- <rutas>` (sin `..HEAD`), más `git ls-files --others --exclude-standard -- app`. |
| H-7 🟡 | Regla de evidencia | `:110` (fila 18), `:199`, `:202` | El control cruzado usa tres transacciones `legacy*`, que cubren solo `accept` y `cancel` de `game`. G-2 ya ejecuta más tipos sobre una PV medida y no los compara. | En 3.1 y 3.4 tabular también cómputo y `storageCost` de `createOpen`, `createInvite`, `cancel` y `accept` de las partidas viejas contra `game-tx`, y de `update_fee_rate` contra `updateFeeRate` de `house-admin` (1 000 000 / 3 807 600). No agrega transacciones. |
| H-8 🟡 | PROY-9 | `:122` | Al mapa le falta `contracts/scripts/deployment.test.mjs:706`, la regex con el prefijo abreviado `0x5fc4` del paquete viejo. Ya rompió la primera corrida en la 146 (172/173) y la búsqueda por valores completos no lo encuentra. Tampoco nombra el comentario `:356` ni `publish.test.mjs:1045-1048`. | Agregarlos como **E**. En 1.7, buscar además los **6 primeros caracteres** (`0x` + 4 hex) de cada ID viejo. |
| H-9 🟡 | SEG-4 | `:68` (Q-5), `:218` (4.4), `:403` | La regla (i) cubre **un** intento, y el handoff deja abierto cómo calcular el saldo con reintento. | Dos cifras con fórmula: ver la respuesta 7. |
| H-10 🟡 | SEG-4, PROY-20 | `:215` (4.1 c); `contracts/README.md:1503-1510` | Juntar monedas es un paso probable del owner y solo se verificó **en la ayuda** de la CLI. Releer la ayuda de la 1.86.1 no prueba que funcione ni cuánto cuesta. | En G-1, después de 2.8 y con monedas de una cuenta de la génesis, ejecutar una vez cada forma: `merge-coin` y el PTB que junta sobre la moneda de gas. Pegar estado y `gasUsed`, sin cuentas. |
| H-11 🟡 | SEG-3 | `:159` (C-7) | El control de direcciones lee `$SMOKE_DIR/addresses.json`, un archivo que ningún paso crea (no figura en 146 ni en `agents.md`). Sin él, el control queda en 0 y no prueba nada. | En 2.1 y 3.1: `suic addresses --json > "$SMOKE_DIR/addresses.json"` (sin pegarlo) y comprobar 5 entradas. |
| H-12 🟡 | FLUJO §4 | `:58` (M-10), `:137`, `:185` | `agents.md` §3 paso 7 manda `rm -rf <SMOKE_DIR>` y `rm -f` de `localnet.json`; el paso 4 manda `git checkout -- contracts/Move.lock`; y las recetas de 146 (2.10, 3.8) también borran. El handoff las cita como receta. | Una frase en M-10: "M-10 y S-3 (a) **mandan sobre** `agents.md` §3 pasos 4 y 7 y sobre los cierres de 146". Antes de cada `mv`, `test ! -e` del destino. |
| H-13 🟡 | C-3 | `:155`, `:184`, `:188`, `:200` | El hash en el mismo comando está resuelto para `suic`, pero no para `SUI_BIN="$SUI" … publish.mjs`, la génesis ni `exec "$SUI" start`, que usan el binario sin pasar por la función. | Definir en `env.sh` una guarda `sui_ok` (hash de `$SUI`) y exigir `sui_ok &&` en esos tres casos. |
| H-14 🟡 | FLUJO §3, PROY-21 | `:154` (C-2), `:135` (S-2), `:203`, `:347` | **La reanudación choca con S-2.** Tras la TASK-2 el árbol queda con 7 archivos modificados, y si el orquestador ya commiteó, HEAD deja de ser "solo docs". Una sesión nueva que empiece por la TASK-3 frena sin motivo. | En el punto de control 2: revisión del MID, **commit 1** y recién entonces la TASK-3. C-2 y S-2 aceptan "`3720b44`, commits de docs y el commit 1", con el SHA en el mensaje de reanudación. |
| Sug-1 🔵 | — | `:184`, `:138` | El rechazo de la publicación del cliente 1.83.0 por `GasBudgetTooLow` es improbable: `B_pub` 1 088 246 000 supera el mínimo de 1 041 000 000. | Dejar la sonda 2.2 y quitar esa hipótesis. |
| Sug-2 🔵 | — | `:69` | Q-8 cita "4.1 f"; la P-1 está en 4.1 **(e)**. | Corregir. |
| Sug-3 🔵 | — | `:37` | `grep -c '#\[test'` da 41 + 187 + 58 + 27 = 313, porque cuenta un `#[test_only]` por archivo. Los tests son 309. | Citar `grep -cE '^\s*#\[test(\]|,)'`. |
| Sug-4 🔵 | — | `:215` (b) | `contracts/README.md:1214` ya dice 1.86.1 en esta rama. | Pasarla a "V". |
| Sug-5 🔵 | — | `:207` (3b.1) | Hay un control más barato y más fuerte para el fuente del sandbox. | Exigir que el `sha256` de `testgame.move` extraído empiece con `38fa6bfea70adf27`, el valor de la corrida de la 146. Lo comprobé sobre `:663-722`. |
| Sug-6 🔵 | — | `:29`, `:383` | Dato de red del 12-19. | Actualizar a la época 1327 (2026-12-28), y ver "PR #98" abajo. |

## La pregunta del gas de la PV 147

**¿Hay algo justificado con #94 que dependa de un cobro nuevo de la PV 147? No, con H-7 aplicado.** Leí el fuente del tag `testnet-v1.86.1` y el `compare` con `testnet-v1.86.0` (8 commits, 91 archivos).

**1. "Charge for type instantiations"** (`type_instantiation_charge_threshold = Some(2)`)
- Se cobran solo los nodos de tipo **estrictamente por encima de 2**, a una instrucción por nodo (`dispatch_tables.rs`, `gas_meter.rs`).
- En `duel.move` y `coinflip.move` las instanciaciones propias tienen 1 o 2 nodos: `Coinflip`, `SUI`, `address`, `Coin<SUI>`, `Duel<Coinflip>`, `DuelResolved<Coinflip>`. **Cargo propio: 0.**
- El único caso que encontré por encima de 2 está en el framework: `Field<u64, RandomInner>` (3 nodos), al leer `Random` dentro de `accept`. Es una instrucción, ocurre **antes del sorteo** y es igual para los dos resultados.
- Todas las transacciones de `duel-tx`, `duel-clock` y `game-tx` pagan 1 000 000 de cómputo, el mínimo. Un aumento chico queda oculto bajo ese piso.
- Referencia de magnitud: el snapshot de Mysten con 1 000 objetos dinámicos pasa de 128 300 000 a 128 400 000.

**2. "Charge the pre-execution charge to transactions with an early error"**
- El cargo previo es distinto de 0 solo con comandos `Publish`/`Upgrade` o con `0xfa`/`0xcf` como entrada mutable. `create`, `accept`, `cancel`, los ataques y las salidas por reloj no lo pagan.
- **Sí alcanza al upgrade del owner:** antes, un error temprano no pagaba `P`; ahora sí. 2.8 mide otro caso, un fallo **durante** la ejecución (`in command 1`). El texto de 4.1 (c) tiene que separarlos: "medido en #73" para el reintento y "según el fuente del tag, no medido" para el error temprano.

**3. Presupuesto mínimo al firmar.** No figura en el changelog de dos líneas, pero está en `sui-transaction-checks`: ver H-1.

| Tema | ¿Afectado? | Tratamiento |
|---|---|---|
| Costo del upgrade | No se espera cambio de `E`, `R`, `B`; sí cambian las reglas de fallo | Se re-mide (bien); H-1, H-2, H-3 |
| `accept`/`create` y sus reservas | No se espera cambio (brutos 7 399 200 y 4 397 200 contra 10 000 000) | Se re-mide (bien) |
| SEG-5: gas por resultado y umbral | El único cargo hallado es previo al sorteo y simétrico | Se re-mide (bien); una asimetría sigue siendo S-6 (b) |
| Clique caliente | La regla no cambia en el diff | Se re-mide siempre (bien) |
| Fixtures A/B/C | #94 no midió la PV de su localnet; el snapshot de génesis del tag pasa de 146 a 147 | Se justifica con H-7 |

El "gas igual" de #94 es débil por otra razón: con todas las transacciones en el cómputo mínimo, ese resultado **no prueba en qué PV corrió**. Por eso hace falta la PV leída por gRPC en cada génesis, que el handoff ya exige.

## Respuestas a las preguntas del MID

1. **Alcance: sí, con cambios.** El reloj, los códigos de aborto, `Move.lock` y la imagen no dependen de la 147: el diff no toca framework, empaquetado ni compilador, y `checkpoint_seq` es un campo de planificación. Pero el changelog de dos líneas **no alcanza** como criterio, porque no menciona el mínimo al firmar. El criterio debe ser el changelog **más** el diff de `sui-transaction-checks` y `sui-adapter`.
2. **Grupos A/B/C: alcanza, con H-7.** No pido una G-3.
3. **M-4′: de acuerdo** con la recaptura real. Una salida de la 1.86.0 rotulada 1.86.1 sería un dato falso, y G-1 se corre igual.
4. **M-9: acepto omitir la tabla C1-C8 completa y `duel-clock`, pero no C2 ni C4** (H-5). El coinflip no usa reloj y el bytecode tiene que dar idéntico (1.2b), así que el riesgo es bajo; aun así son salidas de fondos que quedan congeladas y cuestan poco de medir.
5. **Sandbox: sí, alcanza.** Con el hash de Sug-5 la fidelidad del fuente queda probada byte a byte.
6. **Sonda antes del upgrade: sí, antes de 2.6.** Un fallo no avanza el contenido del `UpgradeCap`; solo sube la versión del objeto. Después de 2.8 fallaría por `PackageIDDoesNotMatch` y no por gas. Va después de 2.5, para no alterar la medición de `E`, y con dos puntos (H-1).
7. **Saldo: la regla (i) queda como mínimo para un intento, y se agrega una cifra recomendada con reintento.**
   - `S1` = ⌈máx(`B`, `E`, `R`) × 1,2⌉, al alza a 0,05 SUI, en una sola moneda. Con las cifras de la PV 146: 1,40 SUI.
   - `S2` = `S1` + máx(`B`, costo medido del reintento), al alza a 0,05 SUI. Con las cifras de la PV 146: 1,40 + 1,1477 ⇒ **2,55 SUI**. Se usa `B` porque es lo máximo que puede perder un envío, y después del fallo todavía queda `S1`.
   - Lo que falta pedir es la cifra elegida **menos lo que ya esté disponible**, más el gas de juntar monedas y ≈ 0,05 SUI por cuenta para el smoke. Lo calcula el orquestador fuera del repo (C-6).
   - Para que sea defendible, el DEV mide: `E`/`R`/`B` en G-1 y G-2, el reintento con su `gasUsed`, los dos puntos de 2.5b, el precio de gas de testnet y las dos formas de juntar monedas (H-10).
   - Atenuante: `publish.mjs upgrade` corta si su dry run falla, así que el intento fallido pagado es poco probable, no imposible.
8. **`check-deploy-image.sh`: alcanza la justificación** más la corrida de la CI (job `deploy-image`), con el comando corregido (H-6).
9. **P-1: ningún inconveniente en no editarla.** Pero no hace falta una redacción nueva del DEV: ya existe la de #94 (`git show ef0e8c3:documents/HANDOFF_TOOLCHAIN_147.md`, `:682`). Dos textos en circulación confunden la aprobación. El reporte cita ese y solo señala si algo dejó de ser cierto.
10. **Borrados: sí, es suficiente**, con H-12.

## Lo que cambia respecto de lo que justifica el MID

| Ítem | MID | MAYOR |
|---|---|---|
| `claim_timeout` y `refund_stalled` exitosos en 3b-min | Se justifica | **Se re-mide** (C2 y C4) |
| Presupuesto entre el mínimo y el neto | Implícito en la sonda con `P` | **Se re-mide** (segundo punto) |
| Juntar monedas | Se relee la ayuda | **Se ejecuta** en G-1 |
| Fixtures A/B/C | Tres `legacy*` | Se justifica, comparando los tipos que G-2 ya ejecuta |
| Resto de C1-C8, `duel-clock`, imagen, `Move.lock`, código de `app` | Se justifica | Igual |

## P-1
- La regla está en `contracts/README.md:1236-1239` en esta rama. El handoff cumple `D-20261219-03`: sin el texto aprobado por el owner, no se edita (`:69`, `:215`).
- El texto propuesto en #94 **sigue siendo correcto**: usa la PV máxima de la CLI, explica que el lock puede estar en un piso menor y coincide con U2.1 (`:1465-1468`). `documents/STATUS.md:27` y `:32` tienen los datos a los que remite. Reemplaza el párrafo entero.
- El owner aprobó **dónde** se reescribe, no **el texto**. Esa aprobación sigue pendiente.

## PR #98
El handoff debería preverlo. El PR cambia `app/src/sui/eventScan.ts` en `requestOrPruned` e `isHistoryPruned` y en el import de `readErrors`; #73 también cambia `requestOrPruned` y ese import, así que **el conflicto es prácticamente seguro**. No afecta a G-1 ni G-2, que no dependen de `app`. Pido una frase en "Flujo posterior":
- durante esta tarea no se integra `master` en la rama;
- si #98 se mergea antes de fijar C″, la integración cambia código de `app` y el bundle: hay que rehacer los gates de `app`, correr `check-deploy-image.sh` y fijar C″ después;
- conviene decidir el orden (#98 después de #73, o antes de C″) antes de pedir la autorización.

## Seguridad, procesos y formato
- **STOPs S-1 a S-13:** completos y con la numeración de 146.
- **Testnet:** ningún paso publica, hace upgrade ni usa `sui client`, `keytool`, faucet o `new-address` contra testnet. El upgrade es solo del owner (U0-U8).
- **Localnet:** puerto 19000, una génesis a la vez, cierre por PID, salida 144. Chrome no se usa. Docker solo si lo manda 4.6, sin `prune`.
- **C-13, `ANX`, §R-6 y palabras de cierre:** correctos.
- **Sesiones:** no entra en una sola. Los cortes naturales son el final de la TASK-2 (con H-14) y el de 3.5 o 3b; cortar dentro de G-2 obliga a rehacerla desde 3.1, y el handoff lo dice. Recomiendo tres sesiones: TASK-1 y 2, TASK-3 y 3b, TASK-4.
- **HU, DoD, plantilla, archivos de §6 y commits con `Refs #73`:** conformes a FLUJO §5, con los ajustes de H-2 (texto del commit 2) y H-3 (DoD).

## Verificado por mí

| | Dato | Evidencia |
|---|---|---|
| ✔ | HEAD `3720b44`, `master` remoto = `11dc6bf`, solo el handoff sin commitear | `git`, `gh api` GET |
| ✔ | 5 archivos fuera de `documents` desde `C′`; `ci.yml` difiere de `master` en 3 líneas | `git diff --stat`, `git diff` |
| ✔ | Testnet: época **1327**, PV **147**, precio 1000; ningún release `testnet-v*` posterior a `testnet-v1.86.1` | GraphQL, `gh api` |
| ✔ | Cuatro binarios, `sui` por defecto y tgz con los hashes del §0 | `sha256sum`, sin ejecutarlos |
| ✔ | PV máxima 147, changelog y parámetros; manifest sin entrada 147 (última, 146, `2177079a5314`) | fuente del tag |
| ✔ | 309 tests de Move; 97 archivos de test en `app` | `grep`, `find` |
| ✔ | Discrepancias 1, 2, 4, 5 y 6: P-1 en `:1236-1239`; `REAL_SUI_VERSION_OUTPUT` en `:1050`; `:69` no cambia; `house.move` igual en las dos ramas y hashes de `house.mv` como dice el MID; reservas de 10 000 000; textos de `ci.yml:246-251` | `sed -n`, `sha256sum`, `git show` |
| ✖ | Discrepancia 3, solo en la magnitud: el cargo existe, pero no "casi seguro" mueve el gas de `duel` | H-2 |
| ✔ | Cifras del §1: gas de `duel-tx`, bolsas A y B, clique, upgrade y sandbox | `REPORTES_MULTIGAME_146.md:104-264`, fixtures |
| ✔ | Bytecode de la 146 (`:1465-1468`) | `sed -n` |
| ✔ | #94: 12 transacciones con cómputo y `storageCost` iguales; publicar 1 041 000 000 / 46 246 000; PV de la localnet no medida | `git show ef0e8c3` |
| ✔ | El reintento de 2.8 se envía de verdad: la CLI estima el presupuesto aunque el dry run falle | `client_commands.rs` del tag |
| ✔ | Bloques del sandbox en `contracts/README.md:662-723` y `:728-763` | `sed -n`, `sha256sum` |
| ✔ | `~/.sui/sui_config/`: solo `client.yaml`, 244 bytes, mtime y huella `ef12fd09615f` sin cambio al empezar y al terminar | `stat`, `ls`, `sha256sum` |
| ✔ | Handoff: §R-6 limpio (solo hashes públicos y la cita del patrón), sin palabras de cierre con número | `grep` |

## No verificado por mí (y por qué)
- Los 173 / 166 / 7 de `node --test`, los 2138 tests y el bundle: no ejecuto gates. Los dos últimos los contrasté solo con `documents/STATUS.md:56`. El log de los 7 rojos ya no está en el scratchpad; la causa es coherente con el código.
- La PV real de la localnet 1.86.1, la viabilidad del cliente 1.83.0 y las cifras de gas sobre la 147: las mide la tarea.
- Que no haya otras instanciaciones de más de 2 nodos en el framework: leí las funciones que usan `duel`, `coinflip` y `game`, no todo el framework. SEG-5 se re-mide igual.
- El conflicto con el PR #98: lo deduje de los dos diffs; no hice el merge.
- El conteo de direcciones de C-7: los conjuntos de las génesis de #94 ya no existen, así que no se pudo correr. Este archivo no contiene ninguna dirección de cuenta.

## Lista cerrada de cambios para el MID (v1.1)

**Antes de arrancar al DEV:**
1. H-1: 2.5b con dos presupuestos y los tres tramos en 4.1 (c); separar reintento medido y error temprano no medido.
2. H-2: predicción "igual a la PV 146", sin causas de antemano; espera en el punto de control 2 si cambia el costo; 3b-min como rama esperada; motivo de 3.3 y texto del commit 2 corregidos.
3. H-3: `contracts/README.md:1526-1531` y `:1168` en 4.1 (c) y en el DoD.
4. H-4: scripts recreados con su hash y cada parte guardada en el repo por el orquestador.
5. H-5: C2 y C4 en 3b-min (M-9, fila 16, 3b-min, fila 24 del smoke, DoD y 4.9).
6. H-6: comando de 4.6 contra el árbol de trabajo.
7. H-11, H-12, H-13 y H-14: `addresses.json`, prioridad de M-10, guarda `sui_ok` y commit 1 en el punto de control 2.

**En la misma v1.1, sin bloquear por sí solos:**

8. H-7, H-8, H-9 y H-10: control cruzado ampliado, mapa con `:706`, fórmulas `S1`/`S2` y prueba de juntar monedas.
9. P-1: citar el texto de #94 en vez de pedir otra redacción.
10. PR #98: la frase en "Flujo posterior".
11. Sug-1 a Sug-6.

Con los puntos 1 a 7 aplicados, el DEV puede arrancar sin otra ronda completa: me alcanza con ver el diff de la v1.1.

### §R-6 sobre este archivo
- Hex de 40 a 64: 1 coincidencia, el SHA público del commit `C′` en H-6.
- `0x` con 8 o más hex: 0.
- Claves, rutas personales y patrones de sesión: 0.
- Hex abreviado con puntos suspensivos: 0.
- Palabras de cierre con número, login y usuario del sistema: 0.
