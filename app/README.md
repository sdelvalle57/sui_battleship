# App web (`app/`) — Sui Battleship

Cliente React + TypeScript (Vite) del juego. Lee la red con `SuiGrpcClient` (gRPC-web) y firma con la wallet del
navegador mediante el kit de Mysten (`@mysten/dapp-kit-react` + `@mysten/dapp-kit-core`). Sin backend propio.
Decisiones de base: D-20261102-02 (`documents/DECISIONES.md`).

## Requisitos

- **Node 26** (`.nvmrc`) y npm 11: `nvm use` en la raíz antes de cualquier comando. Los agentes, cuyo shell no carga
  nvm, anteponen el prefijo de Node 26 por ruta absoluta (`agents.md` §3, "App (`app/`)"). Con otra versión,
  `npm ci` falla con `EBADENGINE` (`engines` de la raíz + `engine-strict`).
- Todo se corre **desde la raíz** del repo (npm workspaces: `"workspaces": ["app"]`).

## Scripts

| Comando (desde la raíz) | Qué hace |
|---|---|
| `npm ci` | Instala exactamente lo del `package-lock.json`, sin scripts de instalación (`.npmrc`) |
| `npm run dev -w app` | Servidor de desarrollo de Vite (`http://localhost:5173`) |
| `npm run build -w app` | Build de producción en `app/dist/` (ignorado por git) |
| `npm run preview -w app` | Sirve `app/dist/` para revisarlo |
| `npm run lint -w app` | ESLint (`--max-warnings 0`), incluida la regla de capas |
| `npm run typecheck -w app` | `tsc --noEmit` de `src/` y de `vite.config.ts` |
| `npm test -w app` | Vitest + jsdom + Testing Library |

**Gate** = steps del job `app` de `.github/workflows/ci.yml` (bloqueante, PROY-18): `npm ci`, `npm audit signatures`,
`npm audit --omit=dev --audit-level=high`, lint, typecheck, test, `VITE_SUI_NETWORK=testnet npm run build -w app` y
árbol sin cambios al final.

## Red del build: `VITE_SUI_NETWORK`

Una red por build (D-20261102-02 (2)): `localnet` o `testnet`. Ausente, vacía, `mainnet` o cualquier otro valor →
la app muestra la pantalla "La app no está configurada" con la causa y la acción (no queda en blanco).

- Valor de ejemplo: `app/.env.example` (`VITE_SUI_NETWORK=localnet`). Se pasa en la línea de comandos
  (`VITE_SUI_NETWORK=localnet npm run dev -w app`) o en un `app/.env.local` propio (ignorado por git).
- **Todo `VITE_*` es público:** Vite lo embebe en el bundle. Nunca secretos en ningún `.env` (SEG-3).
- IDs y chain id salen de `contracts/deployments/<red>.json` (esquema `schemaVersion: 1`, `contracts/README.md`
  "Despliegues"), que lee **solo** `app/src/sui/config.ts`. Falta el archivo, `schemaVersion` ≠ 1, `network` distinta
  de la variable o un ID con formato inválido → pantalla de error con el campo o archivo y la acción.

### Puerto de la localnet: `VITE_LOCALNET_URL` (#77)

Parámetro **solo de localnet** para apuntar el navegador a una localnet aislada que corre en otro puerto (con
`sui start --fullnode-rpc-port <puerto>`, p. ej. cuando el 9000 lo ocupa otro servicio del host).

- **Regla** (`app/src/sui/localnetUrl.mjs`, la misma función que la guarda de las capturas de `app/scripts`): solo
  `http://127.0.0.1:<puerto>`, con el puerto de 4 o 5 dígitos sin ceros a la izquierda entre 1024 y 65535. Nada más: ni
  `localhost`, ni IPv6, ni otro host, ni `https`, ni credenciales, ruta, query, fragmento, espacios o mayúsculas.
- **Sin la variable** (ausente), el endpoint es el de siempre, `http://127.0.0.1:9000`. Es el único caso que significa "por
  defecto": un valor definido pero inválido, **incluida la cadena vacía** (`VITE_LOCALNET_URL=`, o `"$RPC_URL"` con
  `RPC_URL` sin definir), muestra la pantalla "La app no está configurada" con el mensaje `VITE_LOCALNET_URL="…" no es
  válida: solo se admite http://127.0.0.1:<puerto> (loopback, puerto 1024-65535); sin la variable, la app usa el puerto
  9000`; nunca vuelve en silencio al 9000. Se valida antes de buscar `contracts/deployments/<red>.json`.
- **Con `VITE_SUI_NETWORK=testnet` se ignora** por construcción (`loadConfig` no la pasa y `resolveConfig` no la lee):
  ni da error ni cambia el endpoint, y un build de testnet no embebe su valor (el bundle es idéntico con y sin la variable).
  La CSP de producción (`app/Caddyfile`) no la admite: producción nunca habla con una localnet.
- Vale para `npm run dev` y para un build o preview de `localnet`. Como todo `VITE_*` es público (SEG-3); un
  `http://127.0.0.1:<puerto>` no es un secreto. Ejemplo comentado: `app/.env.example`.
- Defensa si el puerto lo atiende otro nodo: el chain id del nodo se compara con el del `localnet.json` (`wrong_chain`,
  `nodeInfo.ts`); un proceso local en `127.0.0.1` es del propio usuario (riesgo residual aceptado).
- `npm run dev` y `vite preview` **sin `--host`** (solo `localhost`): con `--host` la app, con la burner wallet de
  `npm run dev`, quedaría escuchando en la red local. La CSP vive solo en producción: en dev, la regla de loopback es el
  único control del endpoint.

### Localnet

1. Localnet **aislada** de `agents.md` §3 ("Localnet aislada (smokes)"), con la publicación del paso 4 en la
   **variante B** (sin `--out`): escribe `contracts/deployments/localnet.json` (ignorado por git). Con el 9000 ocupado por
   otro servicio, la localnet corre en otro puerto (`--fullnode-rpc-port`) y el navegador la alcanza con
   `VITE_LOCALNET_URL` (sección anterior).
2. `VITE_SUI_NETWORK=localnet npm run dev -w app` y abrir `http://localhost:5173`; con una localnet aislada en otro puerto:
   `VITE_SUI_NETWORK=localnet VITE_LOCALNET_URL="$RPC_URL" npm run dev -w app` (con `RPC_URL=http://127.0.0.1:<puerto>`
   del `env.sh` de `agents.md` §3). Si `localnet.json` se crea (o se vuelve a crear) con `vite` dev ya arrancado, la app
   sigue en "La app no está configurada" aunque se recargue: reiniciar `npm run dev -w app` (`vite` ve los cambios y el
   borrado del archivo, pero no uno nuevo fuera de `app/`; el build no se ve afectado). Lo mismo si cambia
   `VITE_LOCALNET_URL`.
3. **Wallet de desarrollo** (burner del kit): solo en localnet **y** con `npm run dev` (D-20261102-02 (5)). Nace sin
   fondos: se fondea por CLI (ver "Wallet"). Para firmar con una wallet de navegador, esa wallet tiene que apuntar a la
   misma localnet.
4. Al cerrar: el paso 7 de `agents.md` §3, que borra también `contracts/deployments/localnet.json` (pertenece a la
   génesis que se borra).

### Testnet

`contracts/deployments/testnet.json` existe desde #8 (publicación del 2026-11-04): un build con `VITE_SUI_NETWORK=testnet`
lee la House y las partidas reales del fullnode público. Sin ese archivo (p. ej., en el PR de una republicación), el
build compila pero muestra la pantalla de error de configuración. Explorador: Suiscan (`explorer.ts`); en localnet, sin
link.

**Origen del build publicado:** el glob de `config.ts` es `eager` y se resuelve al compilar, así que un
`contracts/deployments/localnet.json` presente en la máquina entra en **cualquier** build hecho ahí, también en uno de
testnet. El build de testnet que se publica sale de la CI o de un checkout limpio, nunca de una máquina con
`localnet.json`. La imagen de Railway lo excluye por construcción: el `.dockerignore` es una lista blanca y
`localnet.json` no está en ella, y la imagen comprueba que no haya `localnet` en el bundle (ver "Despliegue (Railway)").

## Despliegue (Railway)

Hosting en Railway (D-20261104-01, D-20261104-03; #15). Conectado por el owner el 2026-11-19 (S-7). **URL pública:
[sui-battleship-app-production.up.railway.app](https://sui-battleship-app-production.up.railway.app).** Railway
publica cada push a `master` que toca las watch paths (paso 5 del checklist), cuando la CI termina en verde (*Wait for
CI*). D-20261119-02 (N-2) preautoriza esos merges si llevan publicada la revisión de integración del MAYOR. El
checklist con el que se conectó está en "Conectar Railway (owner, no delegable)", más abajo, para reconectar o para un
servicio nuevo.

### La imagen

`Dockerfile` en la raíz, sin `railway.json` (Railway detecta el Dockerfile solo). Tiene dos etapas, cada una con su
imagen base fijada por digest:

- **build** (`node:26.13.0-bookworm-slim`):
  1. copia `.nvmrc` y `contracts/`;
  2. corre la guarda de #8 y `publish.mjs check`;
  3. hace `npm ci` y `npm run build -w app`. La red es fija: `ENV VITE_SUI_NETWORK=testnet`, sin `ARG` y sin
     variables en Railway;
  4. al final comprueba tres cosas sobre `app/dist/assets/`:
     - que estén el `packageId`, el `originalPackageId`, el `houseId` y el `publishTxDigest` de `testnet.json`;
     - que no haya un registro de `localnet` embebido (`network` con valor `localnet` en cualquier forma: comillas
       dobles, simples o el template literal que emite Vite 8);
     - que esté el origen `https://fullnode.testnet.sui.io`.
- **runtime** (`caddy:2.11.7-alpine`):
  - sirve `app/dist` desde `/srv` con `app/Caddyfile`, como `nobody` (65534);
  - corre sin `cap_net_bind_service` (`setcap -r`): por eso `PORT` tiene que ser ≥ 1024, y arranca también con
    `--cap-drop=ALL`;
  - escucha en `$PORT` (Railway lo inyecta; el default local es 8080);
  - sin admin, sin log de acceso y sin TLS: el TLS lo termina Railway en su borde;
  - antes de `USER nobody`, el build corre `caddy validate`.

**Guarda de #8 (nunca IDs a mano).** Sin `contracts/deployments/testnet.json` la imagen no se construye: el primer
`RUN`, antes de `npm ci`, falla en segundos con este mensaje.

```text
ERROR (#15): falta contracts/deployments/testnet.json. Lo commitea #8 tras la publicación del owner en testnet; sin él no se construye la app (nunca IDs a mano).
```

Con el archivo presente, `node contracts/scripts/publish.mjs check` valida el esquema y la coherencia con
`contracts/Published.toml` antes de `npm ci`:
- en verde imprime `1 despliegue(s) válidos y coherentes con Published.toml`;
- si divergen, falla con `deployments incoherentes:` y una línea por campo, por ejemplo
  `upgradeCapId (…) ≠ upgrade-capability de Published.toml (…)`;
- el `check` de #8 corre primero la guarda de Node, que lee `.nvmrc` (`.nvmrc sin versión válida`). Por eso el
  Dockerfile copia `.nvmrc` antes del `check`.

Si la imagen falla, no se genera y Railway no despliega.

**Contexto en lista blanca (`.dockerignore`).** Solo entran:
- `package.json`, `package-lock.json`, `.npmrc` y `.nvmrc`;
- `app/`, sin `app/node_modules`, `app/dist`, `app/.env*` ni `app/scripts`;
- de `contracts/`: `scripts/publish.mjs`, `scripts/deployment.mjs`, `Published.toml` y `deployments/testnet.json`.

Quedan afuera `localnet.json`, cualquier `.env*`, `node_modules`, `.git` y el resto de `contracts/`. El ensayo de #15
lo verificó con un `localnet.json` y un `.env.local` presentes.

### Cabeceras y CSP (`app/Caddyfile`)

| Cabecera o regla | Valor | Por qué |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://fullnode.testnet.sui.io https://api.slush.app; frame-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'` | Derivada del bundle. Ver la lista de abajo |
| `X-Content-Type-Options` | `nosniff` | Sin *sniffing* de MIME |
| `X-Frame-Options` | `DENY` | Antiencuadre para navegadores viejos; `frame-ancestors` solo funciona por cabecera |
| `Referrer-Policy` | `no-referrer` | Los pedidos a terceros (fullnode, Slush) y los enlaces al explorador no llevan `Referer`, es decir, ni la URL ni la ruta de la app. El `Origin` de los pedidos CORS sigue yendo: lo pone el navegador y gRPC-web lo necesita |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=()` | La app no usa ninguna |
| `Strict-Transport-Security` | `max-age=31536000` | Solo HTTPS (el borde de Railway) |
| `Server` | se quita (`-Server`) | No anuncia el servidor |
| `Cache-Control` | `public, max-age=31536000, immutable` solo en `/assets/*` que **existen** (matcher `file`); `no-cache` en `/` y `/index.html` | Los assets llevan hash; `index.html` siempre se revalida |
| Compresión | `encode zstd gzip` | — |
| Sin fallback SPA | rutas desconocidas → 404 | El router es por hash; un `/assets/x.js` faltante da 404 sin `immutable`, nunca `index.html` |

La CSP, directiva por directiva:
- **`connect-src`:**
  - `https://fullnode.testnet.sui.io` es el gRPC-web del `SuiGrpcClient` (`sui/networks.ts`);
  - `https://api.slush.app` es el `fetch` de metadata que hace `registerSlushWallet` al arrancar;
  - `https://my.slush.app` **no** va: es la navegación del popup de Slush, que la CSP no gobierna;
  - MVR no hace falta, porque la app usa IDs `0x`. El ensayo midió 0 pedidos.
- **`script-src 'self'`:** el bundle no usa `eval`, `new Function` ni `WebAssembly`.
- **`img-src 'self' data:`:** los íconos de wallet-standard son `data:`.
- **`style-src 'self'`:** **confirmado** en TASK-3 de #15: con el kit montado (lobby, modal, rutas profundas), 0
  violaciones; Lit aplica sus estilos por `adoptedStyleSheets` y no inserta `<style>`.

**Sin COOP (DL-11).** El wallet web de Slush abre un popup (`about:blank` → `https://my.slush.app`) y necesita
`window.opener`; un `Cross-Origin-Opener-Policy` lo cortaría. El ensayo de #15 abrió el popup con `window.opener`
presente, y el script verifica que la cabecera no esté.

**Agregar un origen a la CSP:**
- Se agrega una directiva por vez y solo el origen necesario, como **desviación declarada** en el reporte del task y
  revisada por el MID.
- El script compara la CSP servida con la del `Caddyfile` del contexto, así que no hay que tocarlo.
- Casos previstos:
  - **Ícono remoto de Slush.**
    - Qué puede pasar: la metadata de `api.slush.app` puede reemplazar el ícono `data:` por uno `https://…`. Si aparece
      una violación de `img-src`, ese origen va **solo** a `img-src`.
    - Qué pasó en el ensayo: `api.slush.app` respondió 403 de Cloudflare (en el navegador, un error de CORS, no de
      CSP). El kit se quedó con el ícono `data:` por defecto. El 403 no depende del origen: con `curl` público sale
      igual con `Origin: https://example.com` (revisión de PR #48), así que puede repetirse en la URL pública. En E-6
      de TASK-6 de #15, con la app real y los IDs de testnet, pasó lo mismo: la metadata no respondió y el ícono
      siguió siendo el `data:`.
    - Conclusión: el ícono remoto **sigue sin medir**. En el smoke B (S-7) el owner usó la extensión de Slush, y con
      ella el kit no pide la metadata (`registerSlushWallet`, `@mysten/slush-wallet` 1.3.5). La observación O-8 del
      smoke de #17 (un perfil de navegador sin la extensión) **no se hizo**; el seguimiento queda en
      [#72](https://github.com/sdelvalle57/sui_battleship/issues/72). Si aparece una violación de `img-src`, se sigue el
      caso previsto arriba.
  - `'unsafe-inline'` solo en `style-src`, y solo si TASK-3 mide una violación real.

**Fallback a `Report-Only`** (P-2, D-20261104-03 (2)):
- Cuándo: si una wallet de extensión real no puede conectar por la CSP (smoke B del owner).
- Qué cambia: **solo** la CSP pasa a `Content-Security-Policy-Report-Only`; las demás cabeceras quedan igual.
- Además se abre un issue.

### Verificar la imagen: `app/scripts/check-deploy-image.sh`

`bash app/scripts/check-deploy-image.sh <contexto> <puerto>`
- Requiere `bash`, `docker`, `curl`, `grep`, `sed` y `mktemp`.
- Salida: 0 si el modo pasó; 1 con `FALLO: <chequeo>: <qué se esperaba y qué llegó>`; 2 si el uso es inválido (se
  valida antes de tocar Docker).
- El puerto, entre 1024 y 65535, tiene que estar libre (`ss -ltn 'sport = :<puerto>'` sin filas).
- El modo sale del contexto:

- **Negativo**, sin `contracts/deployments/testnet.json`. Desde #8, `master` lo tiene, así que en el repo `. 8090`
  corre el **positivo**. El negativo se ensaya en una copia del contexto sin `testnet.json` **ni** `Published.toml`,
  como el `master` anterior a #8: `bash app/scripts/check-deploy-image.sh <copia> 8090`.
  - **N1:** el build tiene que fallar.
  - **N2a:** el log, sin códigos ANSI, tiene la línea de **salida** de la guarda,
    `ERROR (#15): falta contracts/deployments/testnet.json…`, con o sin el prefijo `#<n> <segundos> ` de BuildKit. No
    cuenta la línea `RUN …` que imprime el builder.
  - **N2b:** el log no tiene la cabecera del paso `RUN npm ci` (BuildKit: `#<n> [build  9/12] RUN npm ci`, con el
    número alineado con espacios; clásico: `Step <k>/<m> : RUN npm ci`), es decir, el build se cortó en la guarda. El
    extracto del Dockerfile que BuildKit imprime alrededor del `RUN` que falla no cuenta.
  - **N3:** `OK (negativo): sin contracts/deployments/testnet.json (#8) la imagen se niega a construirse`.
- **Positivo**, con `testnet.json`. Las cabeceras se leen con GET, porque Caddy 2.11.7 tiene un bug de `encode` con
  HEAD.
  - **P1:** build verde. Con `CHECK_KEEP_TAG=<etiqueta>`, la imagen queda además con esa etiqueta, que el script no
    borra.
  - **P2:** contenedor con `--cap-drop=ALL` y `PORT=<puerto>`, publicado en `127.0.0.1:<puerto>`; `/` responde 200
    en ≤ 30 s.
  - **P3:** `id -u` = 65534.
  - **P4:** la CSP es idéntica a la del `Caddyfile` del contexto.
  - **P5:** las 5 cabeceras de seguridad y `Cache-Control: no-cache` en `/`.
  - **P6:** sin COOP ni `Server`.
  - **P7:** el JS que referencia `index.html` da 200, `text/javascript` e `immutable`.
  - **P8:** ese mismo JS llega comprimido (zstd o gzip).
  - **P9:** `/favicon.svg` da 200 `image/svg+xml`.
  - **P10-P12:** 404 en `/no-existe`, `/game/0x1` y `/assets/no-existe.js`, este último sin `immutable`.
  - **P13:** `OK (positivo): …`.
- **Limpieza:**
  - un `trap` borra la etiqueta `battleship-app:check-<pid>`, el contenedor `deploy-image-<pid>` y los temporales;
  - sin `buildx` (builder clásico) el script usa `--force-rm`, pero las imágenes intermedias `<none>` quedan;
  - esas intermedias se borran a mano y por ID, comparando con una línea base de `docker images -aq` tomada antes.
    Nunca `docker system prune`, que borra imágenes ajenas.
- **CI:**
  - el job `deploy-image` de `.github/workflows/ci.yml` corre el mismo script (`. 8080`) en cada PR y en cada push a
    `master`; desde #8, por el camino positivo con los IDs reales;
  - **es check requerido** de `master` desde el 2026-11-19, junto a `contracts` y `app` (N-4, D-20261119-02); Railway
    lo espera con *Wait for CI*.
- **Al tocar `ci.yml`:**
  - actionlint en un contenedor desechable, con el archivo explícito:
    `docker run --rm -v <repo>:/repo:ro -w /repo rhysd/actionlint:1.7.12@sha256:b1934ee5f1c509618f2508e6eb47ee0d3520686341fec936f3b79331f9315667 -no-color .github/workflows/ci.yml`.
    En un worktree, `.git` apunta fuera del montaje. La 1.7.12 no acepta `-color=never`;
  - shellcheck del script: la misma imagen con `--entrypoint shellcheck`.

### Conectar Railway (owner, no delegable)

Solo el owner. **Hecho el 2026-11-19 (S-7)**; se repite para reconectar o para un servicio nuevo. **Aviso (N-2):** desde
el paso 3, cada merge a `master` que toque las watch paths del paso 5 **publica el sitio**, preautorizado por
D-20261119-02.

1. **Precondiciones:**
   - TASK-6 de #15 en PASA;
   - `deploy-image` del último run de `master` en verde **por el camino positivo**.
2. Railway → **New Project** → **Deploy from GitHub repo**. La **GitHub App de Railway** se autoriza solo para
   `sdelvalle57/sui_battleship`.
3. Servicio → Settings → Source: rama **`master`**; **Wait for CI: activado**; **entornos de PR: desactivados**.
4. Build: Railway usa el `Dockerfile` de la raíz ("Using detected Dockerfile!"). Settings → Build: builder
   **Dockerfile**; Start command y Pre-deploy command **vacíos**. **No** definir `RAILWAY_DOCKERFILE_PATH`.
5. Watch paths, en formato gitignore. Si las negaciones no se respetaran, un cambio de docs o tests solo redespliega
   un `dist` idéntico.
   ```
   app/**
   !app/README.md
   !app/src/**/*.test.ts
   !app/src/**/*.test.tsx
   !app/src/test/**
   !app/scripts/**
   !app/eslint.config.js
   !app/.env.example
   contracts/deployments/testnet.json
   contracts/Published.toml
   contracts/scripts/publish.mjs
   contracts/scripts/deployment.mjs
   package.json
   package-lock.json
   .npmrc
   .nvmrc
   Dockerfile
   .dockerignore
   ```
6. Deploy:
   - healthcheck path **`/`**, restart `ON_FAILURE` y 1 réplica;
   - **región y sleep a elección del owner** (afectan los costos);
   - **Variables: ninguna.** Railway inyecta `PORT`; no definir `VITE_*`.
7. Networking → **Generate Domain** (`<servicio>.up.railway.app`), con **el puerto que propone Railway**.
8. Primer deploy: pasa por `WAITING` (Wait for CI), el build queda verde y el healthcheck da 2xx. Si no arrancó
   solo, **Deploy latest commit**.
   Si falla en "Create container" con `The executable npm could not be found`, Railway intentó arrancar la imagen de
   Caddy con `npm`: en Settings, builder **Dockerfile** y **sin** Start command ni Pre-deploy command (paso 4), y
   redeploy. Pasó en el primer deploy de S-7.
9. Smoke B con la wallet de extensión del owner, en la URL pública:
   - `testnet · nodo OK`, conectar la wallet (Slush), el lobby, y recargar `#/my-games` y `#/game/<id>`;
   - consola sin violaciones de CSP, incluido el ícono remoto de Slush. Por el 403 de Cloudflare de `api.slush.app`,
     se admiten **solo** los mensajes del pedido a `https://api.slush.app/api/wallet/metadata` (el bloqueo de CORS y
     `net::ERR_FAILED`/403) y el `console.error: Error fetching metadata TypeError: Failed to fetch` del kit, con
     "Slush" listado en el modal. Cualquier otro error de consola o de red es rojo. Si esos mensajes no aparecen y el
     navegador no tiene la extensión de Slush, el ícono remoto se mide ahí (con la extensión, el kit no pide la
     metadata);
   - `curl -sS -D - -o /dev/null <URL>` (GET: con HEAD, el `encode` de Caddy 2.11.7 falla) con las cabeceras de la
     tabla de arriba. Si el borde de Railway agrega un `Server` propio (o cabeceras `x-railway-*`), se anota su valor
     y no es rojo: lo que se quita es el `Server` de Caddy.

   Si la wallet no conecta por la CSP, avisar: fallback a `Report-Only`, solo para la CSP. Si algo falla,
   **rollback** desde Deployments **o pausar** el servicio.
10. N-2 y N-4: ✅ D-20261119-02 (2026-11-19). Los merges a `master` con la CI en verde y la revisión del MAYOR quedan
    preautorizados como publicación del sitio, y `deploy-image` es check requerido.

### Versiones de las imágenes (DL-8)

Las dos imágenes base van fijadas por el digest del índice multi-arquitectura. La regla de 7 días es la misma de
`min-release-age=7` de `.npmrc`:
- **Qué se mide:** la **versión** tiene que tener ≥ 7×24 h desde el `published_at` de su release
  (`gh api repos/nodejs/node/releases`, `gh api repos/caddyserver/caddy/releases`).
- **Cuándo:** al commitear el Dockerfile.
- **Sobre qué:** sobre la versión, **no** sobre el digest. Un *rebuild* de docker-library de la misma versión no
  reinicia el plazo (por ejemplo, el índice de `caddy:2.11.7-alpine` del 2026-10-30, observación 1 de TASK-2 de #15).

Node 26.13.0 en la imagen (TASK-6 de #15): la misma versión que el gate local y la CI (`.nvmrc` = 26, `engines`, la
guarda de `publish.mjs`).

### Favicon

`app/public/favicon.svg` es un SVG propio de 32×32, sin recursos externos. `index.html` lo declara con
`<link rel="icon" type="image/svg+xml" href="/favicon.svg" />` y Vite lo copia a la raíz de `dist/`. El 404 de
`/favicon.ico` que registraron los smokes de #9 ya no aparece.

## Estructura y capas (ARQ-1, PROY-13)

```
src/
├── sui/         # funciones puras sobre el SDK (sin React): red, config, montos, lecturas, parsers, política
├── hooks/       # hooks de React sobre el kit y TanStack Query (+ ConfigContext, queryKeys)
├── providers/   # QueryClientProvider (política común) > DAppKitProvider > ConfigContext
├── components/  # UI sin lógica de negocio (LobbyList, GameDetail, ReadState, Header, CreateGameForm, GameActions,
│                #   MyGamesSection, HouseAdminPanel, HistoryTime, y las vistas con reloj de #73: GameStatus, Countdown,
│                #   TimeoutActions, ChainClockSampler, deadlineFormat.ts y gameTexts.ts…)
├── pages/       # páginas del router por hash: HomePage (#/), GameDetailPage (#/game/:id), MyGamesPage (#/my-games),
│                #   HouseAdminPage (#/admin), NotFoundPage
├── test/        # setup de Vitest, arneses de TanStack Query, de la máquina de transacciones y del escaneo de eventos,
│                #   y el corpus único de la regla de la URL de la localnet (localnetCorpus.ts, #77), el reloj de pantalla
│                #   falso (clockHarness.tsx) y las filas sintéticas de las vistas con reloj (duelRows.ts, #73)
└── App.tsx      # rutas (appRoutes) + RouterProvider
scripts/
├── localnet-guard.mjs          # guarda compartida de las capturas: la regla de la URL se importa de src/sui/localnetUrl.mjs (#77; solo loopback http://127.0.0.1:<puerto>, 1024-65535, por defecto 9000) y la génesis del despliegue
├── capture-read-fixtures.mjs   # captura de las fixtures reales de lectura (ver "Fixtures de lectura")
├── capture-tx-fixtures.mjs     # captura de las fixtures reales de transacciones (ver "Fixtures de lectura")
└── capture-house-fixtures.mjs  # (#14) captura de la fixture real del panel de la House (ver "Fixtures de lectura")
```

La regla de capas la hace cumplir ESLint (`app/eslint.config.js`, `no-restricted-imports` en lista blanca):

| Carpeta | `@mysten/*` permitido | Además prohíbe |
|---|---|---|
| `src/sui/` | `@mysten/sui*`, `@mysten/dapp-kit-core*` | React y las capas superiores (`hooks`, `components`, `pages`, `providers`) |
| `src/hooks/` | `@mysten/sui*`, `@mysten/dapp-kit-react` (raíz) | `components`, `pages`, `providers` |
| `src/providers/` | `@mysten/dapp-kit-react` (raíz) | — |
| resto (`components/`, `pages/`, raíz de `src/`) | solo `@mysten/dapp-kit-react/ui` | — |

### Mapa de `app/src/sui/`

| Archivo | Contenido | Issue |
|---|---|---|
| `networks.ts` | `Network`, URL gRPC **por defecto** y base del explorador por red (el endpoint efectivo es `AppConfig.grpcUrl`), `isNetwork`, `shortChainId` | #9, #77 |
| `localnetUrl.mjs` (+ `localnetUrl.d.mts`) | regla única de la URL de una localnet: `LOCALNET_URL` (9000) e `isLoopbackUrl` (solo `http://127.0.0.1:<puerto>`, 1024-65535); pura, sin imports; la usan `config.ts`, `networks.ts` y la guarda de las capturas (`app/scripts/localnet-guard.mjs`) | #75, #77 |
| `config.ts` | **único** lector de `import.meta.env` (por propiedad, nunca el objeto) y de `contracts/deployments/*.json`; valida el esquema de #7 (incluido `publishTxDigest`, cota del lobby) y `VITE_LOCALNET_URL` (solo localnet, con `isLoopbackUrl`). #73: lee `packageVersion`, `upgrades` y `typeOrigins` (opcionales **solo** con `packageVersion` 1, o ausente: el `testnet.json` de antes del upgrade sigue válido y el registro queda con la fuente `legacy`); con `packageVersion > 1`, la falta de cualquiera de los dos, de una entrada de un tipo del registro (`registryTypeKeys`) o una incoherencia con `check` (versiones consecutivas, último `packageId` = el vigente, `definingId` ∈ {original, upgrades}, tipos de la v1 con el ID original) es un **error de configuración**, nunca "no hay partidas". `AppConfig.upgrades`/`typeOrigins` son opcionales en el tipo (una config armada a mano equivale a "sin upgrades") y `resolveConfig` siempre los completa | #9, #10, #73, #77 |
| `format.ts` | SUI ↔ MIST con `bigint` (`parseSuiToMist`, `formatMist`), `shortAddress`, `formatBps`, `formatTimestamp` | #9, #10 |
| `explorer.ts` | links a transacción, objeto y cuenta (`explorerAccountUrl`, "Ver tu historial completo en el explorador"; Suiscan en testnet; `null` en localnet); validan antes de mirar la red | #9, #13 |
| `nodeInfo.ts` | `fetchNodeInfo` (consulta viva con el corte común; trae el piso `lowestAvailableCheckpoint`) y `deriveNodeStatus` (con `retrying`) | #9, #10 |
| `dappKit.ts` | instancia del kit con `createDAppKit` y `SuiGrpcClient` | #9 |
| `game.ts` | esquema BCS del `Game`, `gameType`, `parseGameObject` (tipo exacto, dueño compartido, bytes canónicos, invariantes) y `resolutionAmounts` | #10 |
| `events.ts` | `RawGameEvent`, esquemas BCS y parsers de `GameCreated`/`GameCancelled`/`GameResolved` (#10) y, #73, de los 7 eventos de la base `duel` (`parseDuelCreated`, `parseDuelCancelled`, `parseDuelActivated`, `parseDuelTurn`, `parseDuelResolved`, `parseDuelTimedOut`, `parseDuelExpired`) con `duelEventType` (`<ID de definición del evento>::duel::<Evento><<tag de G>>`): reciben el tipo exacto esperado y validan `pot == payout + fee`, `winner ∈ {creator, acceptor}`, `to_move` de `DuelActivated` (0 sin reloj, `1..=3` con reloj) y de `DuelTurn` (`1..=3`); `turn_ms`/`control` **no** se contrastan con la tabla. TASK-7b (aditivo): `duelEventPrefix` (`<ID de definición>::duel::<Evento>` **sin** parámetros de tipo, el literal prefijo de "Todos") y `eventTypeFamily` (el tipo de un evento sin sus parámetros, para reconocer un `G` desconocido) | #10, #73 |
| `duel.ts` | #73: esquema BCS de `duel::Duel<G>` y `DuelState` (6 variantes: `Pending`, `Cancelled`, `Active`, `Resolved`, `TimedOut`, `Expired`), `duelType`, `parseDuelObject` (tipo exacto con el ID de definición de `Duel` y de `G`, dueño compartido, bytes canónicos e invariantes de R.6: `stake` = `bet` / `2 × bet` / 0, `turn_ms > 0` y `to_move ∈ 1..=3` en `Active`, `winner ∈ {creator, acceptor}`; **sin** validar `turn_ms` contra la tabla: la cadena manda) y la máscara `TO_MOVE_*` | #73 |
| `gameRegistry.ts` | #73: registro de juegos (`buildGameRegistry`: un `GameDef` con sus fuentes `legacy` = `game::Game` y `duel` = `Duel<Coinflip>`, cada una con sus tipos exactos desde `typeOrigins`, sus parsers y los eventos que "envía" un jugador); `definingIdOf` busca por **(módulo, nombre)**, nunca solo por módulo (S-2); espejo de la tabla de controles de `duel.move` (`TIME_CONTROLS`, ids 0-7, y `CLAIM_GRACE_MS`; `agents.md` §5) y `controlLabel` (la cadena manda: un `turn_ms` fuera del espejo se muestra como "15 s / N min / N h / N días por jugada", nunca es un error). Los tipos de `house`/`game` llevan el ID original; los de `duel`/`coinflip`, el del upgrade; `packageId` solo sirve para targets de llamadas. TASK-7b (aditivo): `DuelSource.eventPrefixes`, `GameSelection` (`'all'` o un juego), `eventLiterals` (los literales `eventType` de un listado: el tag exacto de la fuente anterior y, de la nueva, **un literal prefijo** con "Todos" o el **tag completo** de `G` con un juego; nunca `emitModule`) y `matchEvent` (a qué fuente pertenece un evento: `source`, `foreign` = un `G` que el registro no conoce, que se **ignora** sin ser una fila rota, o `unknown` = ilegible) | #73 |
| `readErrors.ts` | errores de lectura (`ReadDataError`, `GameNotFoundError`, `NotAGameError`, `PaginationStalledError`, `ReadTimeoutError`, `NotYetCheckpointedError`, `HistoryNotIndexedError`, `HistoryPrunedError`) y `readErrorMessage`. `ReadDataError` suma en #14 el motivo `incomplete` (la búsqueda del `HouseCap` no llegó a una respuesta cierta), con su texto propio "El nodo no completó la búsqueda del HouseCap; reintenta" y no transitorio | #10, #14 |
| `rpcErrorDetails.ts` | `errorInfoReason` y `ABOVE_LATEST_AVAILABLE_REASON`: lee el `ErrorInfo.reason` de `grpc-status-details-bin` en `RpcError.meta`, para separar el `OUT_OF_RANGE` de un nodo que aún no indexa el checkpoint del piso de historial | #76 |
| `readPolicy.ts` | `withReadTimeout` (corte de 10 s), `isTransientReadError`, `shouldRetryRead`, `readRetryDelay` | #10 |
| `readStatus.ts` | `ReadStatus` y `deriveReadStatus` (cargando, reintentando n de m, en pausa, error, lista) | #10 |
| `ids.ts` | `parseObjectIdInput` y `parseAddressInput` (validan y normalizan en el borde, mismo helper) y `sameAddress` | #10, #11 |
| `transactionInfo.ts` | hora/checkpoint de una transacción, checkpoint de la publicación (`null` = podada) y hora de un checkpoint | #10 |
| `gameDetail.ts` | `GAME_REFETCH_MS` y `gameRefetchInterval` (corta el intervalo ante un error definitivo, DL-7). #73 (TASK-8a): `fetchGameDetail(client, { id, registry })` (la única lectura de detalle desde TASK-8b, que retiró la anterior de una sola fuente) decide la fuente por el **tipo exacto del objeto** (el `objectType` de cada fuente del registro) y devuelve `GameDetailObject` = `{ kind: 'game', game, gameKey, objectVersion }` o `{ kind: 'duel', duel, gameKey, objectVersion }`; un objeto de otro tipo (también un `Duel` de un `G` que el registro no conoce) es `NotAGameError`, antes de parsear | #10, #11, #73 |
| `eventScan.ts` | escaneo crudo común (DL-2 de #13, extraído del lobby sin cambiar su comportamiento): `historyLowerBound` y `HISTORY_FLOOR_MARGIN_CHECKPOINTS`, `eventTypeFilter`, `requestEvents` (cualquier `EventFilter` y `limit`; `readMask` **sin `sender`**; último `watermark.cursor`) y `requestOrPruned` (`OUT_OF_RANGE`/piso ⇒ `HistoryPrunedError`; `OUT_OF_RANGE` con `ABOVE_LATEST_AVAILABLE` ⇒ `HistoryNotIndexedError`, reintentable, #76). #73 TASK-7b (aditivo): `eventTypesFilter` (el OR de varios tipos, un término de un literal por tipo), `MAX_FILTER_LITERALS` = **10** (medido en V-4, PV 142, y de nuevo con la PV 146 en #73: con 11 literales `ListEvents` responde `INVALID_ARGUMENT`; se cuentan **literales**, no términos), `countFilterLiterals` y `splitFilter` (parte un filtro en trozos de ≤ 10 sin partir un término, que es un AND); `requestOrPruned` pide los trozos **en paralelo** con **un cursor por trozo** (la misma cota y el mismo tamaño; el `cursor` que ve quien llama es la lista de los de todos los trozos en JSON, y un trozo terminado no se vuelve a pedir) y fusiona por **(checkpoint, índice de la transacción, índice del evento)**, sin duplicados y de más nuevo a más viejo (con `transaction_index` en el `readMask` **solo** cuando el filtro se parte); con ≤ 10 literales es el único pedido de siempre | #10, #13, #73, #76 |
| `lobby.ts` | `fetchLobbyPage` (lobby por eventos sobre `eventScan.ts`, #73: sobre el **registro** de juegos: un solo `ListEvents` con el OR de los `*Created` de las fuentes de los juegos elegidos, "Todos" por defecto; despacha por el tipo del evento, ignora un `G` desconocido y trae `kind: 'game'` (anterior), `kind: 'duel'` (nueva, con el control de tiempo de su `DuelCreated`: id, `turn_ms` y `controlLabel`) o `kind: 'unreadable'`) y las constantes calibradas (50 / 2 / 20) | #10, #13, #73 |
| `myGames.ts` | "Mis partidas" (ver esa sección): `myActivityFilter` (por registro y juegos), `fetchMyActivityPage`, `fetchInvitationsPage` (#73: las dos fuentes del coinflip; la actividad usa [creación, resolución] porque en el coinflip nuevo la aceptación es atómica y emite `DuelActivated` y `DuelResolved` en la misma transacción, con el aceptante como remitente), `MyDuelItem`/`MyGameEntry` (la fila de un `Duel<G>`, con su estado completo), `naturalSection`, `mergeMyGames`, `extendPins`, `groupMyGames`, `myGameKey`, `sectionFooter` y `MY_ACTIVITY_*` (50 / 1) | #13, #73 |
| `transactions/validate.ts` | validaciones comunes de los builders: `assertObjectId` y `assertBet` (#73, extraídas de `game.ts`) | #73 |
| `transactions/duel.ts` | #73: builders puros del coinflip nuevo y de las `entry` genéricas de `duel`: `buildCreateCoinflipTx` (`splitCoins(gas)` + `coinflip::create(house, coin, opponent)`, **control 0**), `buildAcceptCoinflipTx` (`splitCoins(gas, [bet])` + `coinflip::accept(duel, house, coin, random)` con `tx.object.random()` **último**), `buildCancelDuelTx`, `buildRejectDuelTx`, `buildRefundStalledTx` y `buildClaimTimeoutTx` (con la House) con `typeArguments = [gameTag]`, el ID de **definición** de `G` (`DuelSource.gameTag`), nunca `packageId`; el target lleva el `packageId` vigente; el tag de `G` tiene que venir normalizado y sin parámetros; lanzan ante un dato inválido | #73 |
| `transactions/game.ts` | builders puros de PTB: `buildCreateGameTx` (`splitCoins(gas)` + `create_game`), `buildCancelGameTx`, `buildRejectGameTx` y `buildAcceptGameTx` (`splitCoins(gas, [bet])` + `accept_game(game, house, coin, random)` con `tx.object.random()`, **último** comando: después de un comando con `Random` el nodo solo admite `TransferObjects`/`MergeCoins`); lanzan ante un ID o un monto inválidos; sin `sender` ni gas | #11, #12 |
| `errors.ts` | `ABORT_MESSAGES` (módulo + código → mensaje; #73 suma `duel` 0-25, un mensaje por código, y `house`/3, `game`/3 y `duel`/3 siguen distinguidos), `transactionErrorMessage` (#73: acepta `packageId`, `originalPackageId` y **todos** los IDs de `upgrades[]`: un abort informa el ID de la versión ejecutada, V-5), `findMoveAbort` (estructurado, formato del SDK y formato Rust del nodo; `cause` hasta 5 niveles), `abortCodeSuffix`, `runtimeCancellation` + `RUNTIME_CANCELLED_MESSAGES` (cancelaciones del runtime, DL-11) y `transactionErrorMessage` con sus fallbacks | #11, #12 |
| `execution.ts` | `preflightTransaction` (simulación de una copia, corte de 20 s, `PreflightNetworkError`; DL-10: un `SimulationError` sin `executionError` cuyo `cause` es un corte de red, según `isPreflightNetworkCause` = `isTransientReadError`, también es `PreflightNetworkError`), `confirmTransaction` (30 s), `waitForCheckpoint` (30 s), `classifyExecution`, `digestFromError`, `networkCost` | #11, #12 |
| `gameTx.ts` | `parseCreatedGame` (único `GameCreated` del firmante), `cancelledRefund` (`refund` del `GameCancelled` de esa partida) y `parseResolvedGame` (único `GameResolved` de esa partida con `acceptor` = la cuenta; si no, `null`). #73 (TASK-8a), los de la **fuente nueva** (`Duel<G>`), con el `DuelSource` del registro (los tipos de evento salen de `eventTypes`) y la forma **neutral** (`gameId`, no `duelId`; los tipos `CreatedGame`, `ResolvedGame`, `TimedOutGame` y `ExpiredGame`): `parseCreatedDuel` (único `DuelCreated` del firmante), `duelCancelledRefund` (`refund` del `DuelCancelled` de ese duelo, de cancelar y de rechazar), `parseResolvedDuel` (único `DuelResolved` de ese duelo con `acceptor` = la cuenta: el `DuelActivated` de la misma transacción **no** es el resultado), `parseTimedOutDuel` (único `DuelTimedOut` con `claimed_by` = la cuenta) y `parseExpiredDuel` (único `DuelExpired`); un resultado que no se pudo leer es `null`, nunca un éxito inventado | #11, #12, #73 |
| `house.ts` | esquema BCS de la `House`, `houseType`, `parseHouseObject` (tipo exacto, compartida, bytes canónicos, `0 < min_bet <= max_bet`) y `fetchHouse` | #11 |
| `account.ts` | `fetchSuiBalance` (`balance.balance` de `getBalance`: monedas + saldo de dirección) | #11 |
| `createGame.ts` | `validateCreateGame` (motivos tipados), `houseTermsChanges`/`houseChangeMessage` (M-2), `CREATE_GAS_RESERVE_MIST`, `GAME_STORAGE_DEPOSIT_MIST`. #73 (TASK-8b, aditivo): `DUEL_STORAGE_DEPOSIT_MIST` (`{ open: 2_409_200n, invitation: 2_652_400n }`, el depósito del `Duel`, medido en TASK-8a) y el selector puro `storageDepositFor(createSource)` (`legacy` ⇒ el del `Game`, `duel` ⇒ el del `Duel`) | #11, #73 |
| `gameActions.ts` | `canCancel` (creador, `Pending`), `canReject` (invitado, `Pending`), `acceptState` (en orden: `not_pending` → `no_account` → `creator` → `not_invited` → `available`) y `NOT_INVITED_HINT` (= el texto de `game`/5) | #11, #12 |
| `acceptGame.ts` | `ACCEPT_GAS_RESERVE_MIST` (0,01 SUI; ver "Aceptar y resultado"), `acceptBalanceCheck` (`ok`/`insufficient`/`unknown`), `wonBy` y `playerResult` (`won`/`lost` para el creador o el aceptante de una partida resuelta) | #12 |
| `houseCap.ts` | detección del `HouseCap` (ver "Panel de la House (#14)"): `houseCapType`, `parseHouseCapObject` (tipo exacto, `AddressOwner` = la cuenta, BCS canónico, `id` = `objectId`), `fetchHouseCap` (regla de certeza, `HOUSE_CAP_MAX_PAGES` = 3), `checkHouseCapOwnership` (`getObject`, el `precheck` de las acciones) y `HOUSE_CAP_LOST_MESSAGE` | #14 |
| `houseAdmin.ts` | validación espejo del contrato: `HOUSE_MAX_FEE_BPS` (= `house::MAX_FEE_BPS`, `agents.md` §5), `validateFeeRate`, `validateBetLimits` (motivos de `parseSuiToMist` por campo, `zero_min`, `min_above_max`, `unchanged`) y `canWithdraw`; `houseEventType` y los parsers del **único** evento de esa House: `parseFeeRateUpdated`, `parseBetLimitsUpdated`, `parseFeesWithdrawn` | #14 |
| `transactions/house.ts` | builders puros de admin: `buildUpdateFeeRateTx` (`u16`), `buildUpdateBetLimitsTx` (`u64`, `u64`) y `buildWithdrawFeesTx` (**exactamente 2** comandos: `withdraw_fees(house, cap)` y `TransferObjects([Result 0], recipient)`); rangos del tipo Move, no del contrato (una comisión de 1001 llega a la red y aborta con `house`/0); sin `sender` ni gas | #14 |

### Hooks (`app/src/hooks/`)

| Hook | Qué devuelve |
|---|---|
| `queryKeys.ts` | **únicas** claves de TanStack Query: `['sui', red, recurso, …]` (`nodeInfo`, `lobby`, `game`, `txInfo`, `publishCheckpoint`, `checkpointTime`, `chainClock` (#73, TASK-8b: la muestra de la hora de la cadena de la cuenta regresiva, clave propia porque su `queryFn` además anota la muestra en el reloj de pantalla), `house`, `balance` con la dirección normalizada; #13: `myGames(red, pkg, cuenta)` = `['sui', red, 'myGames', pkg, <cuenta normalizada>]` y sus sub-claves `myActivity` = `[...myGames, 'activity']` y `myInvitations` = `[...myGames, 'invitations']`); **#73, dimensión del juego:** `lobby`, `myActivity` y `myInvitations` reciben un `games` opcional (`'all'` por defecto): "Todos" es la clave base y el **prefijo** de todas las demás, y un juego le suma `<juego>` al final (`['sui', red, 'lobby', pkg, 'coinflip']`), así que un `resetQueries`/`invalidateQueries` con la clave base alcanza cualquier filtro; los `bigint` como string. Claves de **mutación** (#12): `txAccount(red, cuenta)` = `['sui', red, 'tx', <cuenta normalizada> \| 'none']` y `txTarget(red, cuenta, objetivo)` = `[...txAccount, 'create']`, `[...txAccount, 'game', <id normalizado>]` o (#14) `[...txAccount, 'house']`, con un `case` por objetivo. #14: `houseCap(red, pkg, cuenta)` = `['sui', red, 'houseCap', pkg, <cuenta normalizada>]` |
| `txInvalidation.ts` | `transactionInvalidations`: la tabla única de qué reiniciar/invalidar tras una transacción propia (DL-6). #73: suma `claim` (`claim_timeout`) y `refundStalled` (`refund_stalled`), que invalidan como aceptar (la partida, el saldo de quien llama, la House y "Mis partidas"; el lobby se reinicia por la clave base). Desde TASK-8a son acciones de `TxAction` (`txSession.ts`): la tabla recibe solo un `TxAction` |
| `useGameRegistry` | #73: el registro de juegos armado de la **`config` completa** (con `upgrades` y `typeOrigins`), una sola vez mientras la config no cambia; ningún componente arma tags ni targets |
| `txSession.ts` | lo puro de la máquina (#12, sin React; no importa nada de `hooks/`, DL-12 de #13): los tipos de la máquina (`TxAction`, `TxOutcome`, `TxResult`, `TxPrecheckStop`, `ExecuteInput`, `TxVariables` con `account` y `targetHash`, `TxTarget`, `TxView`, `TxNotice`, `AdoptedTx`), `toTxEntry`, `mountSnapshot` (foto de **todo** el `MutationCache` al montar), `deriveTargetState` (en curso ajena, "sin confirmar" del objetivo, adopción) y, para "Mis partidas", `toTxGameEntry`/`liveTxGameIds` (H-6). #73 (TASK-8a): `TxAction` suma `claim` y `refundStalled` (objetivo `{ kind: 'game', gameId }`) y los valores por acción tienen la forma **neutral a la fuente** de `sui/gameTx.ts` (`CreateGameValue.created: CreatedGame`, `accept: ResolvedGame`, `claim: TimedOutGame`, `refundStalled: ExpiredGame`): las dos fuentes dan el mismo valor y los consumidores no distinguen cuál |
| `useTxTarget` | **una** llamada por vista con acciones sobre un objetivo (`{ kind: 'create' }`, `{ kind: 'game', gameId }` o, #14, `{ kind: 'house' }`): `view` (para los hooks de acción), `busy`, `notice` (`in_flight` / `adopted`), `unconfirmed` y `acknowledge` ("Ya la revisé"). Ver "Transacciones (#11, #12)" |
| `useExecuteTransaction` | máquina común de transacciones: `useExecuteTransaction(view)` → `stage` (ligada al objetivo con que se lanzó; otra cuenta ve `idle`), `outcome` (`success`/`failure` de **su** última ejecución, leído del caché por `runId`; nunca `unconfirmed`, que muestra la vista) y `execute`. #73: pasa la **`config` completa** a `transactionErrorMessage` (un abort informa el ID de la versión **ejecutada**, que puede ser cualquiera de `upgrades[]`) |
| `useCreateGame` / `useCancelGame` / `useRejectGame` / `useAcceptGame` | hooks finos sobre la máquina, que reciben la `view` de la vista (la partida sale de `view.target`): builder, relectura de la House (crear), y lo que se lee del resultado (partida creada y `feeChanged`; reembolso; el resultado de la aceptación). #73 (TASK-8a) **enrutan por la fuente**: `useCreateGame(view, gameKey?)` por `GameDef.createSource` (`legacy` mientras la config no tenga `upgrades`: `buildCreateGameTx` y `parseCreatedGame`; `duel` después: `buildCreateCoinflipTx` y `parseCreatedDuel`); `useAcceptGame(view, fila)`, `useCancelGame(view, fila)` y `useRejectGame(view, fila)` por el **tipo del objeto** (`fila.source` y `fila.gameKey`, de la fila o del detalle) a los builders de `game::*` o de `transactions/duel.ts`, con el `packageId` de la config y el `gameTag` y la fuente salidos del **registro**; ningún hook arma un tag, un target ni un argumento de tipo (ARQ-1) |
| `useClaimTimeout` / `useRefundStalled` | (#73, TASK-8a) hooks finos sobre la misma máquina para una partida de la fuente nueva con reloj (`useClaimTimeout(view, fila)` y `useRefundStalled(view, fila)`; objetivo `{ kind: 'game', gameId }`, invalidación `claim` / `refundStalled`): el builder (`buildClaimTimeoutTx` con la House, `buildRefundStalledTx`) y el valor leído del evento (`DuelTimedOut` con la cuenta como quien reclama, `DuelExpired`); sin `precheck`: la elegibilidad (`ENotExpired`, `ENotStalled`) la decide la cadena en la preflight. Desde TASK-8b los usa `TimeoutActions` ("Reclamar victoria" y "Reembolsar") |
| `useGameCatalog` | (#73, TASK-8b) lo que las pantallas necesitan del registro: `games` (el filtro del lobby), `creatable` (el selector de juego del formulario, solo con más de uno) y `multiSource` (el registro tiene la fuente nueva: recién entonces —tras el upgrade— aparecen el rótulo "anterior"/"nueva", el control de tiempo en el lobby y el filtro por juego; con el `testnet.json` de hoy las pantallas son las de siempre). `catalogOf(registry)` es la función pura |
| `screenClock.ts` / `screenClockContext.ts` / `useChainNow.ts` / `useChainClockSampling.ts` | (#73, TASK-8b; UX-3, ARQ-3, PROY-14) el **reloj de pantalla** de la cuenta regresiva: `createScreenClock({ now, setIntervalFn, clearIntervalFn })` es **un único intervalo** compartido por todas las cuentas regresivas (se crea con el primer suscriptor y se limpia con el último), **monótono** y con la hora de la cadena como referencia (`observe(chainMs, receivedAtMs)`: se conserva el mayor desfase observado entre la cadena y la hora local); pide el tick de 1 s mientras una cuenta corre (`live`) y baja a uno por minuto cuando solo quedan plazos vencidos (`coarse`, para el "venció hace N min"). `ScreenClockContext` lo inyecta (por defecto el de la app; los tests le dan uno falso). `useChainNow(deadlineMs)` y `useDeadlinePhase(deadlineMs)` (`unknown` / `running` / `expired` / `stalled`, esta última pasada la gracia `CLAIM_GRACE_MS`) se suscriben con un selector: quien usa la fase **solo se vuelve a renderizar al cambiar de fase**, no en cada tick. `useChainClockSampling()` alimenta el reloj: el estado del nodo (`useNodeStatus`, la misma clave que el indicador de red, sin pedidos de más) informa la altura del último checkpoint y su hora (`fetchCheckpointTime`) es la muestra, anotada **dentro del `queryFn`** (nunca en un efecto); sin altura no pide nada y la cuenta regresiva dice "calculando el tiempo restante…" (nunca inventa un tiempo con la hora local). Lo monta `ChainClockSampler` **una vez** por página y solo si hay un plazo que contar |
| `gameRow.ts` | (#73, TASK-8a) el **modelo de fila neutral a la fuente**: `GameRow` (`id`, `gameKey`, `source` `legacy`/`duel`, `creator`, `opponent`, `bet`, `feeRate`, `state` con las **seis** variantes del `Duel`, `control`: `null` en la fuente anterior y `{ id \| null, turnMs, label }` en la nueva), `ListedRow` (la fila de un listado: `{ kind: 'game', row, role, txDigest }` o la ilegible) y `rowFromGame`/`rowFromDuel`/`rowFromDetail`/`rowFromLobbyItem`/`rowFromMyGameEntry` (desde `GameDetailObject`, `LobbyItem` y `MyGameEntry`); las reglas de acciones de hoy (`rowAcceptState`, `rowCanCancel`, `rowCanReject`, `rowPlayerResult`) con las mismas reglas que para un `Game`; y las búsquedas en el registro que usan los hooks (`duelSourceOf`, `creatableGameOf`, `legacyGameKey`). Los componentes dibujan esto y no leen un `Game` ni un `Duel` |
| `useHouse` / `useSuiBalance` | la House de la config (sin intervalo; al montar y al foco) y el saldo de la cuenta conectada (sin cuenta no consulta) |
| `useHouseCap` | (#14) el `HouseCap` de la cuenta conectada: sin cuenta `{ kind: 'no_account' }` y ninguna consulta; con cuenta, `address` (normalizada), `cap` (`CapKnowledge`: `unknown` hasta la primera lectura exitosa, `known` con el cap o `null` desde entonces), `status`, `isFetching` y `refetch`. Ver "Panel de la House (#14)" |
| `houseAdminTx.ts` / `useUpdateFeeRate` / `useUpdateBetLimits` / `useWithdrawFees` | (#14) `houseCapPrecheck` (el `precheck` común de las tres acciones, por `getObject`) y los tres hooks finos sobre la máquina, que reciben la `view` del panel (`update` / `update` / `withdraw`); el valor es el evento de la transacción (`null` si no se pudo leer) |
| `useMyGames` | "Mis partidas" de la cuenta conectada: sin cuenta `{ kind: 'no_account' }` y ninguna consulta; con cuenta, `sections` (las tres, ya fijadas y deduplicadas, con **todas** las filas —anteriores, nuevas e ilegibles— en el modelo neutral `ListedRow`, sin filtrar nada: lo que dibujan los componentes desde TASK-8a), `unreadableEvents`, `activity` e `invitations` (`MyGamesSource`: `status` de la primera carga, `hasData`, `refreshRetrying`, `refreshError`, `hasNextPage`, `isFetchingNextPage`, `nextPageError`, `stalled`, `lowerBound`, `end`, `loadMore`, `retry`), `isFetching` y `refresh`. Ver "Mis partidas (#13)" |
| `useAccountTxBusy` | hay una transacción de la cuenta conectada en curso, de cualquier objetivo (`useIsMutating` con `txAccount`); sin cuenta, `false`. El aviso "en curso" único de "Mis partidas" |
| `useLobby` (+ `usePublishCheckpoint`) | filas, `ReadStatus` combinado con la publicación, `hasNextPage`, `isFetchingNextPage`, `nextPageError`, `stalled`, `lowerBound`, `end`, `loadMore`, `refresh`. #73: `useLobby()` devuelve en `items` **todas** las filas (anteriores, nuevas e ilegibles) en el modelo neutral (`ListedRow`; `role: 'creator'` marca las que creó la cuenta conectada) y **no filtra** las de la fuente nueva (TASK-8a retiró la vista de hoy de 7b); `useLobbyEntries(games = 'all')` devuelve las mismas como las leyó `sui/` (`entries`, con `isMine` y el control de tiempo de las nuevas), para "Todos" o un juego, cada uno con su propia clave de consulta |
| `useGame` | `invalid_id` sin consulta, o la partida con su `ReadStatus`; refresco cada 15 s y al foco, salvo tras un error definitivo (DL-7). #73 (TASK-8a): `detail` es la unión `Game` / `Duel` (`GameDetailObject`, por el tipo exacto del objeto; `rowFromDetail` la pasa al modelo neutral) |
| `useTransactionTime` / `useCheckpointTime` | hora inmutable (`staleTime: Infinity`); sin digest (`null`/`''`) o sin número no consultan |
| `useNodeStatus`, `useWalletAccount`, `useAppConfig` | indicador de red, cuenta conectada y config |

### Componentes de transacción y listas (#11, #12, #13)

| Componente | Qué hace |
|---|---|
| `TransactionStatus` | etapa en curso o resultado del nodo: éxito con digest (link solo en testnet), costo de red y nota si no se indexó; "sin confirmar" con digest y sin "Reintentar"; fallo con mensaje y, si se ejecutó, digest y costo |
| `CreateGameForm` | formulario de la portada (ver "Formulario de creación"); `useTxTarget({ kind: 'create' })`; navega al detalle con el aviso en el `state` del router |
| `GameActions` | "Aceptar" (ver "Aceptar y resultado"), "Cancelar" (creador) y "Rechazar" (invitado) en el detalle, con **una** `useTxTarget` de la partida y un `TransactionStatus` por acción, más el aviso "en curso", el resultado adoptado y **una** alerta "sin confirmar" con "Ya la revisé". `variant='row'` (#13) es la fila de "Mis partidas": sin "Conecta tu wallet…" ni el aviso "en curso" (los da la página), y sin acciones después de un `success` propio o adoptado en la fila (H-3). #73 (TASK-8a): recibe la **fila neutral** (`GameRow`, ver `gameRow.ts`) y los hooks enrutan por su fuente: el mismo marcado para una partida anterior y una nueva; un estado que no es `Pending` no ofrece aceptar, cancelar ni rechazar. #73 (TASK-8b): una partida `Active` de la fuente nueva suma `TimeoutActions` (abajo); el resultado adoptado de un reclamo o un reembolso (otra pestaña, la fila de "Mis partidas") se muestra con su texto (`claimedText`/`refundedText`, de `gameTexts.ts`; el `adoptedHouseStatus` del panel de la House sigue devolviendo `null` para esas dos) |
| `TimeoutActions` | (#73, TASK-8b) las acciones de tiempo de una partida `Active` con reloj: **"Reclamar victoria"** (el rival de quien no movió cobra el pozo menos la comisión; cualquiera la ejecuta) y **"Reembolsar"** (cada jugador recupera su apuesta, sin comisión), por la misma máquina (`useClaimTimeout` y `useRefundStalled`, con candado y "sin confirmar"). Cada botón lleva, **visibles** y enlazados con `aria-describedby`, lo que pasará con los fondos (`claimDescription`/`refundDescription`, UX-8) y, si no está disponible, el motivo (UX-9: "Conecta tu wallet", "Aún no venció el plazo (quedan 3 min 20 s)", "Esta partida ya terminó", "Hay otra transacción en curso…", "La transacción anterior quedó sin confirmar…", "Leyendo la hora de la red…"); en la fila de "Mis partidas" el nombre accesible suma la partida (UX-10). Cuando deben mover los dos no hay "Reclamar" (nadie gana: solo "Reembolsar" al vencer); con uno pendiente, "Reembolsar" aparece pasada la gracia de 7 días. Un plazo vencido no ofrece "jugar": no hay botón de jugada. Los `id` de los textos enlazados salen de la partida (sin `useId`: M-4 de #12) |
| `GameStatus` | (#73, TASK-8b; UX-1) el resumen de una partida de la fuente nueva para una cuenta, en el orden **estado → turno → tiempo → siguiente paso**, sin jerga del contrato; una `Active` suma "Te toca a ti" / "Le toca a `<contraparte>`" / "Les toca a los dos" y la cuenta regresiva; una región `role="status"` (vacía hasta que vence el plazo) anuncia **una sola vez** que venció (UX-4). Solo la **fase** del plazo vuelve a renderizarlo |
| `Countdown` | (#73, TASK-8b; UX-2, UX-3, UX-4) la cuenta regresiva de un plazo: `role="timer"` con `aria-live="off"`, clase `clock-counter` (números tabulares) y, con `withMoment`, la fecha y hora absolutas en un `<time dateTime>` (también como `title`). Es el único nodo que se vuelve a renderizar con el tick |
| `ChainClockSampler` | (#73, TASK-8b) monta `useChainClockSampling` una sola vez por página (detalle y "Mis partidas") y solo si hay una partida activa con reloj |
| `deadlineFormat.ts` / `gameTexts.ts` | (#73, TASK-8b) funciones puras: `formatDeadline(remainingMs)` ("quedan 2 días 3 h", "quedan 5 h 12 min", "quedan 9 min 30 s", "quedan 45 s", "venció hace 5 min", "venció ahora"; sin dependencias de fechas) y el **único módulo de textos** de las vistas nuevas (UX-6: los verbos "Reclamar victoria", "Reembolsar", "Aceptar", "Cancelar", "Rechazar", los estados "En juego", "Ganó por tiempo" y "Nadie movió a tiempo: cada jugador recuperó su apuesta", el siguiente paso por estado y cuenta, el turno, los textos de fondos y de motivos y los resultados adoptados) |
| `MyGamesSection` / `MyGameRow` | una sección de "Mis partidas" con su pie (`sectionFooter`), las notas de relectura y las filas (`li.my-game-row[data-game-id]`; en "Terminadas", el rol y `.my-game-result`; en las otras dos, `GameActions variant='row'`). #73 (TASK-8a): reciben `ListedRow` (las dos fuentes con el mismo marcado). TASK-8b: una fila de la fuente nueva con reloj suma su control de tiempo (solo si tiene reloj), una `Active` suma su `GameStatus` compacto (turno, plazo con cuenta regresiva y siguiente paso) entre la línea y las acciones, y las terminadas dicen cómo terminaron: "Ganó por tiempo" (`.my-game-result`: "Ganaste/Perdiste por tiempo" con el reparto) y "Nadie movió a tiempo: cada jugador recuperó su apuesta" (sin comisión) |
| `HistoryTime` | `CreatedAt` (hora de la transacción de una fila, "—" si no llega) y `FloorSince` (" (desde <fecha>)" del piso del nodo), comunes al lobby y a "Mis partidas" |
| `GameDetail` | el detalle de la partida; con la partida resuelta y la cuenta conectada como creador o aceptante, "Resultado para ti: ganaste/perdiste" (DL-12, leído del objeto). #73 (TASK-8a): recibe la fila neutral (`GameRow`, de `rowFromDetail(useGame(...).detail)`) y muestra la misma pantalla para las dos fuentes. TASK-8b: una partida de la **fuente nueva** suma el resumen de `GameStatus` (arriba de la ficha), la fila "Reloj" y el detalle de cada terminal por la variante del **objeto**: `Resolved` ("Resuelta"), `TimedOut` ("Ganó por tiempo": ganador, pozo, comisión y pago al rival del que no movió, "Resultado para ti: ganaste/perdiste por tiempo") y `Expired` ("Nadie movió a tiempo": "Devuelto a cada jugador", sin comisión ni ganador, "recuperaste tu apuesta"); una partida de la fuente anterior se dibuja como siempre |
| `LobbyList` | #73 (TASK-8a): dibuja las filas de `useLobby(selección)` (`ListedRow`, las dos fuentes). TASK-8b: con las dos fuentes en el registro (`useGameCatalog().multiSource`, tras el upgrade) suma el **filtro por juego** (`<label>Juego</label>` con `<select>`, "Todos" por defecto, la cantidad visible "3 partidas" y, con más páginas, "; puede haber más"), el rótulo "anterior"/"nueva" y el control de tiempo ("10 min por jugada", "sin reloj") de cada fila **como texto**, y el vacío de un juego elegido dice "No hay partidas abiertas de `<juego>`". Con una sola fuente (el `testnet.json` de hoy) el lobby es el de siempre |
| `createdNotice.ts` | escribe y lee el aviso de creación del `state` del router (costo como string: react-router serializa la ubicación con `JSON.stringify`) |
| `txNotice.ts` | el texto "Hay una transacción en curso desde esta cuenta; espera a que termine", común al formulario, al detalle, a "Mis partidas" (una vez por página) y al panel de la House |
| `HouseAdminPanel` | (#14) el panel de la cuenta con el cap: `.house-config` y los tres bloques `[data-house-action]` (`fee`, `limits`, `withdraw`), cada uno con su `TransactionStatus`; **una** `useTxTarget({ kind: 'house' })`. Ver "Panel de la House (#14)" |

### Lecturas (#10)

- **Formato = BCS exacto** (DL-1): `Game` desde `content` y eventos desde `bcs`, con esquemas que replican el layout
  Move; tipo exacto `<originalPackageId>::game::Game` (DL-9: `originalPackageId`, no `packageId`), dueño compartido,
  re-serialización comparada byte a byte e invariantes de `game.move`. Lo que no encaja es `ReadDataError`: en el lobby
  queda como fila "Partida ilegible" sin ocultar las sanas; nunca se muestra como `Pending` (SEG-10). El `json` del nodo
  no se usa. Fixtures reales en `contracts/fixtures/game-reads.localnet.json`.
  **#73:** el `Duel<G>` y sus 7 eventos se leen igual (`duel.ts`, `events.ts`), pero su tipo lleva el ID de **definición**
  de `typeOrigins` (el del upgrade que introdujo el módulo, no el original) y, en el tag de `G`, el del módulo del juego;
  el registro de juegos (`gameRegistry.ts`) arma esos tags por (módulo, nombre) y ningún componente lo hace. Fixtures
  reales en `contracts/fixtures/duel-reads.localnet.json` y `duel-tx.localnet.json` (producción) y `duel-clock.localnet.json`
  (ensayo: solo prueba el mecanismo del reloj; ningún test toma de ella una constante de producción).
- **Montos de una partida resuelta** = `resolutionAmounts` (pozo `2 × bet`, comisión `⌊pozo × fee_rate / 10 000⌋`, pago
  `pozo − comisión`): fórmula de la v1 del contrato (D-20261030-16 D2/D3). Un upgrade que la cambie conserva la vieja para
  las partidas resueltas con el código viejo (por versión del `Game` o leyendo el evento), en el mismo PR (`agents.md`
  §5). La lectura de partidas no replica `MAX_FEE_BPS`; solo la validación de cortesía del panel de la House lo hace
  (`HOUSE_MAX_FEE_BPS`, #14; `agents.md` §5).
- **Lobby (DL-2, DL-3, M-1, M-2, M-4):**
  - descubre las partidas por `GameCreated` (eventos del paquete original) y lee los objetos en lote; solo muestra las
    abiertas en `Pending`; las más recientes primero;
  - **cota inferior** = máx(checkpoint de la **publicación**, piso del nodo + 16 000). La publicación sale de
    `publishTxDigest` de `contracts/deployments/<red>.json`; el piso (`lowestAvailableCheckpoint`) se relee al inicio de
    **cada** página; el margen solo se suma con piso > 0. Si el nodo ya podó la publicación, `fetchPublishCheckpoint` da
    `null` y la cota es solo piso + 16 000 (`kind` `node_floor`): las listas muestran la nota o el sufijo
    `(desde <fecha>)`, salvo «Sin partidas abiertas en lo revisado» con más páginas por revisar. En testnet pasa con
    la publicación de #8 (checkpoint 402798973; piso 404332001 el 2026-11-19);
  - paginación acotada y calibrada en #10 (sondas P5/P7): **50** eventos por pedido, hasta **2** pedidos por página,
    objetivo de **20** abiertas por página, margen de **16 000** checkpoints (≈ 1 h a ≈ 4,36 checkpoints/s);
  - un cursor que no avanza es un error visible (`PaginationStalledError`, M-2) y solo deja "Actualizar";
  - **sin refresco automático:** "Actualizar" vuelve a la primera página; sin intervalo ni refetch al volver el foco (sí se
    vuelve a pedir al volver a la portada, por el montaje).
- **Detalle (`#/game/:id`):** lee el objeto; se refresca cada **15 s** y al volver el foco, salvo tras un error
  definitivo (no existe, no es una partida, datos ilegibles: `gameRefetchInterval`, DL-7); con la red caída sigue.
  "Última actividad" es la hora de `previousTransaction`, que es la **última** transacción que tocó el objeto, también
  una **fallida** (sonda P6 de #10): nunca se presenta como "la que la resolvió".
- **Política común de lecturas** (`QueryClient` de `AppProviders`, DL-5): corte de **10 s** por intento, decidido por la
  señal que se disparó (corte propio ⇒ transitorio; cancelación de TanStack ⇒ no); solo se reintenta lo transitorio
  (`UNAVAILABLE`, `INTERNAL`, `DEADLINE_EXCEEDED`, `RESOURCE_EXHAUSTED`, `UNKNOWN`, `ABORTED`, el corte propio y la
  transacción sin checkpoint), **2 reintentos** a 1 s y 2 s; la UI muestra "Reintentando… (intento n de m)". "No
  existe", datos ilegibles, historial podado y cancelación no se reintentan.
- **Historial del nodo** (D-20261102-04 (1), P-1 (a)): en testnet el lobby solo cubre lo que conserva el fullnode
  público (piso `lowestAvailableCheckpoint`; la retención la fija el operador del nodo: ≈ **14,6 días** en #10; el
  2026-11-19, 11 épocas al medir y 12 a las 21:54Z, es decir, poda por época, ≈ **10-12 días**, medido en #17). Una
  partida abierta más vieja no aparece en la lista aunque siga `Pending`: se ve por su ID en `#/game/:id`, que lee el
  objeto. Sin filas, el lobby dice "No hay partidas abiertas en el historial disponible del nodo (desde <fecha>)" y,
  con filas, deja esa nota al pie; la fecha es la del checkpoint de la cota, una aproximación de hasta ~1 h. La hora
  de una transacción podada sale como "—".
- **Listas por eventos (lobby y "Mis partidas"):** en el fullnode público de testnet, `client.listEvents` del SDK (sin
  rango de checkpoints) falla con `OUT_OF_RANGE` (sonda P7 de #10). Toda lista por eventos usa el crudo
  `client.ledgerService.listEvents` de `sui/eventScan.ts`, con `startCheckpoint` (la cota de arriba, `historyLowerBound`),
  y trata `OUT_OF_RANGE` como **fin del historial disponible** (`HistoryPrunedError`), no como error. Excepción: si el
  `google.rpc.ErrorInfo` de `grpc-status-details-bin` trae `reason = ABOVE_LATEST_AVAILABLE` (`rpcErrorDetails.ts`), el
  nodo todavía no indexó el checkpoint pedido; es transitorio y se reintenta como `HistoryNotIndexedError`, sin dar la
  página por `history_pruned`. La paginación del SDK solo vale contra un nodo sin poda (p. ej. la localnet). El filtro
  `eventType` exige direcciones completas. "Mis partidas" suma el filtro por remitente: ver "Mis partidas (#13)".
- **IDs de entrada** (D12, SEG-9): implementado en `ids.ts` (`parseObjectIdInput`) y usado por `useGame`: un ID de la
  URL se valida y normaliza antes de consultar; uno inválido no consulta la red. Todo ID o dirección que entre por
  formulario pasa por el mismo borde antes de consultar o armar un PTB (la invitación usa `parseAddressInput`, #11). `explorer.ts` valida
  pero no normaliza; los IDs de config ya llegan normalizados.
- Lecturas solo con TanStack Query sobre `useCurrentClient()` y claves de `queryKeys.ts`; nada de `useEffect` para pedir
  datos (PROY-14). La hora de un evento no viene en `listEvents`: sale de la transacción (`timestampMs`).

### Transacciones (#11, #12)

Una sola máquina para crear, cancelar, rechazar y aceptar (y para el panel de #14): `useExecuteTransaction`. Corre
entera dentro de la `mutationFn` de TanStack (`retry: false`: una transacción nunca se reintenta sola), así que termina
aunque el componente se desmonte, y nunca lanza hacia el componente (LIM-8). Cada mutación vive en el `MutationCache`
del `QueryClient` de la pestaña, con la clave de mutación de su objetivo (`queryKeys.txTarget`), `gcTime: Infinity`
(se conserva durante la carga de la página) y `networkMode: 'always'` (sin red no queda en pausa: la preflight falla con
el texto de red).

| Etapa | Texto | Qué pasa |
|---|---|---|
| `preflight` | "Verificando la transacción…" | sin cuenta (en las variables) ⇒ "Conecta tu wallet". `precheck` de la acción (crear: **relee la House** y la compara con lo mostrado, M-2). Después, **preflight propia**: simula una **copia** con `sender` (`build({ client })`). Nada de esto abre la wallet |
| `signing` | "Esperando la firma en la wallet…" | a la wallet va el `Transaction` **sin construir** (la wallet resuelve gas y pago) |
| `confirming` | "Confirmando en la red…" | `waitForTransaction` por digest con efectos y eventos. **El nodo es la única fuente de éxito o fallo** (DL-2, SEG-10): de la wallet solo se toma el digest |
| `indexing` | "Actualizando datos…" | si la confirmación no trae `checkpoint`, `waitForCheckpoint`; después, las invalidaciones de la acción |
| `done` | — | queda el `outcome` |

- **`build(sender)` y `precheck(signal, sender)` (#14, D-5):** la máquina pasa la dirección de la cuenta del clic al
  `precheck` y a las **dos** llamadas a `build` (la preflight y la firma). Las acciones de partidas la ignoran; el retiro
  de la House la usa como destino (`recipient`) y el `precheck` del `HouseCap` como dueño esperado.
- **Cuenta capturada (DL-11 de #13, MINOR-1 de #12):** `execute` guarda en las variables de la mutación (`TxVariables`)
  la cuenta del clic (el `UiWalletAccount` de `useCurrentAccount()`) y el `targetHash` del objetivo. `run` usa **esa**
  cuenta para la preflight, para firmar (`signAndExecuteTransaction({ transaction, account })`), para interpretar el
  resultado (`ExecuteInput.interpret(nodeResult, signer)` recibe la dirección que firmó; crear y aceptar la usan para
  reconocer su evento) y para la invalidación. Si la wallet ya no expone esa cuenta, el kit lanza antes de abrirla: sin
  digest, "La wallet no completó la operación…". La **etapa** queda ligada al `targetHash` con que se lanzó: si la vista
  pasa a otra cuenta, ve `idle` y `outcome: null`; al volver, la etapa y el resultado de la cuenta original.
  **Límites:** en "Mis partidas" el cambio de cuenta remonta la página (`key={address}`), así que esto rinde en el
  detalle y en el formulario; si después del cambio la **misma** instancia lanza una acción con la otra cuenta, su etapa
  y su `runId` pasan a ser de esa ejecución y, al volver, ya no muestra el resultado anterior (su "sin confirmar" sigue
  bloqueando el objetivo). La burner no permite reproducirlo, y en el smoke de #17 (O-1, O-9) tampoco Slush: conecta
  una sola cuenta a la vez (el "+" de "Connected accounts" no hace nada) y no deja cambiar de cuenta con la ventana de
  la wallet abierta. Para cambiar de cuenta: desconectar, cambiar la cuenta en Slush y volver a "Conectar wallet". Sin
  una wallet que lo permita, el caso queda sin verificar; la guía del cambio de cuenta va al rediseño de UI/UX
  ([#72](https://github.com/sdelvalle57/sui_battleship/issues/72)).
- **Resultados:** `success` (digest, valor leído del resultado, `indexed`, costo de red = cómputo + storage − rebate);
  `failure` (mensaje y, si se ejecutó, digest y costo); `unconfirmed` (digest), **solo** cuando el nodo no respondió o
  venció el corte. Un error de la wallet o del SDK con digest, o cualquier error después de tenerlo, nunca es `failure`
  (M-3 (b)): se consulta al nodo y, si no confirma, queda "sin confirmar" con el digest e invalida igual. Un
  `status.success: false` del nodo sí es `failure`. Si el nodo confirmó el éxito y no se pudo interpretar el resultado,
  es `success` con `value: null`.
- **"Sin confirmar":** "La transacción se envió pero la red no la confirmó todavía; revísala antes de volver a
  intentar", sin "Reintentar". Bloquea su **objetivo** (el formulario de creación, o esa partida) durante la carga de
  la página, aunque se salga de la pantalla y se vuelva, hasta que la vista lo reconoce: "Ya la revisé: crear otra
  partida" en el formulario y "Ya la revisé" en el detalle (`acknowledge` borra esa mutación del caché). La alerta la
  dibuja **solo** la vista, desde `useTxTarget().unconfirmed`: una por vista, nunca una por acción (el `outcome` de los
  hooks de acción nunca es `unconfirmed`).
- **Indexación (S-1 bis de #11):** en el fullnode 1.83, después de ejecutar, `getTransaction` responde "not found" hasta
  que la transacción está en un checkpoint (≈ 0,44 s en localnet) y `getObject` puede devolver un momento la versión
  vieja; `waitForTransaction` vuelve ya con `checkpoint` (≈ 0,6 s). Por eso `indexing` normalmente no pide nada; si hace
  falta, `waitForCheckpoint` repite `getTransaction` cada 500 ms y cuenta el "not found" como intento fallido.
- **Cortes** (topes, no latencias esperadas; S-1 no los cambió): preflight **20 s** (`TX_PREFLIGHT_TIMEOUT_MS`),
  confirmación **30 s** (`TX_CONFIRM_TIMEOUT_MS`), indexación **30 s** (`TX_INDEX_TIMEOUT_MS`); si vence la indexación,
  éxito con "La lista puede tardar unos segundos en mostrarlo". La firma no tiene corte (es del usuario). Un error de
  red o el corte en la relectura de la House o en la preflight ⇒ "No se pudo verificar la transacción (red); intenta
  de nuevo", sin pasar por `errors.ts` (M-3 (a)).
- **Candado global por cuenta (DL-7 de #12):** `execute` no hace nada si hay una mutación de la cuenta en curso
  (`queryClient.isMutating` con la clave `txAccount`, de cualquier objetivo y de cualquier vista) o si el objetivo
  tiene un "sin confirmar". Como `mutateAsync` despacha `pending` antes de su primer `await`, dos clics en el mismo tick,
  de una o de dos vistas, ejecutan una sola vez. Los botones se deshabilitan con `useTxTarget().busy`
  (`useIsMutating` de la cuenta) o con un `unconfirmed` del objetivo.
- **Avisos de la vista (`useTxTarget().notice`):** `in_flight` = hay una transacción de la cuenta en curso que **no**
  lanzó esta vista ("Hay una transacción en curso desde esta cuenta; espera a que termine"); la propia nunca la avisa.
  `adopted` = el resultado de una mutación **ajena** del mismo objetivo que empezó después de montar la vista o estaba
  en curso al montar (foto `mountSnapshot` de **todo** el caché, así un cambio de cuenta sin desmontar no adopta
  mutaciones viejas de la otra cuenta); se muestra con el texto de su acción, y un crear adoptado con la partida
  identificada navega como el propio. Lo que terminó antes de montar no se adopta (no se navega dos veces), y el
  `adopted` se descarta en cuanto la vista lanza una propia o adopta otra más nueva. La identidad de cada montaje
  (`viewId`) y de cada ejecución (`runId`) sale de contadores de módulo: ni `crypto.randomUUID()` ni `useId()`.
- **Límite conocido (R-5):** el candado es **por pestaña** (un `QueryClient` por pestaña). Entre dos pestañas con la
  misma cuenta, una segunda aceptación, cancelación o rechazo que pasa las dos preflights se **ejecuta** y aborta con
  `game`/4 (cuesta gas); crear dos veces deja una segunda apuesta (se recupera cancelando) y un depósito de storage que
  no se recupera.
- **Errores al preparar (DL-10 de #12):** un `SimulationError` **sin** abort ni `executionError` es un rechazo del nodo
  antes de simular (p. ej. un comando después del de `Random`, o la selección de gas por saldo insuficiente, ambos con
  `INVALID_ARGUMENT`): "No se pudo preparar la transacción: …", sin abrir la wallet. Si su `cause` es un corte de red
  transitorio (`UNAVAILABLE`, …), la preflight lo convierte en `PreflightNetworkError` (texto de red). Con
  `executionError` y sin abort (p. ej. `InsufficientCoinBalance`): "La red no ejecutó la transacción: …".
- **NIT-2:** si la wallet rechaza **sin** digest pero el error trae un abort (una wallet que simula por su cuenta), se
  muestra el abort mapeado y se aplican las invalidaciones de la acción (el estado mostrado está viejo).
- **Invalidación (DL-6, `txInvalidation.ts`):**

  | Acción | `resetQueries` | `invalidateQueries` (en este orden) |
  |---|---|---|
  | crear | `lobby` (vuelve a la primera página) | `balance` de la cuenta, `myGames` de la cuenta |
  | cancelar / rechazar | `lobby` | `game` de esa partida, `balance` de la cuenta, `myGames` de la cuenta |
  | aceptar | `lobby` | `game` de esa partida, `balance` de la cuenta, `house` (cobró la comisión), `myGames` de la cuenta |
  | cambiar comisión / cambiar límites (#14) | — | `house`, `houseCap` de la cuenta |
  | retirar comisiones (#14) | — | `house`, `balance` de la cuenta (recibió el `Coin`), `houseCap` de la cuenta |

  `myGames` (#13, DL-7) es el prefijo de las dos fuentes de "Mis partidas" de la cuenta que firmó, y va **al final**:
  relee en serie todas sus páginas cargadas (ver "Mis partidas (#13)"). Sin cuenta, ni `balance` ni `myGames`. Nunca
  `nodeInfo`, `txInfo`, `publishCheckpoint` ni `checkpointTime`. Se aplica también tras un abort en la preflight, un
  fallo del nodo y un "sin confirmar" (el estado pudo cambiar). `done` llega **después** de la relectura: con el lobby o
  "Mis partidas" montados, "Actualizando datos…" dura lo que tarde esa lectura. Las acciones de la House (H-5 de #14) no
  reinician nada ni tocan partidas, `lobby` o `myGames`; sin cuenta, solo `house`.
- **Mensajes de abort** (`errors.ts`, M-5): por **módulo + código**, solo si el abort viene de nuestro `packageId`,
  `originalPackageId` o de cualquier `upgrades[].packageId` (normalizados; #73, V-5: el abort informa el ID de la versión
  ejecutada), con el sufijo de diagnóstico fijo `(código <módulo>/<n>)`, p. ej. "Solo quien creó la partida puede
  cancelarla. (código game/3)". Los textos de `game` 0–10, `house` 0–4 y `duel` 0–25 (#73) viven solo en
  `ABORT_MESSAGES` (tabla de `contracts/README.md`, "Abort codes"). Fallbacks:

  | Caso | Mensaje |
  |---|---|
  | código desconocido de `game`/`house` | "El contrato rechazó la operación (código game/99)" |
  | abort de otro paquete | "La transacción abortó en `0x1234…abcd::<módulo>` (código N)", sin traducir |
  | cancelación del runtime sin abort: falta de aleatoriedad (`Unknown` con `ExecutionCancelledDueToRandomnessUnavailable` o "randomness could not be generated") | "La red canceló la transacción sin ejecutarla (la aleatoriedad de la red todavía no está disponible): no cambió nada salvo el costo de red; intenta de nuevo en unos segundos" |
  | cancelación del runtime sin abort: congestión (`CongestedObjects`) | "La red canceló la transacción sin ejecutarla (hay congestión en un objeto compartido): no cambió nada salvo el costo de red; intenta de nuevo en unos segundos" |
  | otro fallo sin abort (gas, objetos, `InsufficientCoinBalance`) | "La red no ejecutó la transacción: …" |
  | error de la wallet sin abort | "La wallet no completó la operación: …" o "La wallet no completó la operación (sin detalle del error)" |
  | `SimulationError` sin abort ni `executionError`, u otro error al preparar (ni simulación ni red) | "No se pudo preparar la transacción: …" |
  | red o corte al verificar | "No se pudo verificar la transacción (red); intenta de nuevo" |

  `findMoveAbort` reconoce el abort estructurado y, por texto, **dos** formatos: el del SDK (`abort code: N, in
  '0x…::<módulo>::…'`) y el Rust del nodo (`MoveAbort(MoveLocation { module: ModuleId { address: …, name:
  Identifier("<módulo>") } … }, N)`). La forma en que la CLI **presenta** un abort ("… aborted within function … with
  code N") no se reconoce: nunca llega a la app (R-1 de #11). Los aborts de aceptar se ubican en
  `game::assert_acceptable`; el mapeo es por módulo y código, así que no cambia.

### Formulario de creación

- **Términos de la House** (`useHouse`): "Mínimo X SUI · máximo Y SUI" y "Comisión Z (la partida guarda esta
  comisión)"; sin la House leída no se puede crear (estado de lectura con "Reintentar"). Antes de firmar se relee: si la
  comisión o los límites cambiaron, se detiene con "La comisión cambió de X a Y; revisa y vuelve a confirmar" (y/o los
  límites) sin abrir la wallet (M-2). Si igual la partida guarda otra comisión, el aviso de creación lo dice
  (`feeChanged`).
- **Monto:** `parseSuiToMist`, **sin recortar** (un espacio es "Monto inválido: solo números y punto decimal, sin
  espacios ni separador de miles"); límites **inclusive**; saldo ≥ apuesta + **0,01 SUI** de reserva de gas de
  cortesía (`CREATE_GAS_RESERVE_MIST`). Si el saldo no se pudo leer no bloquea y se avisa: la wallet lo verifica.
- **Invitación (opcional):** se recorta y se normaliza con `parseAddressInput` (valen la forma corta y las mayúsculas);
  la propia cuenta ⇒ "No puedes invitarte a ti mismo".
- **Estimación** "Si alguien acepta: pozo · comisión · al ganador", con `resolutionAmounts` y la comisión de la House.
- **Costo:** nota previa con el depósito de almacenamiento, que **no se recupera** (D-20261030-15 D3; medido en #6 al
  precio de testnet: **1 953 200** MIST abierta y **2 196 400** MIST con invitación, `GAME_STORAGE_DEPOSIT_MIST`), y la
  reserva de gas; tras el éxito, el costo real de red de esa transacción. #73 (TASK-8b): la cifra es la de la **fuente a la
  que va "crear"** (`GameDef.createSource`, por el selector puro `storageDepositFor` de `sui/createGame.ts`): con `legacy` (el
  `testnet.json` anterior al upgrade del 2026-12-31) el texto es **idéntico** al de siempre; con `duel`, el depósito del `Duel` medido en TASK-8a,
  **2 409 200** MIST abierta y **2 652 400** MIST con invitación (`DUEL_STORAGE_DEPOSIT_MIST`, +456 000 MIST sobre el del
  `Game`: el `Duel` tiene más campos), con el mismo formato. La nota va **antes** del botón (UX-15).
- **Juego y tiempo por jugada (#73, TASK-8b):** el selector de juego (`<label>Juego</label>` con `<select>`) aparece **solo con más
  de un juego creable**; un juego **con reloj** ofrece los 7 controles de tiempo (10, 20, 30 y 60 min; 1, 3 y 7 días) en un
  `fieldset` con `legend` "Tiempo por jugada" y radios con nombres legibles ("10 min por jugada"), con el primero marcado y el valor
  por defecto declarado en el texto; el coinflip crea con el control 0 y **no muestra ninguna opción de tiempo**. Mientras no haya un
  constructor de la creación de un juego con reloj (lo agrega el juego que lo use, #18), el botón de un juego así queda
  deshabilitado con el motivo a la vista ("Este juego todavía no se puede crear desde la app"): ningún control de tiempo se
  ofrece sin viajar a la transacción.
- **Después de crear:** con la partida identificada (único `GameCreated` del firmante) navega a `#/game/<id>` con el
  aviso "Partida creada", digest y costo; en una invitación, "Comparte el enlace de esta página con el invitado;
  guárdalo, o encuéntrala en «Mis partidas»" (R-7 de #13; las invitaciones no aparecen en el lobby). Sin identificarla, queda en la
  portada con "Partida creada" y el digest.
- **Detalle:** "Cancelar" solo para el creador y "Rechazar" solo para el invitado, en `Pending`; el reembolso que se
  muestra sale del `GameCancelled` de la transacción. Sin cuenta, el formulario dice "Conecta tu wallet para crear una
  partida" y el detalle no muestra botones: en una partida `Pending` dice "Conecta tu wallet para aceptar la partida,
  cancelarla si es tuya o rechazarla si te invitaron", y en una terminada, nada.

### Aceptar y resultado (#12)

- **Quién ve "Aceptar"** (`acceptState`, M-3): solo en `Pending`, con cuenta conectada, si la cuenta no es el creador
  y, en una invitación, si es el invitado (el invitado ve "Aceptar" y "Rechazar"). El creador no ve "Aceptar" (no se
  juega contra uno mismo). Una cuenta conectada que abre una invitación ajena ve "Esta invitación es para otra
  dirección." sin botón (D-20261103-02; el mismo texto que el abort `game`/5). El contrato valida igual (SEG-2).
- **Antes de aceptar:** "Apuestas `<bet>` SUI, igual que el creador. El ganador se sortea on-chain al ejecutarse la
  transacción (50 % cada uno) y pagas su gas." y la nota "Si tu wallet muestra una vista previa con un ganador o un
  cambio de saldo, es una simulación: el sorteo real ocurre cuando la red ejecuta la transacción." (DL-5).
- **Saldo** (`acceptBalanceCheck`): hace falta la apuesta más **≈ 0,01 SUI** de reserva para el gas
  (`ACCEPT_GAS_RESERVE_MIST` = 10 000 000 MIST). Si no alcanza, "Aceptar" se deshabilita con "Saldo insuficiente:
  necesitas `<bet>` SUI de apuesta más ≈ 0.01 SUI de reserva para el gas". Si el saldo no se pudo leer, no bloquea: "No
  se pudo leer tu saldo: no se verificó si alcanza (la wallet lo hará al firmar)". **Medición** (TASK-1 de #12, S-4, en
  localnet con precio de gas 1000): el budget que el nodo elige en la preflight de aceptar fue **3 474 748** MIST con
  una moneda de gas y **4 474 748** con dos; con margen 2× y redondeado hacia arriba a 0,005 SUI, 0,01 SUI (cubre también
  el costo sin ningún rebate, 1 000 000 + 6 186 400 MIST). Es cortesía: entre `bet` + budget y `bet` + reserva la app
  marca "insuficiente" un saldo que el nodo aceptaría. El budget escala con el precio de gas de la red. **Medido en
  testnet** (O-7 del smoke de #17, el `gasData` que eligió la wallet del owner): `gasBudget` **3 474 748** y
  **3 474 772** MIST con precio de gas 1000, por debajo de la reserva de 10 000 000; la reserva no cambia.
- **Transacción** (`useAcceptGame`, DL-1/DL-3): `splitCoins(gas, [bet])` con la apuesta del `Game` leído y
  `accept_game(game, house, coin, random)` como **último** comando; sin `precheck` (la preflight ya valida estado,
  versión y House). El nodo simula con `Random` (S-1 de #12), así que un abort (`game`/4, 5, 9, 10) sale en la preflight
  sin abrir la wallet. Por el camino de la wallet, la confirmación de una aceptación tardó 0,6-1,4 s en localnet (S-3).
- **Resultado (SEG-10):** solo con la confirmación del nodo y del `GameResolved` de **esa** partida con la cuenta como
  aceptante (`parseResolvedGame`). Mientras tanto, solo los textos neutros de las etapas: ningún ganador anticipado ni
  animación. Ganaste: "¡Ganaste! Recibiste `<payout>` SUI (pozo `<pot>` SUI − comisión `<fee>` SUI)"; perdiste:
  "Perdiste: ganó quien creó la partida y recibió `<payout>` SUI (pozo `<pot>` SUI − comisión `<fee>` SUI)"; sin el
  evento: "Partida aceptada; no se pudo leer el resultado de la transacción: el detalle muestra el ganador". El mismo
  texto para una aceptación adoptada. El resultado sigue a la vista cuando la partida pasa a "Resuelta" y el botón
  desaparece.
- **"Resultado para ti"** (DL-12): en el detalle de una partida resuelta, para el creador y el aceptante, "ganaste" o
  "perdiste", leído del objeto (`playerResult`); nada para un tercero ni sin cuenta.
- **Cancelaciones del runtime** (DL-11): una aceptación cancelada por falta de aleatoriedad o por congestión no es éxito
  ni error del contrato; se muestra el texto de "intenta de nuevo" (ver "Mensajes de abort"), y el reintento es el
  mismo botón.

### Mis partidas (#13)

Página `#/my-games`, con el enlace "Mis partidas" en el encabezado. Sin cuenta dice "Conecta tu wallet para ver tus
partidas e invitaciones" y no consulta nada. Con cuenta muestra `<MyGamesView key={address} />`: al cambiar de cuenta la
vista se remonta (DL-9). Todo sale de `sui/myGames.ts` y `hooks/useMyGames.ts`; los componentes solo dibujan.

- **Dos fuentes (DL-1), con el `ListEvents` crudo de `eventScan.ts`:**
  - **(A) actividad propia:** la DNF `[sender = cuenta ∧ tipo = GameCreated] ∨ [sender = cuenta ∧ tipo = GameResolved]`
    (`myActivityFilter`, tipos del paquete original, `sender` normalizado). El nodo la resuelve por índice: medido en el
    fullnode público de testnet (`sui-node` 1.83.1, V-2) y en la localnet (`sui` 1.83.0, TASK-1 de #13, S-1);
  - **(B) invitaciones recibidas:** el escaneo de todos los `GameCreated` del paquete (como el lobby) con el filtro
    `opponent == cuenta` en el cliente: no hay filtro por campo del evento (V-1). Su costo crece con el volumen del
    paquete (ver "Límite sin indexador").
  - El `readMask` es el del lobby, **sin `sender`**: el remitente se verifica en el contenido del evento.
- **Estado del objeto e invariantes (DL-3):** los IDs salen de los eventos y el estado de `getObjects` en lote, con
  `parseGameObject`; cada fila guarda la versión del objeto (`objectVersion`). En (A), `GameCreated.creator` y
  `GameResolved.acceptor` tienen que ser la cuenta; si no, la fila es **ilegible**: nunca se muestra como propia
  (SEG-10). Un objeto que ya no existe se omite.
- **Ilegibles:** en (A), un evento o un objeto ilegible da una fila "Partida ilegible" en "Terminadas". En (B), un
  **evento** ilegible no da fila (no se sabe a quién invita): se cuenta y la página dice "N eventos ilegibles en lo
  revisado". Un **objeto** ilegible de una invitación a la cuenta sí da fila, en "Invitaciones recibidas".
- **Secciones (DL-4):** "Invitaciones recibidas" (pendientes, con "Aceptar" y "Rechazar"), "Tus partidas pendientes"
  (creadas por la cuenta, en `Pending`, con "Cancelar") y "Terminadas" (resueltas con la cuenta como creador o
  aceptante, con "Creaste"/"Aceptaste" y "Ganaste"/"Perdiste" leídos del objeto, más pozo y pago "según la fórmula del
  contrato"; las canceladas propias dicen "Cancelada: la apuesta volvió a quien la creó"). Una invitación terminada en
  la que la cuenta no fue el aceptante (rechazada o cancelada por el creador) no tiene sección. Orden: la más nueva
  primero, por el checkpoint del evento.
- **Deduplicación (`mergeMyGames`, H-2):** una invitación aceptada llega por las dos fuentes y es **una** fila. Gana la
  lectura legible; entre dos legibles, la de mayor `objectVersion`, con rol "Aceptaste" si alguna fuente lo trae y el
  evento más nuevo. `objectVersion` es una versión **Lamport** (sube a la del último commit del objeto, p. ej. 4 → 415 al
  aceptar, y la comparten objetos de la misma transacción, V-10): solo se compara entre lecturas del **mismo** objeto.
- **Fijado (DL-5, H-5, H-6):** cada partida queda en la sección donde se fijó hasta "Actualizar", hasta que la página se
  remonta (volver a ella, cambiar de cuenta) o hasta que cambia la cuenta (los pins guardan su cuenta). Así, tras una
  acción propia la fila **no salta** de sección: queda con su estado nuevo ("Resuelta", "Cancelada"), sin botones y con
  su `TransactionStatus` (digest, montos).
  - **H-5:** se fija solo con las **dos** fuentes quietas (`!isFetching`). Mientras alguna pide, las filas sin pin se
    muestran en su sección natural y las fijadas no se mueven. Al remontar, la caché puede traer datos que la
    invalidación de DL-7 marcó viejos y que TanStack relee recién ahora: el fijado espera a la relectura, así "volver a
    la página" reagrupa con datos frescos.
  - **H-6:** las partidas con una transacción **viva** de la cuenta (en curso, en curso al montar o empezada después de
    montar: el criterio de adopción de #12, `liveTxGameIds`) se fijan **en seguida** con los datos que haya. La
    transacción ya se ejecutó cuando la UI dice "Confirmando en la red…", y la relectura traería el estado nuevo: sin
    H-6, la fila pasaría a "Terminadas" y perdería su resultado. Así una fila con una transacción en curso no se mueve
    aunque se vuelva a la página o se cambie de cuenta, y el resultado adoptado aparece en ella. Esto cierra **RM-14**.
    Lo único que queda: la primera visita sin caché con una transacción ya en curso; esa fila nunca se vio con
    acciones, así que no se pierde nada a la vista.
- **Pie honesto por fuente (DL-16, H-1, `sectionFooter`):**
  - texto de vacío definitivo ("No tienes invitaciones pendientes", "No tienes partidas pendientes", "Todavía no hay
    partidas terminadas") **solo** sin más páginas, sin `stalled` y sin error de "cargar más"; si no, "Sin … en lo
    revisado";
  - botón visible con más páginas y sin `stalled`, **también** con un error de "cargar más" (sirve de reintento), y
    deshabilitado mientras carga ("Cargando más…"): "Cargar más actividad" al pie de "Tus partidas pendientes" **y** de
    "Terminadas" (comparten la fuente (A)); en "Invitaciones recibidas", "Buscar más atrás" sin filas o "Cargar más
    invitaciones" con filas;
  - con un error de "cargar más", `role="alert"` con el mensaje, también con `stalled`;
  - con la cota en el piso del nodo, el sufijo "en el historial disponible del nodo (desde <fecha>)" en el vacío, o la
    nota "Solo se muestra el historial disponible del nodo (desde <fecha>)" con filas.
- **Página vacía tras `ITEM_LIMIT` (V-9):** si lo revisado terminaba justo en el tope de un pedido, el nodo responde
  `ITEM_LIMIT` y el pedido siguiente llega **vacío** con `CHECKPOINT_BOUND`. Es un fin normal, no un error: "Cargar más"
  no trae filas y recién entonces aparece el texto definitivo. Forma de los frames medida en localnet (TASK-1 de #13):
  con `ITEM_LIMIT`, el `QueryEnd` llega en el frame del último evento; con `CHECKPOINT_BOUND`, en un frame extra; cada
  frame trae `watermark.cursor`, y el cursor final de un `CHECKPOINT_BOUND` es el de la cota.
- **Relectura sin desmontar (DL-17):** por fuente, la primera carga (`status`: cargando, reintentando, error) reemplaza
  las filas con `ReadState`; con datos, una relectura en reintento o fallida **no** las reemplaza: va como nota arriba de
  la sección ("Reintentando… (intento n de m)" o "No se pudo actualizar la lista: …; los datos pueden estar
  desactualizados" con "Reintentar"). "Reintentar" de una fuente cuya cota (la publicación) falló relee la publicación,
  no el escaneo.
- **Paginación (DL-8):** actividad, **50** eventos por pedido y **1** pedido por página; invitaciones, las constantes del
  lobby (**50** / **2** / **20** candidatas). Objetos en lote (≤ 50 por pedido del SDK). Cota común:
  `historyLowerBound`. Sin refresco automático ni al foco (DL-13): "Actualizar" vuelve a la primera página de las dos
  fuentes y reinicia los pins.
- **Invalidación (DL-7) y su costo:** cada transacción propia invalida `myGames` de la cuenta al final de su lista (tabla
  de "Transacciones"). Con la página montada, las dos fuentes se releen **antes** de `done`, en serie y página por
  página: con muchas páginas cargadas, "Actualizando datos…" y el candado global duran más (RM-12). Con reintentos, eso
  dura hasta que terminan los de la política común: hasta 3 intentos con corte de 10 s y esperas de 1 s y 2 s, **por
  cada pedido** de las páginas cargadas (H-4). `invalidateQueries` no lanza: `done` llega igual, y una relectura fallida
  queda como nota (DL-17). Al releer, la primera página empieza en el tope actual: si llegaron eventos nuevos, las
  mismas páginas cubren un tramo más reciente y una fila vieja puede quedar fuera hasta "cargar más" (la ventana se
  corre).
- **Acciones en las filas (DL-6, H-3):** una `useTxTarget` por fila (`GameActions variant='row'`), con el candado global
  por cuenta: durante una transacción, todos los botones de todas las filas se deshabilitan y la página muestra el
  aviso "Hay una transacción en curso desde esta cuenta; espera a que termine" **una** sola vez (`useAccountTxBusy`). Un
  "sin confirmar" bloquea solo su fila hasta "Ya la revisé". Con un `success` propio o adoptado en la fila, sus acciones
  desaparecen aunque el objeto leído siga viejo.
- **Ayudas (D-20261103-03, DL-15):** "Abrir partida por ID" (`parseObjectIdInput`: forma corta y mayúsculas valen; un
  ID inválido dice "ID de partida inválido" sin navegar ni pedir) y, solo en testnet, el enlace "Ver tu historial
  completo en el explorador" (`explorerAccountUrl`, Suiscan, en otra pestaña).

#### Límite sin indexador

- **Ventana del nodo:** en testnet, las tres secciones cubren solo el historial que conserva el fullnode público
  (piso `lowestAvailableCheckpoint`; D-20261103-03, como el lobby por D-20261102-04 (1)). La retención la fija el
  operador del nodo: ≈ **14,6 días** en #10; el 2026-11-19, 11 épocas al medir y 12 a las 21:54Z, es decir, poda por
  época, ≈ **10-12 días** (#17). Lo dicen con el sufijo o la nota "desde <fecha>"; en el smoke de #17 (O-5) "Mis
  partidas" mostró "(desde 8 nov 2026, 17:30)" (hora local; 22:30Z, el checkpoint `piso + 16000`).
- **El caso del creador:** una partida creada antes de la ventana del nodo (≈ 10-12 días en el fullnode público de
  testnet, 2026-11-19) y resuelta después **no** aparece en "Terminadas"
  del creador. El `GameResolved` tiene como remitente al aceptante, y el `GameCreated` del creador ya está podado. Se ve
  por su enlace, por "Abrir partida por ID" o por el explorador. El smoke de #17 no lo pudo ejercer (O-6: no había una
  partida `Pending` anterior a la cota).
- **Costo del escaneo de invitaciones:** (B) recorre **todos** los `GameCreated` del paquete; con muchas partidas ajenas,
  encontrar una invitación vieja puede pedir varios "Buscar más atrás". Está acotado (50 / 2 / 20 por página) y dice
  "en lo revisado" (RM-2).
- **Sin filtro por campo:** ni el `ListEvents` del fullnode ni GraphQL filtran por `opponent`: (B) no se puede
  abaratar sin un indexador propio.
- **Seguimiento post-MVP:** mostrar en testnet el historial completo, más allá de la ventana, queda en **#51**
  (D-20261103-03: GraphQL u otro índice, con su medición).

### Panel de la House (#14)

`#/admin` ("Administrar House") es para el titular del `HouseCap`: muestra la configuración de la House y permite
cambiar la comisión, cambiar los límites y retirar las comisiones con la máquina común. El enlace "Administrar House"
del encabezado aparece **solo** cuando se sabe que la cuenta tiene el cap.

- **Detección por tipo (D-1):** `fetchHouseCap` busca en el índice de dueños del nodo `listOwnedObjects({ owner, type:
  <originalPackageId>::house::HouseCap, limit: 2, include: { content: true } })`, sin `houseCapId` en la config. La
  **regla de certeza (H-1)** es la siguiente:
  - "esta cuenta no tiene el cap" (`null`) **solo** con 0 objetos y la última página con `hasNextPage: false`;
  - dos o más ⇒ `ReadDataError('invariant')`;
  - si el tope de 3 pedidos (`HOUSE_CAP_MAX_PAGES`) o un cursor `null` cortan la búsqueda sin esa respuesta ⇒
    `ReadDataError('incomplete')`, nunca `null`;
  - los errores de red se relanzan tal cual y siguen la política común (DL-5: 3 intentos, "Reintentando…").

  Medido en la localnet (TASK-1, S-1): el nodo 1.83 filtra por tipo exacto, y una cuenta sin cap recibe `[]` sin error.
- **`CapKnowledge` (H-2):** `useHouseCap` da `unknown` mientras no hubo una lectura exitosa (cargando, reintentando o con
  error) y `known` (con el cap o con `null`) desde la primera, aunque una relectura posterior falle. Sin
  `placeholderData`: otra cuenta es otra clave y arranca `unknown`. La página se monta con `key={address}`, como "Mis
  partidas". Estados de la página:

  | Estado | Qué se ve |
  |---|---|
  | sin cuenta | "Conecta la wallet que tiene el HouseCap para administrar la House" (ninguna consulta) |
  | `unknown` | solo `ReadState` ("Cargando…", "Reintentando… (intento n de m)" o el error con "Reintentar"); nunca "Sin permisos" |
  | `known` + `null` | `.house-no-permission`: "Sin permisos: esta cuenta no tiene el HouseCap de esta House." y "Volver a comprobar" (deshabilitado mientras relee), sin datos de la House (P-1); el `ReadState` encima si relee o falla |
  | `known` + cap | el panel, con el `ReadState` encima si una relectura falla: el panel **no** se desmonta (sus resultados siguen a la vista) |

- **"Volver a comprobar":** el índice de dueños va detrás del store de objetos. En la localnet (TASK-1, S-2, 10
  transferencias), `getObject` vio al dueño nuevo antes que el índice; el atraso del índice fue de 0 a 452 ms y,
  respecto del fin de la CLI, ≤ 83 ms. En el smoke hicieron falta **0** "Volver a comprobar" tras recibir el cap. En
  testnet no está medido: si el panel dice "Sin permisos" justo después de recibir el cap, el botón vuelve a buscar.
- **Costo:** el encabezado y el panel observan la misma consulta del cap. Cada cuenta conectada cuesta 1
  `ListOwnedObjects`, más una relectura al montar la página o el panel, "Actualizar", "Volver a comprobar" y las
  invalidaciones de las acciones.
- **Configuración (`.house-config`):** "Comisión: <bps> bps (<%>)", mínimo y máximo de apuesta, "Comisiones acumuladas",
  "Versión de la House" (el campo `version` del objeto; la app no replica `house::VERSION`) y "Actualizar", que relee
  la House y el cap. Para la House rige lo mismo que H-2: `ReadState` solo sin dato, y con dato el aviso va encima.
- **Acciones** (`[data-house-action]`), cada una con validación espejo (cortesía: el contrato es la verdad), el resumen
  "De X a Y" junto al botón (P-3: sin diálogo de confirmación) y su `TransactionStatus`:
  - **Comisión** (`fee`): bps enteros 0..1000 con el % en vivo (" = 2.5 %"). El aviso fijo recuerda que **cada partida
    copia la comisión al crearse** (D-20261030-06 §3): las ya creadas conservan la suya. Por eso cambiarla no es del todo
    reversible.
  - **Límites** (`limits`): mínimo y máximo en SUI, con errores por campo y del par (`0 < min <= max`). El aviso fijo
    recuerda que solo se aplican al **crear** partidas: las pendientes no cambian.
  - **Retiro** (`withdraw`): siempre **total** y siempre a la **cuenta que firma**, por construcción (N-2,
    D-20261104-02 (5)): `build(sender)` arma `withdraw_fees` + `TransferObjects([Result 0], sender)`, sin campo de destino
    ni monto parcial. Con 0 acumulado, el botón está deshabilitado y dice "No hay comisiones para retirar.". El monto que
    se muestra al terminar es el del `FeesWithdrawn`, no lo leído antes.
  - Los textos de éxito salen **solo** del evento de la transacción que confirmó el nodo (H-6, SEG-10), también en el
    resultado adoptado de otra vista. Sin evento legible, se muestra un éxito honesto que remite a la configuración o a
    la transacción.
- **Campos con borrador (TASK-5b, SM-1 del smoke):** cada campo de comisión y de límites guarda solo lo que el admin
  escribe y muestra `borrador ?? valor vigente`:
  - un campo **sin editar** sigue a la House en cada render, así el panel nunca ofrece, con el botón habilitado, revertir
    un cambio que la House ya tiene (pasaba al remontar el panel con la House en caché);
  - los errores solo aparecen con un borrador;
  - al **lanzar** la acción, los borradores se vacían: los campos muestran la House vigente (la de antes mientras corre y
    la nueva cuando la invalidación la relee);
  - **si la transacción falla**, el error queda en el bloque y el admin tiene que volver a escribir el valor;
  - un campo editado conserva su texto aunque la House cambie, y el resumen compara contra la vigente.
- **`precheck` común (H-3):** antes de la preflight, `checkHouseCapOwnership` lee el cap **por ID** con `getObject` (el
  store de objetos, no el índice de dueños):
  - si ya no es de la cuenta que firma, o el nodo dice que no existe (`notFound`/`deleted`), la acción corta **sin abrir
    la wallet** con "Esta cuenta ya no tiene el HouseCap: no puede administrar la House." e invalida el `houseCap` de esa
    cuenta;
  - otro error de lectura se muestra como texto de red o como "No se pudo preparar la transacción: …".
- **Límite (T4-15, V-11):** si el cap cambia de manos en los milisegundos entre el `precheck` y la preflight, la preflight
  de una cuenta sin el cap falla con un `SimulationError` **sin** `executionError` (`INVALID_ARGUMENT`).
  - El panel muestra "No se pudo preparar la transacción: …" con el **texto del nodo**, que incluye las direcciones del
    dueño y del firmante ("Object … is owned by account address …, but given owner/signer address is …").
  - No abre la wallet y no invalida nada. El siguiente intento lo corta el `precheck`.
- **Solo por CLI (D-7, N-1):** `migrate` y `transfer_house_cap` no están en la app. Transferir el cap es irreversible y
  tiene su checklist en `contracts/README.md`, "Qué pasa si se pierde el cap".
- **Candado y avisos:** la misma máquina y la misma `useTxTarget` que en el resto de la app. Mientras corre una acción,
  los tres botones están deshabilitados y el aviso "en curso" aparece solo para una transacción ajena (NIT-3 de #12,
  cerrado). "Sin confirmar" muestra una sola alerta con "Ya la revisé".
- **Medido en el smoke (localnet, burner, `sui` 1.83):**
  - del clic al resultado: **0,86-1,08 s**;
  - de "Confirmando en la red…" al resultado: **0,34-0,62 s**;
  - cada acción hace 2 `SimulateTransaction` + 1 `ExecuteTransaction`.

### Fixtures de lectura

`contracts/fixtures/game-reads.localnet.json` (5 variantes de `Game`, sus eventos y una página cruda de `ListEvents`,
capturadas en una localnet desechable) la usan los tests de `sui/`. Cómo recapturarla:
`contracts/README.md`, "Lectura desde la app" (`node app/scripts/capture-read-fixtures.mjs` dentro de la localnet
aislada; solo acepta loopback `http://127.0.0.1:<puerto>`, 1024-65535, por defecto 9000).

`contracts/fixtures/game-tx.localnet.json` (#11 y #12: House, 11 `SimulationError` reales, 9 transacciones ejecutadas
con dos `MoveAbort` reales, entre ellas aceptaciones con cada ganador y sobre una invitación, y el texto Rust del abort)
la usan los tests de `sui/`, `hooks/` y `components/`; se recaptura con
`node app/scripts/capture-tx-fixtures.mjs`, con la misma guarda (`app/scripts/localnet-guard.mjs`).

`contracts/fixtures/house-admin.localnet.json` (#14) la usan los tests de `sui/`, `hooks/` y `components/` del panel. Trae:
- el listado real del `HouseCap` por tipo: `ADMIN`, una cuenta sin cap y `limit: 1`;
- el `getObject` del cap;
- 4 `SimulationError` de `house`/0, 1, 1, 2 y la preflight sin el cap (`SimulationError` sin `executionError`, V-11);
- las tres transacciones de admin ejecutadas;
- la House después del retiro.

Se recaptura con `node app/scripts/capture-house-fixtures.mjs` (misma guarda), después de las transacciones por CLI que
lista `contracts/README.md`, "Lectura desde la app". No se toca `game-tx.localnet.json`: el retiro la dejaría con la
House en 0.

## Vistas con reloj y estándar de UX (#73, TASK-8b)

Lo que ve el jugador de una partida de la **fuente nueva** (`Duel<G>`), dentro del sistema visual de hoy (el rediseño global es
#72): estructura, textos, estados, accesibilidad y comportamiento; sin colores, tipografías ni layouts nuevos. Con un
`testnet.json` anterior al upgrade del 2026-12-31 (`packageVersion` 1, solo la fuente anterior) las pantallas son las de siempre: el rótulo de fuente, el
control de tiempo del lobby y el filtro por juego aparecen solo con la fuente nueva en el registro (`useGameCatalog().multiSource`).

- **Hora de la cadena.** El plazo (`deadline_ms`) es del reloj de la cadena, no del navegador: el reloj de pantalla toma como
  referencia la hora del último checkpoint que informó el estado del nodo y la hora local solo lo hace avanzar entre muestras
  (`hooks/screenClock.ts`). Sin muestra, "calculando el tiempo restante…" y las acciones de tiempo dicen "Leyendo la hora de la
  red…". La **elegibilidad** la decide igual la cadena (la preflight muestra `ENotExpired`/`ENotStalled` con su mensaje).
  **Dirección conservadora del error:** la muestra guarda el mayor desfase `cadena − local` observado y cada muestra es la hora
  de un checkpoint (≤ la hora real), así que la hora estimada **nunca supera la real**: un desfase pequeño puede mostrar "quedan
  2 s" con el plazo ya vencido (el botón tarda unos segundos en habilitarse), pero nunca habilita un reclamo antes de tiempo, y la
  preflight y el contrato lo rechazarían igual.
- **Estándar de UX** (cada criterio tiene su test con el identificador en el nombre; el smoke con navegador mide lo demás):
  UX-1 estado → turno → tiempo → qué sigue, siempre una línea de "qué sigue" (`GameStatus`, `nextStepText`); UX-2 plazo legible
  (`formatDeadline`, con `<time dateTime>`); UX-3 un solo intervalo de 1 s inyectable, monótono, que se detiene al vencer y al
  desmontar, y solo renderiza el texto del contador; UX-4 `role="timer"` sin `aria-live` y los cambios de estado anunciados **una
  vez** en `role="status"`; UX-5 el estado y la urgencia siempre con texto; UX-6 un solo módulo de textos, sin jerga del contrato;
  UX-7 carga, vacío (también el de un juego filtrado), error, "sin confirmar" y en curso; UX-8 antes de mover fondos, qué pasará y
  cuánto (texto visible y `aria-describedby`; sin modal propio: confirma la wallet); UX-9 un botón deshabilitado dice por qué, en
  texto visible; UX-10 roles y nombres únicos en listas, encabezados sin saltos, `outline` sin tocar y orden de tabulación = orden
  de lectura (sin `tabindex` positivo); UX-11 objetivos de ≥ 44 × 44 px con ≥ 8 px de separación; UX-12 sin scroll horizontal desde
  320 px; UX-13 sin animaciones nuevas; UX-14 filtro con nombre accesible, "Todos", cantidad y rótulos como texto; UX-15 el
  formulario de crear (`fieldset`/`legend`, valor por defecto declarado, nota de costo antes del botón).
- **Estilos** (`index.css`, solo clases nuevas de prefijo `clock-`/`duel-`): `clock-counter` (números tabulares), `duel-action` y
  `duel-select` (objetivo de 44 px), `duel-radio` (la etiqueta de cada radio mide 44 px), `duel-action-block` y `duel-filter`
  (separación), `duel-status`/`duel-actions`/`clock-line`/`duel-count`/`duel-controls` (`overflow-wrap: anywhere`) y `duel-sr-only`
  (la región de anuncios, solo para lectores de pantalla). Nada sobre `:root`, `body`, `main`, `.field-error` ni elementos.
- **Qué cubre cada cosa.** El coinflip no usa reloj, así que la vista activa y las terminales con reloj no se juegan con la
  producción: las cubren los tests de Vitest (reloj falso inyectable) y los objetos reales de `duel-clock` (fixture de ensayo:
  solo el mecanismo del reloj; ningún test toma de ella una constante de producción).

## Indicador de red

El encabezado muestra siempre la red del build y el estado del nodo: "conectando…", "reconectando… (intento n de m)",
"nodo OK", "red equivocada (esperada X, nodo Y)" (chain id del nodo distinto del de `<red>.json`) o "sin conexión" con
el motivo.

- Consulta `getServiceInfo` cada 20 s (`NODE_STATUS_REFETCH_MS`) con el corte común de 10 s (`READ_TIMEOUT_MS`): un
  nodo colgado cuenta como error, no deja el último "nodo OK".
- Usa la política común de lecturas: mientras reintenta muestra **"reconectando… (intento n de m)"**, nunca "nodo OK".
- **Latencia de "sin conexión":** ≤ ~25 s con el nodo caído (20 s de intervalo + 1 s + 2 s de espera entre los 3
  intentos) y ≤ ~55 s con el nodo colgado (20 s + 3 intentos de 10 s + 3 s de espera).

## Wallet

`ConnectButton` del kit con el texto **"Conectar wallet"** y la dirección abreviada de la cuenta conectada. El kit solo
deja cambiar el texto del botón: su modal ("Connect a wallet", "No wallets installed"…) y su menú de cuenta quedan en
inglés (DL-11, D-20261102-04 (2)). La **burner wallet** se habilita solo en
localnet + `npm run dev`; su código igual está en el bundle de testnet (el kit lo importa siempre), pero nunca se
habilita ni se ofrece.

- **La burner nace sin fondos** y es una clave nueva **por carga de página** (no se guarda): al recargar cambia de
  dirección y la anterior queda inaccesible. Después de fondearla, navegar por hash (`#/…`) sin recargar.
- **Fondearla en la localnet aislada** (`agents.md` §3): conectar la burner, tomar su dirección (el `title` de la
  dirección abreviada del encabezado) y, desde una cuenta de la génesis con el prefijo `PRE` (`env.sh` + `ids.env` +
  `smoke_guard`, regla B4): `PRE act_as "$A" && suic ptb --split-coins gas "[2000000000]" --assign c
  --transfer-objects "[c]" @<burner>` (2 SUI). El saldo del formulario se actualiza al volver a la portada.
- La burner firma sin ventana de aprobación (simula y ejecuta con su cliente); una wallet de navegador muestra la suya.

## Dependencias y avisos de seguridad (SEG-8, D-20261102-02 (3))

- Versiones **exactas** en `app/package.json`, `package-lock.json` commiteado y `.npmrc` en la raíz:
  `save-exact`, `engine-strict`, `min-release-age=7` (ninguna versión con menos de 7 días) e `ignore-scripts`.
- Los `@mysten/*` acoplados van **por tren** (hoy `@mysten/sui` 2.37.0, `@mysten/dapp-kit-core` 1.6.39,
  `@mysten/dapp-kit-react` 2.1.41, con una sola versión de cada uno en el árbol); se suben juntos.
- **Al subir el tren `@mysten/*`:** revisar `TransactionErrorReason` y `ObjectErrorReason` de `@mysten/sui/client`.
  `fetchPublishCheckpoint` trata todo `TransactionError` como "podada" porque en 2.37 su único motivo es `notFound`, y
  `fetchGameDetail` mapea `ObjectError` `notFound`/`deleted` a "no existe"; un motivo nuevo cambia esa lectura. Revisar
  también los `$kind` de `ExecutionError` (`errors.ts` los usa para distinguir "la red no ejecutó" de un error de la
  wallet) y los formatos de `formatMoveAbortMessage` y del texto Rust del nodo (las dos regex de `findMoveAbort`; la
  fixture `game-tx.localnet.json` y sus tests lo detectan).
- **`build()` sin `signal` (SDK 2.37):** la preflight corta la **espera** a los 20 s, no la simulación, que puede seguir
  en segundo plano (solo lectura; su resultado se descarta). Si una versión futura del SDK acepta `signal` en
  `build()`, pasárselo.
- Un paquete nuevo necesita justificación (necesidad, mantenimiento, licencia) y pasa por plan.
- Licencias del árbol (#9, TASK-1): en producción, todo MIT/Apache-2.0/BSD/ISC salvo `@protobuf-ts/runtime`
  (Apache-2.0 AND BSD-3-Clause); en desarrollo además BlueOak-1.0.0, MIT-0, CC-BY-4.0, CC0-1.0 y MPL-2.0
  (`lightningcss`, herramienta de build, no entra al bundle).

**Procedimiento ante un aviso:**

- El job `app` falla solo con *high*/*critical* de **producción** (`npm audit --omit=dev --audit-level=high`), además
  de firmas inválidas (`npm audit signatures`). Ojo: en el árbol de producción del lock quedan también `typescript`,
  `gql.tada`, `@0no-co/graphqlsp`, `@0no-co/graphql.web`, `graphql`, `chalk` y `commander` (los arrastra el peer de
  `gql.tada`, dependencia de `@mysten/sui`): un *high* en cualquiera de ellos pone `app` en rojo aunque no lleguen al
  navegador.
- Salida: PR de actualización. Si el arreglo tiene menos de 7 días, `min-release-age-exclude` **temporal** solo para
  ese paquete, con un issue que lo retire (LIM-10). Un `EBADENGINE` transitivo es STOP: nunca `--force`,
  `--legacy-peer-deps` ni quitar `ignore-scripts`.
- Aceptados: los 11 *moderate* solo de desarrollo (`minimatch` < 11.0.1 vía eslint), hasta **#35**. El `npm audit`
  completo no es paso bloqueante de la CI.

## Pendientes conocidos

- El build de testnet pesa ≈ 917 kB (≈ 277 kB gzip; desde #11 entra el SDK de transacciones, desde #13 "Mis
  partidas" y desde #14 el panel de la House) y Vite avisa de un chunk mayor de 500 kB: el code-splitting queda para #58
  (issue aparte, P-3 de #15).
- Panel de la House en testnet con la wallet del owner: **verificado** en el smoke de #17 (H1-H7 y 4a-4b, comisión,
  límites y retiro a la cuenta que firma). Quedan dos hallazgos no bloqueantes:
  - [#70](https://github.com/sdelvalle57/sui_battleship/issues/70) (`type:bug` P2, O-12): "Retirar" quedó
    deshabilitado sin aviso después de un pedido a la wallet que no terminó, y solo se destrabó al recargar;
  - [#71](https://github.com/sdelvalle57/sui_battleship/issues/71) (O-13): los campos de comisión y límites vuelven a
    los valores on-chain mientras la wallet pide la firma.
- `done` espera la relectura del lobby y de "Mis partidas" si están montados (DL-6, DL-7): con una red lenta o con
  muchas páginas cargadas, "Actualizando datos…" puede durar varios segundos (RM-12, H-4). Medido en los smokes de
  #11, #12 y #13 (localnet). En testnet, la latencia **no se midió** en #17 (O-3): queda para el rediseño de UI/UX,
  [#72](https://github.com/sdelvalle57/sui_battleship/issues/72).
- La vista previa de la wallet al aceptar (O-2) tampoco se midió en #17: queda en
  [#72](https://github.com/sdelvalle57/sui_battleship/issues/72).
- El cambio de cuenta a mitad de una transacción (DL-11 de #13) no se pudo ejercer en #17 con Slush (O-1, O-9: una sola
  cuenta conectada, sin cambio con la ventana abierta); la guía para cambiar de cuenta va a
  [#72](https://github.com/sdelvalle57/sui_battleship/issues/72). El historial podado de "Mis partidas" se verificó en
  #17 (O-5: sufijo "desde <fecha>" y enlace al explorador); el caso del creador no aplicó (O-6).
- Con una wallet de extensión real (Slush, #17), el rechazo de la firma dio "La wallet no completó la operación: User
  rejected the request." sin digest (R-1 de #11, paso 3b).
- `runtimeCancellation` lee el error estructurado; con digest, la app lo toma de la confirmación del nodo. Solo una
  wallet que rechazara **sin** digest ante una cancelación caería en "La wallet no completó…". No se observó: en el
  smoke de #17 ninguna de las 11 transacciones tuvo una cancelación del runtime (O-4). R-3: la `description` real de la
  falta de aleatoriedad tampoco se observó en localnet.
