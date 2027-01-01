# Reportes y revisiones — #73, re-medición en la PV 147 (Sui CLI 1.86.1)

> Registro del ciclo de la re-medición de #73 (`documents/HANDOFF_MULTIGAME_147.md`, v1.2). Contiene, **en orden y sin editar**, el reporte del DEV por partes (archivos `.txt` del scratchpad que el orquestador transcribe, porque el DEV no escribe `.md`), una parte por punto de control, cada una con la nota del orquestador que la revisó. Las revisiones del MAYOR del handoff (`REVISION_HANDOFF_MULTIGAME_147_v1.md` y `_v1.1.md`) viven en `documents/` como archivos propios y no se duplican acá; la revisión de integración del MAYOR sobre el PR se publica con la API de GitHub y no va a este archivo.
>
> **Transcripción literal.** El orquestador no edita los textos de los agentes. Las rutas, el usuario del sistema y el login de GitHub ya venían sustituidos por el DEV (`<repo>`, `<HOME real>`, `<scratchpad>`, `<usuario>`, `<login GitHub>`). Los anexos `raw-147-*` (crudos, con rutas reales) no se anexan nunca.

---

## Parte 1 — TASK-1 (punto de control 1): nota del orquestador

**Verificaciones del orquestador (solo lectura, 2026-12-28).**

1. *Auditoría mecánica de la transcripción del DEV* (`audit_dev.sh`, deduplicada por id): 63 comandos Bash distintos y 16 Write/Edit, todos sobre el `.txt` del reporte en el scratchpad. Heredoc 0, `echo` 0, `tee` 0, `sed -i` 0, `node -e`/`python3 -c` 0, `awk` con redirección 0, `sui` sin `printf 'n\n' |` delante 0, `sui client`/`keytool`/faucet/`new-address`/regenesis/publish/upgrade/start 0, `pkill` 0, `suiup` 0, `docker` 0, `rm` 0, `gh api -f`/`-X` 0, Railway/Chrome/`sudo`/segundo plano 0. Lo que el auditor marca y es excepción permitida: `printf` solo como `printf 'n\n' |` (4 comandos), `cat <anexo> >> <reporte>` (4), `git stash list` (2, solo lectura), `ss -ltn | grep` del 9000 ajeno (3) y un `curl` GET a una URL pública. Los 16 Write/Edit son todos al `.txt` del scratchpad.
2. *Cierre*: árbol sin entradas, sin stash, HEAD `093353b`, ningún proceso `sui`, puerto 19000 libre, el 9000 ajeno intacto, `~/.sui/sui_config/` con solo `client.yaml` (244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`).
3. *§R-6 sobre la parte* (greps del encargo): 34 valores hex distintos de 40 a 64, todos públicos: 24 ya están en archivos commiteados de `HEAD` (IDs de objeto y paquete de la génesis desechable de G-1, sha256 de binarios, tgz, bytecode y `house.move`, SHAs de commit y revisiones del framework) y los otros 10 son el SHA de `HEAD` (`093353b`), los sha256 de los tres scripts auxiliares del orquestador (`capture.sh`, `forma.sh`, `audit_dev.sh`) y los de seis archivos del propio DEV (las copias `duel-reads.antes.json`, `duel-tx.antes.json`, `duel-clock.antes.json`, `Published.toml.antes` y `testnet.json.antes`, y el bundle `index-Bqk2BeEe.js`); 5 valores distintos de `0x` + 8 o más hex, todos IDs de objeto o paquete que ya están en el repo; el grep de rutas y claves acierta una sola vez, en la cita del propio patrón; el grep de abreviaturas con puntos suspensivos (4 hex, puntos, 4 hex) da 0. Control C-7 con los tres conjuntos de direcciones de cuenta de `HEAD` (3, 7 y 10 entradas; no se imprimen): 0 aciertos. Nombre del usuario, login de GitHub y nombre de sesión: 0. Palabras de cierre: 0.
4. *Lectura*: leí el `.txt` entero (1 958 líneas) antes de guardarlo.

**Decisiones del orquestador sobre las preguntas del DEV (no hay STOP levantado).**

- **H-A.** `contracts/scripts/deployment.test.mjs:568` (`assert.equal(deployment.publishTxDigest, 'BJy11…')`) y su copia en el mismo archivo son el `publishTxDigest` del v1 de G-1 y **cambian en la TASK-2**: el mapa de §2 que dice "`:568` no cambia" es una omisión del handoff, no una decisión de diseño. Se edita como un literal más, con `jq -r .publishTxDigest` de la fixture nueva `localnet-upgrade-base.deployment.json` (M-3); no se cambia ningún matcher ni ninguna aserción. No es S-9.
- **H-B.** El localizador de P-1 en 4.1 (e) es **`/usr/bin/grep -n 'debe ser la PV del framework' contracts/README.md`** (un acierto, `:1236`; la regla ocupa `:1236-1239`). `grep 'Si es mayor'` acierta solo en `:1468` (U2.1), cuya semántica 4.1 (b) manda dejar intacta. El orquestador lo repite en el mensaje de la TASK-4, junto con el texto aprobado (D-20261228-01).
- **H-C.** `documents/STATUS.md:203` (fila "Siguiente") queda del orquestador por M-12; se corrige en un commit de docs posterior y en el housekeeping.
- **H-D.** Precisión aceptada: de los `cb1e492c` solo cambia el primer argumento del `.replace` de `publish.test.mjs:1564` (`29e4faac` → el `chainId` nuevo); `cb1e492c` es el "otro chain id" arbitrario de los tests y queda.
- **`npm audit` completo = 13** (10 *moderate*, 1 *high* —`parse5`, GHSA-wp8c-jm64-5g84, transitivo de desarrollo— y 2 *critical*) contra los 12 del §0: informativo, no es S-2 (`npm audit --omit=dev --audit-level=high` da 0, exit 0). Se declara en el snippet de STATUS de la TASK-4 como valor medido.
- **Q-10:** recaptura real de las cinco fixtures de G-1 en la TASK-2.
- **Para borrar (autorización del dueño pendiente):** `bc147-1861` y `bc147-1860` del scratchpad, una vez guardada esta parte.

---

## Parte 1 — reporte del DEV (transcrito sin editar)

## Task completado: HANDOFF_MULTIGAME_147 — TASK-1 (punto de control 1, parte 1 de 4). TASK-2, TASK-3 (con 3b o 3b-min) y TASK-4: pendiente

> Fecha de la corrida: 2026-12-28. Alcance de esta sesión: solo la TASK-1 (pasos 1.0 a 1.7, no edita ningún archivo del repo). Al cerrar el punto de control 1 el DEV se detiene; la TASK-2 no se abrió. Las salidas de cada comando están en los anexos que siguen a este texto (cada una lleva su línea `$ <comando>` y `exit=<código>`); rutas y usuario sustituidos por `<repo>`, `<HOME real>`, `<scratchpad>`, `<usuario>` y `<login GitHub>`.

### Lo que el orquestador tiene que leer primero

1. **Línea base: coincide con el §0 en todo lo medido**, con una sola cifra distinta y informativa: `npm audit` completo da **13** (10 moderate + **1 high** + 2 critical) y no 12; el *high* es `parse5` (aviso GHSA-wp8c-jm64-5g84, transitivo de desarrollo; el handoff y S-2 lo declaran informativo) y **`npm audit --omit=dev --audit-level=high` da 0 vulnerabilidades, exit 0** (no es S-2). No se corrió `npm audit fix`.
2. **Bytecode de los 4 módulos idéntico** entre la 1.86.1, la 1.86.0 y `REPORTES_MULTIGAME_146.md:1465-1468` (y `Move.lock`/`Published.toml` de las dos copias = las de 1.0): **S-3(c) no se levanta**.
3. **Los 7 rojos de `node --test` reproducidos** (173 tests, 166 pasan, 7 fallan) con los siete nombres del §0 y una única causa: `checkCliVersion` (`publish.mjs:433`) compara la CLI falsa de `REAL_SUI_VERSION_OUTPUT` (`publish.test.mjs:1050`, `sui 1.86.0-dea419e6261a`) con `ci.yml` (`sui 1.86.1-a303423c9359`).
4. **PV de testnet = 147** (época 1327, `referenceGasPrice` 1000), `MAX_PROTOCOL_VERSION` del tag `testnet-v1.86.1` = 147, el `manifest.json` no trae entrada 147 (máximo 146): S-1 no se levanta.
5. **Hallazgos de la búsqueda mecánica (1.6/1.7) que el orquestador debe decidir antes de autorizar la TASK-2** (no levanto STOP porque ninguno es una decisión de diseño ni una cifra del §0; los declaro porque el handoff dice que una afirmación vigente fuera del mapa es S-9):
   - **H-A. `contracts/scripts/deployment.test.mjs:568` cambia, y el mapa de §2 dice que no.** Esa línea es `assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF')`: es el `publishTxDigest` del v1 de G-1 que hoy está en `localnet-upgrade-base.deployment.json` y en `localnet.upgraded.deployment.json`; la recaptura de G-1 publica un v1 nuevo y el digest cambia, así que sin editarla el test falla. Se editaría en la TASK-2 con `jq -r .publishTxDigest` de la fixture nueva (M-3), como un literal más. Si el orquestador lo lee como S-9, que lo decida.
   - **H-B. El localizador de P-1 de 4.1 (e) apunta al lugar equivocado.** `/usr/bin/grep -n 'Si es mayor' contracts/README.md` da **un solo acierto, `:1468` (U2.1)**, cuya semántica 4.1 (b) manda dejar intacta; la regla P-1 está en `:1236-1239` y la frase se parte entre `:1236` ("Si es") y `:1237` ("mayor:"), de modo que ese grep **no** la encuentra. Se ubica con `/usr/bin/grep -n 'debe ser la PV del framework' contracts/README.md` (un acierto, `:1236`). Conviene corregir el handoff antes de la TASK-4 (un Edit por texto sobre `:1468` rompería U2.1).
   - **H-C. `documents/STATUS.md:203` (fila "Siguiente") afirma "la branch de #73 sigue en la 1.86.0" y cita `contracts/README.md:754-757`**, ambas desactualizadas (la rama integró `master` en `3720b44`; P-1 está en `:1236-1239`). M-12 prohíbe al DEV tocar "Siguiente": se deja para el orquestador.
   - **H-D. `cb1e492c` no es un literal de G-1**: no aparece en ninguna fixture; es el "otro chain id" arbitrario de los tests. De las líneas del mapa (`:1379-1381, :1564-1565, :1571`) **solo `publish.test.mjs:1564` cambia** (el primer argumento del `.replace('chain-id = "29e4faac"', …)`); el resto de los `cb1e492c` (`:1379, :1381, :1565, :1571, :1915`) queda.
6. **Nada en segundo plano, nada borrado por el DEV, `~/.sui` idéntico, 9000 ajeno intacto, 19000 libre**; no se abrió ninguna localnet ni se ejecutó ningún binario salvo `sui --version` (1.86.1) y los `sui move build/test` de 1.2 y 1.2b.
7. **Decisión que espera el DEV:** confirmar H-A, H-B y H-C (y que la TASK-2 puede arrancar con Q-10 = recaptura real, como dice el encargo). Sin STOPs.

### Branch (con SHA corto del HEAD) y árbol de partida

- Worktree `<repo>`, rama `feature/issue-73-multigame`, **HEAD `093353b`** (`093353beb46757b3fd055a1b66d051708d20a5a8`) = `3720b44` + un commit **solo de docs** (`git diff --stat 3720b44 093353b`: `HANDOFF_MULTIGAME_147.md`, `REVISION_HANDOFF_MULTIGAME_147_v1.md` y `_v1.1.md`; 3 archivos, 720 inserciones). C-2 cumplido.
- `git status -sb` limpio y `git status --porcelain --untracked-files=all` vacío al arrancar y al terminar; `git stash list` vacío.
- `git fetch origin` (lo manda 1.0) trajo solo dos ramas remotas nuevas (`origin/chore/housekeeping-94`, `origin/feature/issue-94-toolchain-1861`); `origin/master` = `11dc6bf40caa62133b4d2eba8e52c61e35de4c83`, sin cambio. `git diff origin/master...HEAD --stat`: 153 archivos, +45 386 / −530 (anexo 1.0c, completo).
- Scripts auxiliares verificados con `sha256sum` contra el mensaje de arranque: `capture.sh` `a60728ef3ca450ef67fdbab7b3c9723c0bae65a22f16192efe43467bbb23e396`, `forma.sh` `1f367e0b8341964ecea9163e37985e6d000ff0c410dce5952738d9c4612a7e7d`, `audit_dev.sh` `dff8ab1afa2d028547da1e06ca14ff5c8fcf302dc8a804919cc18e9e1f83697c` (los tres coinciden; anexo 1.0a). S-10 no se levanta.
- Copias de 1.0 en `<scratchpad>`: `Move.lock.antes`, `Published.toml.antes`, `testnet.json.antes`, `duel-reads.antes.json`, `duel-tx.antes.json`, `duel-clock.antes.json` (cada una `cmp` contra el original: iguales; anexo 1.0f).

### Baseline medido con la 1.86.1 y comparación con el §0

| Dato (§0) | Esperado | Medido | ¿Coincide? | Anexo |
|---|---|---|---|---|
| HEAD / árbol | `3720b44` o solo docs encima; limpio | `093353b`; limpio | sí | 1.0b |
| Fuentes de contrato vs `master` | solo `coinflip.move` (+98) y `duel.move` (+830) | exactamente eso (928 inserciones) | sí | 1.9a |
| Fuera de `documents` desde `C′` (`6f89dc3`..`3720b44`) | 5 archivos | `ci.yml`, `README.md`, `agents.md`, `contracts/README.md`, `publish.test.mjs` | sí | 1.9a |
| Binarios (sha256) | 1.83.0 `29e1beb9…`, 1.84.0 `ac657ec1…`, 1.86.0 `9bec3840…`, 1.86.1 `2eff15ea…`; `~/.local/bin/sui` = 1.86.1 | completos iguales (los cuatro y `.local/bin/sui`) | sí | 1.1a |
| tgz (sha256) | 1.83.0 `e5116805…`, 1.86.0 `2d9fb460…`, 1.86.1 `9a632333…` | iguales; el de 1.86.1 = `ci.yml:24` y el `digest` del asset del release | sí | 1.1b, 1.3b |
| `sui --version` (1.86.1, hash comprobado en el mismo comando) | `sui 1.86.1-a303423c9359` | `sui 1.86.1-a303423c9359` | sí | 1.1c |
| `ci.yml:18-25` | `SUI_VERSION` 1.86.1, `SUI_COMMIT` a303423c9359, tgz y binario | iguales a los hashes de arriba | sí | 1.1c |
| `~/.sui/sui_config/client.yaml` | 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`; solo ese archivo | idéntico al inicio, tras la primera ejecución de `sui` y al final | sí | 1.0d, 1.1d, 1.8a |
| `du -sk <HOME real>/.move` | 229136 | 229136 antes y después de los builds de 1.2 y 1.2b (sin descargas) | sí | 1.0d, 1.2f, 1.2g, 1.8a |
| Puertos | 9000 escuchando (ajeno), 19000 y 8090 libres | 9000 ajeno escuchando (IPv4 e IPv6), 19000 → 0, 8090 → 0, antes y después | sí | 1.0d, 1.8a |
| `testnet.json` | `suiCliVersion` `1.83.0-16d2dc1e05ed`, `frameworkRev` `05ad86a3…`, `sourceCommit` `26f26762…`, `packageVersion` 1, v1 de 2 módulos (`game.move`, `house.move` en `26f2676`) | iguales | sí | 1.9a |
| Tests de Move por archivo | 40 + 186 + 57 + 26 = 309 | 40, 186, 57, 26; `sui move test` = **309 passed, 0 failed** | sí | 1.9a, 1.2b |
| `build` / `--lint` con `--warnings-are-errors` | 0 avisos, 0 lints | exit 0 en los dos, sin ningún aviso | sí | 1.2a |
| `Move.lock`, `Published.toml`, `testnet.json` | sin delta | `cmp` y `git diff --exit-code` sin diferencias tras todos los gates | sí | 1.2c |
| `node --test scripts/*.test.mjs` | 173 / 166 / 7 | 173 / 166 / 7 | sí | 1.2d |
| `node scripts/publish.mjs check` | `1 despliegue(s)…` | `1 despliegue(s) válidos y coherentes con Published.toml` | sí | 1.2e |
| `app`: archivos y tests | 97 / 2138 (referencia de STATUS) | **97 archivos, 2138 tests, 0 fallos**; 97 archivos `*.test.ts(x)` en `app/src` | sí | 1.4e, 1.9a |
| `app`: lint, typecheck | 0 | 0 y 0 | sí | 1.4d |
| Bundle | `index-Bqk2BeEe.js`, 963 258 B | `index-Bqk2BeEe.js`, **963 258 B** (sha256 `4ac515b35eefad58e30f22616ecade8f8bd1fdac9fe06291f335e62280c9fa00`) | sí | 1.5 |
| `npm audit` de producción (`--omit=dev --audit-level=high`) | exit 0 | `found 0 vulnerabilities`, exit 0 | sí | 1.4b |
| `npm audit` completo | 12 (10 moderate + 2 critical), solo desarrollo | **13**: 10 moderate + **1 high (`parse5`)** + 2 critical (`vite`, `cross-spawn`) | **difiere (informativo)** | 1.4b, 1.4c |
| `npm audit signatures` | verde | 292 paquetes con firma, 143 con atestaciones | sí | 1.4b |
| `npm ci` | árbol limpio después | `git status` vacío (ni `package.json` ni `package-lock.json` cambian) | sí | 1.4a |
| PV de testnet, época, `referenceGasPrice` | 147, ≥ 1327, 1000 | **147, 1327, 1000** | sí | 1.3a |
| `MAX_PROTOCOL_VERSION` (tag `testnet-v1.86.1`) y changelog 147 | 147; "Charge for type instantiations / Charge the pre-execution charge to transactions with an early error" | 147; las dos líneas del changelog en `lib.rs:460-461`; `type_instantiation_charge_threshold = Some(2)` (`:5242`) y `charge_pre_execution_on_early_error = true` (`:5243`) | sí | 1.3b, 1.3c |
| `manifest.json` del tag | máximo 146, sin entrada 147 | máximo 146; `.["147"]` = `null`; `.["146"].git_revision` = `2177079a531428cdd05fc726d1fe539ea82ca34c` (el de `Move.lock`) | sí | 1.3b |
| Release `testnet-v1.86.1` | no borrador ni *prerelease*, 2026-12-15, 1 156 346 639 B, sin `testnet-v*` posterior | `[false,false,"2026-12-15T20:01:35Z"]`, 1 156 346 639 B; el más nuevo de la lista es `testnet-v1.86.1` (siguen 1.86.0, 1.85.2, 1.85.1, 1.84.1) | sí | 1.3b, 1.3c |

**Los 7 rojos de `node --test`** (todos con la misma causa; anexo 1.2d, `AssertionError`/`Error` pegados completos):

| # | Test (`publish.test.mjs`) | Línea |
|---|---|---|
| 1 | upgrade en localnet, variante A (--out): escribe solo ahí el json de la fixture, con los vectores previstos y nada prohibido | `:1450` (falla en `:1479`, `deepStrictEqual`: la lista de errores trae "la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)") |
| 2 | upgrade en testnet con TTY y "testnet": dry run → confirmación → upgrade → lectura de orígenes → json coherente con Published.toml | `:1671` (`Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml …` en `checkCliVersion`, `publish.mjs:433`) |
| 3 | upgrade en testnet: la transacción real va siempre después de la confirmación; sin TTY o con otra respuesta no se envía | `:1690` |
| 4 | upgrade en testnet con --dry-run: no pide confirmación, no envía el upgrade real y no escribe nada | `:1720` |
| 5 | upgrade en testnet: si Published.toml no cambió como se espera, el json NO se escribe y el mensaje dice STOP, el digest y record --upgrade | `:1766` |
| 6 | upgrade en testnet: un dry run que cambia Move.lock es error (repin pendiente, H13) y no se envía el upgrade | `:1806` |
| 7 | upgrade en testnet: un error del dry run (p. ej. compatibilidad) corta antes de la confirmación y del upgrade | `:1822` |

Son los siete del §0 (variante A en `:1450` y seis "en testnet" en `:1671, 1690, 1720, 1766, 1806, 1822`). Causa confirmada: `REAL_SUI_VERSION_OUTPUT = 'sui 1.86.0-dea419e6261a\n'` (`publish.test.mjs:1050`, anexo 1.2e) contra `ci.yml`; las 12 líneas del anexo 1.2d que traen ese mensaje dicen lo mismo y no aparece ningún otro error.

**Bytecode de producción de los 4 módulos** (1.2b; copias en `<scratchpad>/bc147-1861` y `<scratchpad>/bc147-1860`, sin `tests`, fuera de `<repo>/contracts`; build `sui move build -e testnet` con el hash del binario comprobado en el mismo comando):

| módulo | bytes | sha256 (1.86.1 = 1.86.0 = `REPORTES_MULTIGAME_146.md:1465-1468` = §0) | `cmp` 1.86.1 vs 1.86.0 |
|---|---|---|---|
| coinflip | 670 | `ad956b0b72d1b468f45f327c1b3c630a60cc17be92d7c4b947f4d2a1578b4e84` | igual |
| duel | 4818 | `035b82c27ef7d951db6f3916a0412f48987e8a77b86bc5bb3b00d235565f2ad8` | igual |
| game | 2479 | `477c83e52942f83e88d6cbbf4d6087b6f32cd886b0d985a1fac740b939a7a9ab` | igual |
| house | 1794 | `326b82e8323b96fceb7ddb0750230212d503cc8609fc66143796793ab132e17a` | igual |

`Move.lock` y `Published.toml` de cada copia = los de `<scratchpad>/*.antes` (`cmp` sin diferencias). `house.move` del repo: sha256 `e28bc3a4864cda32d7f5d7035dfb36979384fe12b90d0417df011c4fc47a5c25` (el del §0, discrepancia 4). Esta identidad es la que justifica, sin re-medir, la fila 15 de la compuerta (anexos 1.2f a 1.2i, 1.9a).

### Archivos modificados/creados

- **En el repo: ninguno** (`git status --porcelain --untracked-files=all` vacío; `git diff --exit-code` sin diferencias; `git stash list` vacío). Esperado: la TASK-1 no edita.
- Artefactos **ignorados por git** que dejaron los gates (regenerados o creados por `npm ci`, `sui move build` y `vite build`; el DEV no los borra): `<repo>/node_modules/`, `<repo>/app/node_modules/`, `<repo>/app/dist/`, `<repo>/contracts/build/`.
- En `<scratchpad>` (no versionado): `REPORTE_MULTIGAME_147.txt`, `anexo-147-*.txt` (limpios) y `raw-147-*.txt` (crudos, con rutas reales: **no se anexan**), `Move.lock.antes`, `Published.toml.antes`, `testnet.json.antes`, `duel-{reads,tx,clock}.antes.json`, `bc147-1861/`, `bc147-1860/`, `lib147.rs`, `manifest147.json` (lecturas públicas de GitHub), `viejo-g1.txt`, `viejo-g1-prefijos.txt`, `viejo-g1-patrones.txt`, `direcciones-head-scripts.txt`, `direcciones-head-fixtures.txt`, `direcciones-todas.txt`.

### Qué se implementó (3 líneas máx)

- TASK-1: línea base medida con la 1.86.1 y comparada con el §0 fila por fila (todo coincide salvo un `npm audit` completo informativo), los 7 rojos reproducidos y explicados antes de editar, binarios y tgz hasheados antes de ejecutar nada, bytecode idéntico entre CLI, V-7 (PV 147), gates de `contracts` y de `app` en verde.
- Mapa de literales (1.6) y tabla `viejo` de G-1 (1.7) hechos con `jq` y grep mecánico, con tres desviaciones del mapa señaladas (H-A, H-B, H-C) y una precisión (H-D). No se editó nada.

### Tests y gates (output pegado COMPLETO en los anexos; paths con placeholders)

- Agregados/modificados: ninguno (TASK-1).
- **Contracts (1.86.1, `sui 1.86.1-a303423c9359`; hash `2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c` comprobado en el mismo comando)**: `sui move build -e testnet --warnings-are-errors` exit 0 (`INCLUDING DEPENDENCY MoveStdlib`, `Sui`, `BUILDING battleship`, sin avisos); `… --lint --warnings-are-errors` exit 0 sin lints (anexo 1.2a); `sui move test -e testnet --warnings-are-errors` **`Total tests: 309; passed: 309; failed: 0`** (anexo 1.2b, los 309 `[ PASS ]`); `cmp Move.lock Move.lock.antes` y `git diff --exit-code -- Move.lock Published.toml deployments/testnet.json` sin diferencias (anexo 1.2c). `Move.lock` sin delta.
- **Scripts (Node `v26.13.0`)**: `node --test scripts/*.test.mjs` = 173 tests, 166 pasan, **7 fallan** (los de arriba, esperado en la línea base; se arreglan en la TASK-2); `node scripts/publish.mjs check` = `1 despliegue(s) válidos y coherentes con Published.toml` (anexos 1.2d y 1.2e).
- **App**: `npm ci` (293 paquetes añadidos, 295 auditados), `npm audit signatures` (292 firmados), `npm audit --omit=dev --audit-level=high` (0, exit 0), `npm audit --json | jq -c .metadata.vulnerabilities` = `{"info":0,"low":0,"moderate":10,"high":1,"critical":2,"total":13}` (informativo; detalle por paquete en 1.4c), `npm run lint -w app` (0, `--max-warnings 0`), `npm run typecheck -w app` (0), `npm test -w app` (**97 archivos, 2138 tests, 0 fallos**), `VITE_SUI_NETWORK=testnet npm run build -w app` (`index-Bqk2BeEe.js` 963.25 kB = 963 258 B, mismo nombre y tamaño que la referencia de STATUS) (anexos 1.4a a 1.5). `check-deploy-image.sh` y Docker: no se tocaron (1.0: "no se lista nada salvo que 4.6 lo mande"; 4.6 es de la TASK-4).
- Tablas de contrato (`contracts/README.md`) y `app/src/sui/`: no aplica (la TASK-1 no cambia nada).

### Verificación manual / smoke 🧪 (tabla de §8, solo lo que corresponde a la TASK-1)

| # | Fila | Resultado | Evidencia |
|---|---|---|---|
| 1 | V-7 inicio y hashes de los cuatro binarios antes de ejecutar | **PASA** | PV 147, época 1327, `MAX_PROTOCOL_VERSION` 147, sin entrada 147 en el manifest, changelog de la 147; hashes del §0 iguales; hashes calculados antes del primer `sui --version` (anexos 1.1a, 1.1b, 1.1c, 1.3a-1.3c) |
| 2 | Bytecode de los 4 módulos con la 1.86.1 y la 1.86.0 | **PASA** | cuatro hashes idénticos entre sí y a `REPORTES_MULTIGAME_146.md:1465-1468` (anexos 1.2g-1.2i) |
| 3 a 25 | G-1, G-2, sandbox, SEG-5, reglas del nodo, fixtures, etc. | NO MEDIDO (pendiente: TASK-2/3/4) | la TASK-1 no abre localnet |
| 26 | Cierre | parcial: sin procesos propios, 19000 libre, 9000 ajeno igual, `~/.sui` idéntico, ningún `rm`; la fila completa es de la TASK-4 | anexos 1.8a, 1.8b |

- **V-7 (anexos 1.3a-1.3c)**: GraphQL público: `{"data":{"epoch":{"epochId":1327,"protocolConfigs":{"protocolVersion":147}}}}` y `referenceGasPrice` `"1000"` (se usa en 4.4). `lib.rs` del tag: `MAX_PROTOCOL_VERSION` 147 y `// Version 147: Charge for type instantiations.` / `//              Charge the pre-execution charge to transactions with an early error.` (`lib.rs:460-461`, evidencia de M-2). `manifest.json`: máximo 146 y `.["147"]` = `null` (el lock queda en el piso 146, `2177079a531428cdd05fc726d1fe539ea82ca34c`). Release: `[false,false,"2026-12-15T20:01:35Z"]` y el `digest` del asset = `ci.yml:24`.
- **Binarios**: los cuatro `sha256sum` y los tres de los tgz **antes** de cualquier ejecución (anexos 1.1a y 1.1b); cada `sui` posterior se ejecutó con `test "$(sha256sum <ruta literal> | cut -d' ' -f1)" = <hash completo> && … printf 'n\n' | <ruta literal> …` en el **mismo comando** (anexos 1.1c, 1.2a, 1.2b, 1.2g; 1.86.0 solo para el `move build` de control). El nombre `sui` suelto no se usó. `suiup` no se ejecutó. Las 1.83.0 y la 1.84.0 no se ejecutaron.
- **Costos y saldo (4.4), SEG-5, reglas del nodo, sandbox, M-9, viabilidad del cliente 1.83.0, upgrade desde el saldo de dirección (2.8c)**: pendiente (TASK-2/3/4).
- **Control de direcciones de cuenta (C-7)**: `addresses.json` lo crean 2.1 y 3.1 (no hay génesis en la TASK-1). Para que el control sirva desde ahora armé los conjuntos de las fixtures de `HEAD` con el `grep -ohE` de 146 `:219` (sin imprimirlos): `contracts/scripts/fixtures/*.json` = **3**, `contracts/fixtures/*.json` = **7**, unión (`direcciones-todas.txt`) = **10** (tamaño > 0: el control prueba algo). Los conteos sobre este reporte y sus anexos están en la sección §R-6.
- **Dueño del puerto, `sui.pid`**: no aplica (sin génesis).

### 1.6 y 1.7 — mapa de literales (la tabla que completa el DEV; clasificación línea por línea; no se editó nada)

Búsqueda: `/usr/bin/grep -rnE '1\.86\.0|dea419e6261a|PV 146|PV146|29e4faac' . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=build -I`, **con `--exclude-dir=dist` agregado** (el build de 1.5 dejó `app/dist/`, ignorado por git; no es parte del repo). Total: **440 coincidencias en 24 archivos** (anexo 1.6a, recuento por archivo; 1.6h-completo: la salida completa de 442 líneas, que **no** se anexa: 360 coincidencias son de 8 artefactos del ciclo —`COMPUERTA_PREUPGRADE_MULTIGAME.md`, los dos `HANDOFF_MULTIGAME_14x.md`, `REPORTES_MULTIGAME_146.md` y cuatro `REVISION_HANDOFF_*`—, 29 de `STATUS.md` y `DECISIONES.md` (anexo 1.6e) y 51 de código, tests, fixtures y documentos vigentes (anexos 1.6b y 1.6d)).

**Código, tests y fixtures (acción del mapa de §2; anexos 1.6b, 1.6c, 1.7e, 1.7f, 1.7g):**

| Archivo:línea | Literal actual | Acción | Cómo sale el valor nuevo (TASK-2, `jq` de la fixture nueva; nunca a mano) |
|---|---|---|---|
| `publish.test.mjs:69` | `suiCliVersion: '1.86.0-dea419e6261a'` (`FIXTURE_META`, grupo *publish*) | N (como dice el handoff) | — |
| `publish.test.mjs:1045` `ORIGINAL_PKG` | `0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672` | E | `.originalPackageId` de `localnet-upgrade-base.deployment.json` |
| `publish.test.mjs:1046` `UPGRADED_PKG` | `0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0` | E | `.packageId` de `localnet.upgraded.deployment.json` |
| `publish.test.mjs:1047` `UPGRADE_CAP` | `0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2` | E | `.upgradeCapId` |
| `publish.test.mjs:1048` `UPGRADE_DIGEST` | `PEmhCs8R…asv` | E | `.upgrades[0].txDigest` |
| `publish.test.mjs:1049` `UPGRADE_LOCALNET_CHAIN_ID` | `'29e4faac'` | E | `.chainId` |
| `publish.test.mjs:1050` `REAL_SUI_VERSION_OUTPUT` | `'sui 1.86.0-dea419e6261a\n'` | E (forzado por `ci.yml`) | texto fijo `'sui 1.86.1-a303423c9359\n'` |
| `publish.test.mjs:1475, :1849, :1887` | `1.86.0-dea419e6261a` (json esperado del upgrade; flag `sui-cli-version`) | E | `1.86.1-a303423c9359` (= `.suiCliVersion` de la fixture nueva) |
| `publish.test.mjs:1564` | `.replace('chain-id = "29e4faac"', 'chain-id = "cb1e492c"')` | E (solo el primer argumento) | `chain-id = "<.chainId nuevo>"` |
| `publish.test.mjs:1379, :1381, :1565, :1571, :1915` | `cb1e492c` ("otra cadena") | N (H-D: no es de G-1) | — |
| `publish.test.mjs:1090, :1786` | `toolchain: '1.86.0'` (`Published.toml` falso) | V, no forzado (el handoff: solo si un test lo exige) | — |
| `deployment.test.mjs:1` | comentario "salidas reales de la Sui CLI 1.86.0 … (`fixtures/`, TASK-1 de #7)" | V (describe el grupo *publish*, que queda en 1.86.0; sigue siendo verdad; el mapa no lo nombra) | — |
| `deployment.test.mjs:41, :43, :257` | `TIMESTAMP_MS`, `SUI_CLI_VERSION`, `toolchainVersion: '1.86.0'` | N (grupo *publish*) | — |
| `deployment.test.mjs:44, :45` | comentarios "piso de la PV 146" de `FRAMEWORK_REV` y `LOCK_FRAMEWORK_REV` | V (siguen siendo verdad: el lock está en el piso 146) | — |
| `deployment.test.mjs:356` | comentario "CLI 1.86.0 sobre un v1 compilado con la 1.83.0" | E | "CLI 1.86.1" |
| `deployment.test.mjs:371-374` | `ORIGINAL_PKG`, `UPGRADED_PKG`, `UPGRADED_CAP`, `UPGRADED_DIGEST` | E | igual que `publish.test.mjs:1045-1048` |
| `deployment.test.mjs:377` | `UPGRADE_META.suiCliVersion` | E | `1.86.1-a303423c9359` |
| `deployment.test.mjs:407` | `timestampMs: '1797291066337'` | E | `.timestampMs` de `localnet-upgrade-duel-coinflip.json` |
| `deployment.test.mjs:400` | `timestampMs: '1795153813508'` (de `localnet-upgrade.json`, TASK-1a) | N | — |
| **`deployment.test.mjs:568`** | `assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF')` | **E (H-A: el mapa dice N)** | `.publishTxDigest` de `localnet-upgrade-base.deployment.json` |
| `deployment.test.mjs:706` | regex `/el último upgrade \(0x5fc4.*\) ≠ packageId/` | E | `0x` + 4 primeros hex del `UPGRADED_PKG` nuevo |
| `deployment.test.mjs:743, :749, :792` | `chainId: '29e4faac'` y `.replace('chain-id = "29e4faac"', …)` | E | `.chainId` |
| `deployment.test.mjs:750` | `toolchain: '1.86.0'` (`Published.toml` falso) | N / V, no forzado | — |
| `contracts/scripts/fixtures/{localnet-upgrade-base.deployment.json, localnet-upgrade-duel-coinflip.json, localnet-object-package.json, localnet.upgraded.deployment.json, Published.upgrade-base.localnet.toml}` | G-1 de la 146 | R (TASK-2, M-4′, Q-10 = recaptura real) | `cp`/`jq` |
| `contracts/scripts/fixtures/localnet.deployment.json:14`, `Published.localnet.toml:10` | `1.86.0-dea419e6261a`, `toolchain-version = "1.86.0"` | N (capturas reales de la 1.86.0) | — |
| `contracts/fixtures/{game-reads, game-tx, house-admin, duel-reads, duel-tx, duel-clock}.localnet.json` | `_meta.suiCliVersion` `1.86.0-dea419e6261a` | N (los de `duel-*` solo cambian si M-9 manda 3b completa) | — |
| `app/src/sui/eventScan.ts:76`, `app/README.md:395` | "PV 142 y de nuevo PV 146" | N/V (fila 22: siguen siendo verdad) | — |

El resto de los literales de G-1 de `viejo-g1.txt` (anexo 1.7c) **no aparece** en `app/` ni en otro archivo del repo fuera de las cinco fixtures, los dos `.test.mjs` y documentos de historia (anexo 1.7d: recuento por archivo; 17 patrones: 12 valores completos y 5 prefijos `0x` + 4 hex). Los otros números derivados de G-1 que podrían fallar al recapturar (gas, checkpoint, `storageRebate`) no están como literales en los tests (1.7g: solo `TIMESTAMP_MS`, `:400` y `:407`).

**Documentación (E o N según el mapa; anexos 1.6b, 1.6d, 1.6e, 1.6g, 1.6i):**

| Archivo:línea | Clasificación |
|---|---|
| `agents.md:316` | E (4.2: "medida de nuevo con la PV 146, CLI `1.86.0`, en #73" → PV 147 solo si 3.3 (c) lo confirma) |
| `agents.md:82` ("antes `1.86.0`"), `:232` ("`sui start` 1.83, 1.84, 1.86.0 y 1.86.1 salen con código 144") | historia / verdad medida: no cambian |
| `documents/ESTANDARES.md:32` | E (4.2, solo el paréntesis de SEG-5) |
| `documents/SMOKE_MULTIGAME.md:112` | E (4.2, P4: `1.86.0-dea419e6261a` → `1.86.1-a303423c9359`) |
| `contracts/README.md:18` | E si describe lo que hará el owner (4.1 (b)); es la fila de la tabla del layout ("salidas reales de la CLI 1.86.0 en una localnet desechable": el grupo *publish* sigue en 1.86.0, el DEV lo clasifica en la TASK-4) |
| `contracts/README.md:603`, `:652` | historia / medición pasada: `:603` no pasa a PV 147 en 3b-min (4.1 (a)); `:652` se clasifica en la TASK-4 |
| `contracts/README.md:984, :989, :990, :997` | E (4.1 (a): "Dependencias del protocolo", PV con que se midió cada regla) |
| `contracts/README.md:1468` (U2.1) | E (4.1 (b): "la CLI `1.86.1` cubre la PV 147", semántica intacta); **ver H-B** |
| `contracts/README.md:1489, :1508` (U2.5) | E (4.1 (c)) |
| `contracts/README.md:1658, :1670` | E o historia según 4.1 (b) (el DEV las clasifica en la TASK-4) |
| `contracts/README.md:1168, :1500, :1501, :1512, :1619` ("no medido en #73") y `:1526-1530` (cota de U3, `E` = 1 146 667 363) | existen donde el handoff las ubica (4.1 (c)); `:1512` queda "no medido" salvo que se mida |
| `contracts/README.md:1214` | V (ya dice `sui 1.86.1-a303423c9359`; la fusión lo trajo; Sug-4) |
| `documents/STATUS.md` (18 coincidencias: `:27, :28, :32, :53, :54, :56, :57, :58, :59, :60, :158, :170, :171, :200, :201, :203, :297, :298`) | historia (filas de #73-PV146, #85, #94, hallazgos y decisiones); 4.8 inserta filas **arriba** de `:56-:57`. **Excepción: `:203` (fila "Siguiente")**, ver H-C |
| `documents/DECISIONES.md` (11), `documents/COMPUERTA_PREUPGRADE_MULTIGAME.md` (36), `documents/HANDOFF_MULTIGAME_146.md` (78), `HANDOFF_MULTIGAME_147.md` (65), `REPORTES_MULTIGAME_146.md` (157), `REVISION_HANDOFF_MULTIGAME_146_v1.md` (13), `_v1.1.md` (3), `REVISION_HANDOFF_MULTIGAME_147_v1.md` (6), `_v1.1.md` (2) | historia / artefactos del ciclo (M-11 para la compuerta: no se edita) |

- **Verificaciones del mapa (anexo 1.6i)**: `git diff origin/master -- .github/workflows/ci.yml` = exactamente las **3 líneas** de `framework-drift` (tres `-` y tres `+`, textos "pre-vuelo #8" → "hace falta un task de toolchain…"); los textos "CLI 1.86" de `app/scripts/capture-duel-tx.mjs` (`:373`, `:395`) ya están; `/usr/bin/grep -c 'pre-vuelo'` = 0 en `agents.md` y `contracts/README.md`, 1 en `documents/STATUS.md` (para 4.2).
- **P-1 (Q-8)**: la regla está en `contracts/README.md:1236-1239` (título `#### 2. Versión de protocolo, justo antes de publicar (STATUS H13)` en `:1228`). **No hay texto aprobado por el owner en el mensaje de arranque: no se edita** (la TASK-4 cita el de #94, `git show ef0e8c3:documents/HANDOFF_TOOLCHAIN_147.md`, bloque `>` de la línea 682). Ver H-B sobre el localizador.
- **Tabla `viejo` de G-1** (1.7; `viejo-g1.txt`, 39 líneas, y 5 prefijos `0x1a15`, `0x5fc4`, `0x9904`, `0xc598`, `0xcc02`): anexo 1.7c, sacada con `git show HEAD:<fixture> | jq` y `grep` del `.toml`. Las claves de `localnet-upgrade-base.deployment.json` y de `localnet.upgraded.deployment.json` (14 y 16) y de las otras dos fixtures están en el anexo 1.7a.

### Desviaciones del handoff

- **Qué cambió:** (1) la búsqueda de 1.6 lleva `--exclude-dir=dist` además de las exclusiones del handoff; (2) del anexo de 1.6 se pegan las líneas de código, tests, fixtures y documentos vigentes, y de los 8 artefactos del ciclo (compuerta, handoffs, reportes y revisiones) solo el recuento por archivo (la salida completa está en `anexo-147-1.6h-completo.txt`, sin anexar al reporte); (3) los comandos con pipes y los de `sui` van como `bash -c "…"` por `capture.sh` (como manda 146 `:228`); (4) el `npm ci` borra y recrea `node_modules/` por sí mismo (es el gate de 1.4, no un borrado del DEV).
- **Por qué (motivo técnico):** (1) evita contar el bundle generado; (2) el handoff pide clasificar y seguir con la historia, y 390 líneas de reportes de otras tareas no aportan; (3) regla de C-13; (4) es el comportamiento de `npm ci`.
- **Verificación extra realizada:** `npm audit --json` desglosado por paquete (1.4c); `grep` de `type_instantiation_charge_threshold` y `charge_pre_execution_on_early_error` en `lib.rs` del tag (1.3c); lista de los últimos `testnet-v*` por `gh api` GET (1.3c); `ss -ltn` del 8090 (libre); `jq` de `testnet.json`; recuento de tests de Move por archivo; los conjuntos de direcciones de `HEAD` para C-7; `ps` de procesos `sui`/`suiup` propios (0).
- **Lo que el auditor mecánico va a marcar y por qué:** `git stash list` (solo lectura; lo pide 4.7 y la plantilla; el patrón de `audit_dev.sh` cuenta `stash`); un `cat <archivo de prefijos> >> <archivo de patrones>` en 1.7d (anexar salida de comandos a un archivo nuevo del scratchpad, no texto a mano; `jq`/`grep` produjeron el contenido); los `cat <anexo> >> <reporte>` de armado del reporte; `curl` y `gh api` GET de V-7 y el `:9000` de `ss -ltn` (anotar el servicio ajeno, 1.0); y los `printf 'n\n' |` dentro de `bash -c` como entrada de `sui`. No escribí ningún texto a mano con `echo`/`printf`, heredoc, `tee`, `sed -i`, `node -e` ni `python3 -c`; los `sed` sin `-i` fueron `sed -n` de lectura y la sustitución de rutas de los anexos y la transformación de líneas del `.toml` hacia archivos nuevos del scratchpad (excepción (ii)).

### Riesgos / pendientes

- H-A, H-B, H-C (arriba) para decisión del orquestador; H-D como precisión del mapa.
- `npm audit` completo en 13 (el *high* nuevo es `parse5`, de desarrollo): se declara; si la TASK-4 lo repite y sigue en 13, el snippet de STATUS dice 13 con esa causa (la plantilla trae `<12>`: es un valor a medir, no a copiar).
- **P-1: pendiente de aprobación del owner** (no hay texto pegado en el mensaje de arranque).
- Q-10: el encargo dice que la recaptura real de las cinco fixtures de G-1 la aplica la TASK-2; no se hizo nada ahora.
- Lo que el orquestador debe borrar de esta TASK: ver "Cierre" (solo `bc147-1861` y `bc147-1860`, en el scratchpad).

### STOPs levantados y decisiones que pide al orquestador

- STOPs levantados: **ninguno** (S-1, S-2, S-3 (a)(b)(c), S-7, S-10 revisados: sin disparo; S-9 queda como pregunta explícita en H-A y H-C).
- Decisiones: (a) confirmar H-A (editar `deployment.test.mjs:568` en la TASK-2, o corregir el handoff); (b) confirmar H-B (corregir el localizador de P-1 en 4.1 (e)); (c) H-C (actualizar `STATUS.md:203` en la fila "Siguiente", que es del orquestador por M-12); (d) autorización de la TASK-2 con Q-10 = recaptura real y sin texto de P-1.

### §R-6: los 4 greps sobre este reporte y sus anexos, y control de direcciones

Corridos con `/usr/bin/grep -nE` sobre el reporte armado (texto y anexos). En la TASK-1 no hay diff (el árbol está limpio) ni archivos nuevos del repo: el reporte y los anexos son lo único que se escribió.

| Grep | Resultado | Clasificación |
|---|---|---|
| 1. `[0-9a-fA-F]{40,64}` | 100 líneas, 34 valores distintos | **Todos públicos**: (a) IDs de objeto/paquete de la génesis desechable de G-1, ya commiteados en las fixtures de `HEAD` (paquete original, paquete del upgrade, `UpgradeCap`, `House`, `HouseCap`); (b) sha256 de binarios y tgz de la CLI (1.83.0, 1.84.0, 1.86.0, 1.86.1) y del asset del release; (c) sha256 del bytecode de los 4 módulos, de `house.move` y del bundle; (d) sha256 de `capture.sh`, `forma.sh`, `audit_dev.sh` y de las seis copias `.antes`; (e) SHAs de commit (HEAD `093353b`, `origin/master`, los `sourceCommit` de las fixtures) y las revisiones del framework (`2177079a…` y `05ad86a3…`). Ninguno es una clave ni una dirección de cuenta |
| 2. `0x[0-9a-fA-F]{8,}` | 34 líneas, 5 valores distintos | los cinco IDs de objeto/paquete de (a) (también salen en el grep 1) |
| 3. `suiprivkey|mnemonic|seed phrase|/home/|/Users/|claude-[0-9]+|-home-` | **1 acierto: la cita del propio patrón en esta misma tabla** (sin ella, 0) | — (rutas, usuario y login ya sustituidos en los anexos) |
| 4. `[0-9a-fA-F]{4}(…|\.\.\.)[0-9a-fA-F]{4}` | **vacío (0)** | las nueve abreviaturas que salieron en el primer borrador eran hashes e IDs públicos; se reemplazaron por su valor completo |

- **Control de direcciones de cuenta (C-7), solo conteos:** los conjuntos de las fixtures de `HEAD` (`contracts/scripts/fixtures/*.json`: 3; `contracts/fixtures/*.json`: 7; unión: 10; tamaño > 0, no se imprimen) contra el reporte = **0**, y contra cada uno de los 49 archivos `anexo-147-*.txt` = **0** (ninguno con aciertos). No hay conjunto de G-1 ni de G-2 todavía (no hay génesis en la TASK-1): lo arman 2.1 y 3.1 y el orquestador lo repite.
- **Rastros de ejecución accidental sobre este borrador:** el grep de la frase de error de bash para comandos inexistentes da **3** sobre el reporte final: la cita del propio patrón en la sección "Auditoría de C-13" y las dos líneas `$ …` del anexo 1.10a, que son el comando mismo (no hay ninguna salida de shell con ese error en el reporte ni en los anexos de los pasos; aparece una vez, como texto de historia, en `anexo-147-1.6h-completo.txt`, que no se anexa); `Cannot run genesis|sui_config|Address already in use` acierta solo por la ruta `~/.sui/sui_config/` de las guardas (`stat`, `ls`, `sha256sum`: anexos 1.0d, 1.1d, 1.8a y 1.10a) y por la cita del patrón; ninguno por una ejecución accidental de `sui`. La guarda de `~/.sui` tras escribir el borrador (anexo 1.10a): idéntica (244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`); `~/.move` 229136 KB; `git status` vacío.

### Cierre (C-14), guardas y lo que el orquestador debe borrar

- No se lanzó ningún proceso en segundo plano (ni `sui start` ni monitores): `ps` de procesos `sui`/`suiup` propios = 0 (anexo 1.8b); 19000 libre (`grep -c` = 0), 8090 libre, 9000 ajeno escuchando como al empezar (anexo 1.8a). `sui start` no se usó (sin código 144 que verificar).
- `~/.sui/sui_config/`: solo `client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, 12 hex `ef12fd09615f`: **idéntico** al inicio (1.0d), tras la primera ejecución de `sui` (1.1d), al final de los gates (1.8a) y tras escribir este reporte (sección siguiente de guardas, anexo de cierre). `du -sk <HOME real>/.move` = 229136 antes y después.
- `contracts/deployments/localnet.json`: no existe ni se creó (sin génesis). `git status` sin entradas; `git stash list` vacío.
- **El DEV no borró nada** (ni `rm`, ni `rmdir`, ni `docker`). Para que el orquestador borre, con ruta literal, **cuando haya guardado esta parte** (son de esta TASK): `<scratchpad>/bc147-1861` y `<scratchpad>/bc147-1860`. El resto del scratchpad (anexos, `raw-147-*`, copias `.antes`, `lib147.rs`, `manifest147.json`, `viejo-g1*`, `direcciones-*`) **se necesita en las TASK siguientes** (las copias `.antes` y `viejo-g1*` las usan 2.9, 3.5 y 4.7) y no se borra.

### Auditoría de C-13

- Ningún `echo` ni `printf` a pantalla fuera de las excepciones (i) y (iii); **el recuento lo da el orquestador con `audit_dev.sh`** (no afirmo un total). Desvíos conocidos: los listados en Desviaciones (`stash list`, un `cat … >> …` de salida de comandos, `cat <anexo> >> <reporte>`).
- Guardas sobre este borrador: `grep -c 'command not found'` y `/usr/bin/grep -nE 'Cannot run genesis|sui_config|Address already in use'` (resultado en el anexo de cierre).

### Documentación

- READMEs / `agents.md` actualizados: **no aplica** en la TASK-1 (no edita; las ediciones son de la TASK-4: 4.1, 4.2, 4.8).
- Snippet propuesto para `documents/STATUS.md`: pendiente (TASK-4); las cifras de la línea base de arriba (309, 173/166/7, 97 archivos / 2138 tests, bundle `index-Bqk2BeEe.js`, `npm audit` 13) ya están medidas.

### Datos para la compuerta que ya existen (M-11; el resto lo completa la TASK-4)

Línea base y SHA de los binarios (1.1a, 1.1b); identidad de bytecode de 1.2b (tabla de arriba); PV de testnet 147, época 1327, `referenceGasPrice` 1000 (1.3a). Pendiente: el upgrade (versión, `typeOrigins`, `House`, `UpgradeCap`), SEG-5, reglas del nodo, clique caliente, C2 y C4, costo y saldo (`S1`, `S2`), upgrade desde el saldo de dirección, qué no se re-midió, P-1.

---

## Anexos (salidas completas, en el orden de los pasos)

Índice: 1.0a hash de los scripts · 1.0b git · 1.0c fetch y diff contra `origin/master` · 1.0d guarda de `~/.sui`, `.move` y puertos · 1.0e sin restos · 1.0f copias y Node · 1.1a hashes de binarios · 1.1b hashes de tgz · 1.1c `sui --version` y `ci.yml` · 1.1d guarda · 1.2a build y lint · 1.2b test de Move · 1.2c `cmp` y `git diff` · 1.2d `node --test` · 1.2e `REAL_SUI_VERSION_OUTPUT` y `check` · 1.2f a 1.2i bytecode · 1.3a a 1.3c V-7 · 1.4a a 1.4e gates de `app` · 1.5 build · 1.6a a 1.6i mapa de literales · 1.7a a 1.7g tabla `viejo` · 1.8a, 1.8b guardas finales · 1.9a a 1.9c verificaciones extra.

$ sha256sum <scratchpad>/capture.sh <scratchpad>/forma.sh <scratchpad>/audit_dev.sh
a60728ef3ca450ef67fdbab7b3c9723c0bae65a22f16192efe43467bbb23e396  <scratchpad>/capture.sh
1f367e0b8341964ecea9163e37985e6d000ff0c410dce5952738d9c4612a7e7d  <scratchpad>/forma.sh
dff8ab1afa2d028547da1e06ca14ff5c8fcf302dc8a804919cc18e9e1f83697c  <scratchpad>/audit_dev.sh
exit=0
$ git -C <repo> status -sb
## feature/issue-73-multigame
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ git -C <repo> log --oneline -5
093353b docs: add the #73 PV 147 re-measurement handoff and its MAYOR reviews (#73)
3720b44 Merge master (11dc6bf) into feature/issue-73-multigame: CLI 1.86.1 and PV 147 (#94)
11dc6bf Merge pull request #97 from <login GitHub>/chore/housekeeping-94
3f9cacf docs: apply the MAYOR review of the #94 housekeeping (cleanup wording and accuracy fixes)
6aade4d docs: record #94 as done in STATUS and the CLI 1.86.1, fixtures and P-1 decisions (housekeeping)
exit=0
$ git -C <repo> rev-parse HEAD
093353beb46757b3fd055a1b66d051708d20a5a8
exit=0
$ git -C <repo> fetch origin
From github.com:<login GitHub>/sui_battleship
 * [new branch]      chore/housekeeping-94 -> origin/chore/housekeeping-94
 * [new branch]      feature/issue-94-toolchain-1861 -> origin/feature/issue-94-toolchain-1861
exit=0
$ git -C <repo> diff origin/master...HEAD --stat
 .github/workflows/ci.yml                           |     6 +-
 agents.md                                          |    38 +-
 app/README.md                                      |   122 +-
 app/scripts/capture-duel-clock.mjs                 |   451 +
 app/scripts/capture-duel-reads.mjs                 |   288 +
 app/scripts/capture-duel-tx.mjs                    |   442 +
 app/src/components/ChainClockSampler.tsx           |    11 +
 app/src/components/Countdown.test.tsx              |   155 +
 app/src/components/Countdown.tsx                   |    34 +
 .../components/CreateGameForm.multigame.test.tsx   |   175 +
 app/src/components/CreateGameForm.tsx              |    97 +-
 app/src/components/GameActions.machine.test.tsx    |    27 +-
 app/src/components/GameActions.test.tsx            |    74 +-
 app/src/components/GameActions.timeout.test.tsx    |   328 +
 .../components/GameActions.timeoutMachine.test.tsx |   138 +
 app/src/components/GameActions.tsx                 |    54 +-
 app/src/components/GameDetail.duel.test.tsx        |   158 +
 app/src/components/GameDetail.fixtures.test.tsx    |   103 +
 app/src/components/GameDetail.test.tsx             |    34 +-
 app/src/components/GameDetail.tsx                  |   114 +-
 app/src/components/GameStatus.test.tsx             |   150 +
 app/src/components/GameStatus.tsx                  |    45 +
 .../components/HouseAdminPanel.adopted.test.tsx    |    80 +
 app/src/components/HouseAdminPanel.tsx             |     2 +
 app/src/components/LobbyList.multigame.test.tsx    |   199 +
 app/src/components/LobbyList.test.tsx              |    52 +-
 app/src/components/LobbyList.tsx                   |   117 +-
 app/src/components/MyGamesSection.clock.test.tsx   |   125 +
 app/src/components/MyGamesSection.test.tsx         |    76 +-
 app/src/components/MyGamesSection.tsx              |    59 +-
 app/src/components/TimeoutActions.tsx              |   189 +
 app/src/components/deadlineFormat.test.ts          |    68 +
 app/src/components/deadlineFormat.ts               |    93 +
 app/src/components/gameTexts.test.ts               |   296 +
 app/src/components/gameTexts.ts                    |   293 +
 app/src/components/uxClasses.test.tsx              |   184 +
 app/src/hooks/gameRow.test.ts                      |   256 +
 app/src/hooks/gameRow.ts                           |   209 +
 app/src/hooks/queryKeys.ts                         |    36 +-
 app/src/hooks/routedActions.test.tsx               |   509 +
 app/src/hooks/screenClock.test.ts                  |   119 +
 app/src/hooks/screenClock.ts                       |   122 +
 app/src/hooks/screenClockContext.ts                |     8 +
 app/src/hooks/txInvalidation.test.ts               |    52 +
 app/src/hooks/txInvalidation.ts                    |     8 +
 app/src/hooks/txSession.test.ts                    |    37 +
 app/src/hooks/txSession.ts                         |    25 +-
 app/src/hooks/useAcceptGame.test.tsx               |     2 +-
 app/src/hooks/useAcceptGame.ts                     |    40 +-
 app/src/hooks/useCancelGame.test.tsx               |     4 +-
 app/src/hooks/useCancelGame.ts                     |    27 +-
 app/src/hooks/useChainClockSampling.test.tsx       |   122 +
 app/src/hooks/useChainClockSampling.ts             |    34 +
 app/src/hooks/useChainNow.test.tsx                 |   124 +
 app/src/hooks/useChainNow.ts                       |    61 +
 app/src/hooks/useClaimTimeout.ts                   |    34 +
 app/src/hooks/useCreateGame.ts                     |    36 +-
 app/src/hooks/useExecuteTransaction.test.tsx       |    35 +-
 app/src/hooks/useExecuteTransaction.ts             |     4 +-
 app/src/hooks/useGame.test.tsx                     |    59 +-
 app/src/hooks/useGame.ts                           |    20 +-
 app/src/hooks/useGameCatalog.test.ts               |    41 +
 app/src/hooks/useGameCatalog.ts                    |    35 +
 app/src/hooks/useGameRegistry.test.tsx             |    67 +
 app/src/hooks/useGameRegistry.ts                   |    13 +
 app/src/hooks/useLobby.test.tsx                    |   121 +-
 app/src/hooks/useLobby.ts                          |    67 +-
 app/src/hooks/useMyGames.test.tsx                  |    97 +-
 app/src/hooks/useMyGames.ts                        |    16 +-
 app/src/hooks/useRefundStalled.ts                  |    33 +
 app/src/hooks/useRejectGame.ts                     |    24 +-
 app/src/index.css                                  |    55 +
 app/src/pages/GameDetailPage.test.tsx              |    90 +-
 app/src/pages/GameDetailPage.tsx                   |    13 +-
 app/src/pages/MyGamesPage.clock.test.tsx           |    77 +
 app/src/pages/MyGamesPage.tsx                      |     5 +
 app/src/sui/config.test.ts                         |   258 +
 app/src/sui/config.ts                              |   167 +-
 app/src/sui/createGame.test.ts                     |    15 +
 app/src/sui/createGame.ts                          |    19 +
 app/src/sui/duel.test.ts                           |   351 +
 app/src/sui/duel.ts                                |   168 +
 app/src/sui/duelEvents.test.ts                     |   411 +
 app/src/sui/errors.test.ts                         |   269 +
 app/src/sui/errors.ts                              |    68 +-
 app/src/sui/eventScan.partition.test.ts            |   198 +
 app/src/sui/eventScan.ts                           |   183 +-
 app/src/sui/events.ts                              |   331 +-
 app/src/sui/gameDetail.byType.test.ts              |   112 +
 app/src/sui/gameDetail.test.ts                     |    90 +-
 app/src/sui/gameDetail.ts                          |    65 +-
 app/src/sui/gameRegistry.listings.test.ts          |   121 +
 app/src/sui/gameRegistry.test.ts                   |   393 +
 app/src/sui/gameRegistry.ts                        |   404 +
 app/src/sui/gameTx.duel.test.ts                    |   289 +
 app/src/sui/gameTx.ts                              |   148 +
 app/src/sui/lobby.test.ts                          |     5 +-
 app/src/sui/lobby.ts                               |    89 +-
 app/src/sui/multiSource.test.ts                    |   430 +
 app/src/sui/myGames.test.ts                        |     9 +-
 app/src/sui/myGames.ts                             |   191 +-
 app/src/sui/transactions/duel.test.ts              |   243 +
 app/src/sui/transactions/duel.ts                   |   165 +
 app/src/sui/transactions/game.ts                   |    12 +-
 app/src/sui/transactions/validate.ts               |    15 +
 app/src/test/clockHarness.tsx                      |    64 +
 app/src/test/duelRows.ts                           |    39 +
 app/src/test/txHarness.tsx                         |    12 +-
 contracts/README.md                                |   777 +-
 contracts/fixtures/duel-clock.localnet.json        |  2277 ++++
 contracts/fixtures/duel-reads.localnet.json        |  1392 +++
 contracts/fixtures/duel-tx.localnet.json           |  2073 ++++
 contracts/scripts/deployment.mjs                   |   380 +-
 contracts/scripts/deployment.test.mjs              |   453 +-
 .../fixtures/Published.upgrade-base.localnet.toml  |    15 +
 .../Published.upgrade-before.localnet.toml         |    15 +
 .../fixtures/Published.upgrade.localnet.toml       |    15 +
 .../scripts/fixtures/localnet-object-package.json  |   147 +
 .../fixtures/localnet-type-origins-upgraded.json   |   160 +
 .../fixtures/localnet-upgrade-base.deployment.json |    16 +
 .../scripts/fixtures/localnet-upgrade-dry-run.json |   252 +
 .../fixtures/localnet-upgrade-duel-coinflip.json   |   244 +
 .../fixtures/localnet-upgrade-retry-error.txt      |     1 +
 contracts/scripts/fixtures/localnet-upgrade.json   |   264 +
 .../fixtures/localnet.upgraded.deployment.json     |   145 +
 contracts/scripts/publish.mjs                      |   628 +-
 contracts/scripts/publish.test.mjs                 |  1068 +-
 contracts/sources/coinflip.move                    |    98 +
 contracts/sources/duel.move                        |   830 ++
 contracts/tests/coinflip_tests.move                |  1045 ++
 contracts/tests/duel_tests.move                    |  3416 ++++++
 documents/COMPUERTA_PREUPGRADE_MULTIGAME.md        |   171 +
 documents/DECISIONES.md                            |    69 +
 documents/ESTANDARES.md                            |    20 +-
 documents/HANDOFF_MULTIGAME.md                     |  1084 ++
 documents/HANDOFF_MULTIGAME_146.md                 |   651 ++
 documents/HANDOFF_MULTIGAME_147.md                 |   445 +
 documents/PLAN_MULTIGAME.md                        |   685 ++
 documents/REPORTES_MULTIGAME.md                    | 10887 +++++++++++++++++++
 documents/REPORTES_MULTIGAME_146.md                |  1693 +++
 documents/REVISION_HANDOFF_MULTIGAME_146_v1.1.md   |   168 +
 documents/REVISION_HANDOFF_MULTIGAME_146_v1.md     |   104 +
 documents/REVISION_HANDOFF_MULTIGAME_147_v1.1.md   |   110 +
 documents/REVISION_HANDOFF_MULTIGAME_147_v1.md     |   165 +
 documents/REVISION_HANDOFF_MULTIGAME_v1.1.md       |    97 +
 documents/REVISION_HANDOFF_MULTIGAME_v1.md         |   105 +
 documents/REVISION_PLAN_MULTIGAME.md               |   118 +
 documents/REVISION_PLAN_MULTIGAME_v1.1.md          |   166 +
 documents/REVISION_PLAN_MULTIGAME_v1.2.md          |   122 +
 documents/REVISION_PLAN_MULTIGAME_v1.3.2.md        |   128 +
 documents/REVISION_PLAN_MULTIGAME_v1.3.md          |    94 +
 documents/SMOKE_MULTIGAME.md                       |   170 +
 documents/STATUS.md                                |     5 +-
 153 files changed, 45386 insertions(+), 530 deletions(-)
exit=0
$ git -C <repo> diff --stat 3720b44 093353b
 documents/HANDOFF_MULTIGAME_147.md               | 445 +++++++++++++++++++++++
 documents/REVISION_HANDOFF_MULTIGAME_147_v1.1.md | 110 ++++++
 documents/REVISION_HANDOFF_MULTIGAME_147_v1.md   | 165 +++++++++
 3 files changed, 720 insertions(+)
exit=0
$ git -C <repo> rev-parse origin/master
11dc6bf40caa62133b4d2eba8e52c61e35de4c83
exit=0
$ stat -c %y %s %n <HOME real>/.sui/sui_config/client.yaml
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
exit=0
$ ls -la <HOME real>/.sui/sui_config/
total 12
drwx------ 2 <usuario> <usuario> 4096 Oct 30 16:04 .
drwx------ 3 <usuario> <usuario> 4096 Oct 30 16:04 ..
-rw-rw-r-- 1 <usuario> <usuario>  244 Oct 30 17:52 client.yaml
exit=0
$ bash -c sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12
ef12fd09615f
exit=0
$ du -sk <HOME real>/.move
229136	<HOME real>/.move
exit=0
$ bash -c ss -ltn | /usr/bin/grep ':9000 '
LISTEN 0      4096              0.0.0.0:9000       0.0.0.0:*   
LISTEN 0      4096                 [::]:9000          [::]:*   
exit=0
$ bash -c ss -ltn | /usr/bin/grep -c ':19000 '
0
exit=1
$ bash -c ss -ltn | /usr/bin/grep -c ':8090 '
0
exit=1
$ bash -c ls -la <scratchpad> | /usr/bin/grep -E 'antes|bc147|viejo|direcciones' ; ls <scratchpad> | /usr/bin/grep -cE 'antes|bc147|viejo-g1|direcciones-'
0
exit=1
$ bash -c cd <scratchpad> && sha256sum Move.lock.antes Published.toml.antes testnet.json.antes duel-reads.antes.json duel-tx.antes.json duel-clock.antes.json && cmp <repo>/contracts/Move.lock Move.lock.antes && cmp <repo>/contracts/Published.toml Published.toml.antes && cmp <repo>/contracts/deployments/testnet.json testnet.json.antes && cmp <repo>/contracts/fixtures/duel-reads.localnet.json duel-reads.antes.json && cmp <repo>/contracts/fixtures/duel-tx.localnet.json duel-tx.antes.json && cmp <repo>/contracts/fixtures/duel-clock.localnet.json duel-clock.antes.json
cba7ab130d280303781c29aeb1bd5033652ec07ecf022e4355ca90ef9ba07c46  Move.lock.antes
a8a18ca8027eea5a68c4c14d890e986e397e1b2da0ddaf464ed7160bc2382c81  Published.toml.antes
d4e4699d9f5a76b7a7264f5c082c2ddbf7b39b96da8cbcabb20068872102fd23  testnet.json.antes
342835576d680ed703392f693614c591aeeb1b40540107a3f23bec88b0d0ccac  duel-reads.antes.json
75f67a94e16520c26e931b9129cf0d03efe8020e3d6f5f69b38dc5ccdc87fb7b  duel-tx.antes.json
d578543959944dcaec6ef63eff9b22e466740ff7df674346985dc3fed7c357ad  duel-clock.antes.json
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && node --version && cat <repo>/.nvmrc
v26.13.0
26
exit=0
$ sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.83.0 <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.84.0 <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.0 <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 <HOME real>/.local/bin/sui
29e1beb96434d0d2e00642929dbab1d8813039b80c3eb514bbae2751fb2648fa  <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.83.0
ac657ec16feafe3e1a6db93b09ae922f6e5e601cf41ea35ff9b7905781d35ab0  <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.84.0
9bec38407423c1470339f04a24cb17207489d03469be4d278421bea8800bbb80  <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.0
2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c  <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1
2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c  <HOME real>/.local/bin/sui
exit=0
$ ls -la <HOME real>/.local/share/suiup/binaries/testnet <HOME real>/.cache/suiup/releases
<HOME real>/.cache/suiup/releases:
total 4531676
drwxrwxr-x 2 <usuario> <usuario>       4096 Dec 19 19:24 .
drwxrwxr-x 3 <usuario> <usuario>       4096 Oct 30 11:47 ..
-rw-rw-r-- 1 <usuario> <usuario> 1191250401 Oct 30 11:51 sui-testnet-v1.83.0-ubuntu-x86_64.tgz
-rw-rw-r-- 1 <usuario> <usuario> 1139087251 Nov 19 22:46 sui-testnet-v1.84.0-ubuntu-x86_64.tgz
-rw-rw-r-- 1 <usuario> <usuario> 1153717201 Dec 14 12:38 sui-testnet-v1.86.0-ubuntu-x86_64.tgz
-rw-rw-r-- 1 <usuario> <usuario> 1156346639 Dec 19 19:27 sui-testnet-v1.86.1-ubuntu-x86_64.tgz

<HOME real>/.local/share/suiup/binaries/testnet:
total 929772
drwxrwxr-x 2 <usuario> <usuario>      4096 Dec 19 19:27 .
drwxrwxr-x 3 <usuario> <usuario>      4096 Oct 30 11:47 ..
-rwxr-xr-x 1 <usuario> <usuario> 235884552 Oct 30 11:51 sui-v1.83.0
-rwxr-xr-x 1 <usuario> <usuario> 237074320 Nov 19 22:46 sui-v1.84.0
-rwxr-xr-x 1 <usuario> <usuario> 239132120 Dec 14 12:38 sui-v1.86.0
-rwxr-xr-x 1 <usuario> <usuario> 239960184 Dec 19 19:27 sui-v1.86.1
exit=0
$ bash -c ls <HOME real>/.cache/suiup/releases
sui-testnet-v1.83.0-ubuntu-x86_64.tgz
sui-testnet-v1.84.0-ubuntu-x86_64.tgz
sui-testnet-v1.86.0-ubuntu-x86_64.tgz
sui-testnet-v1.86.1-ubuntu-x86_64.tgz
exit=0
$ sha256sum <HOME real>/.cache/suiup/releases/sui-testnet-v1.83.0-ubuntu-x86_64.tgz <HOME real>/.cache/suiup/releases/sui-testnet-v1.86.0-ubuntu-x86_64.tgz <HOME real>/.cache/suiup/releases/sui-testnet-v1.86.1-ubuntu-x86_64.tgz
e51168051bca14f1500de9a81520c927dfd583092628bc36582d01f9d2c1d7d8  <HOME real>/.cache/suiup/releases/sui-testnet-v1.83.0-ubuntu-x86_64.tgz
2d9fb460b39a723fab4d188416bc7094b22d59ac035bd27b3467bff446bd1bd9  <HOME real>/.cache/suiup/releases/sui-testnet-v1.86.0-ubuntu-x86_64.tgz
9a632333709e0b61703e0cf63def76082ebec2b14dbc33aedf734107d41139f0  <HOME real>/.cache/suiup/releases/sui-testnet-v1.86.1-ubuntu-x86_64.tgz
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 --version
sui 1.86.1-a303423c9359
exit=0
$ sed -n 18,27p <repo>/.github/workflows/ci.yml
env:
  # Única fuente de la versión de la Sui CLI en CI: debe coincidir con documents/STATUS.md (Toolchain).
  # Al subir de versión: SUI_TGZ_SHA256 = gh api repos/MystenLabs/sui/releases/tags/testnet-v<versión> --jq '.assets[] | .name + " " + .digest'
  #                      SUI_BIN_SHA256 = sha256sum del binario `sui` de esa versión instalado en local con suiup
  SUI_VERSION: "1.86.1"
  SUI_COMMIT: "a303423c9359"
  SUI_TGZ_SHA256: "9a632333709e0b61703e0cf63def76082ebec2b14dbc33aedf734107d41139f0"
  SUI_BIN_SHA256: "2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c"

jobs:
exit=0
$ stat -c %y %s %n <HOME real>/.sui/sui_config/client.yaml
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
exit=0
$ bash -c ls <HOME real>/.sui/sui_config/ && sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12
client.yaml
ef12fd09615f
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && cd <repo>/contracts && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 move build -e testnet --warnings-are-errors
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && cd <repo>/contracts && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 move build -e testnet --lint --warnings-are-errors
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && cd <repo>/contracts && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 move test -e testnet --warnings-are-errors
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
Running Move unit tests
[ PASS    ] battleship::house_tests::test_add_fees_accumulates_balance
[ PASS    ] battleship::duel_tests::test_activate_accepts_each_valid_first_to_move
[ PASS    ] battleship::house_tests::test_add_fees_rejects_wrong_version
[ PASS    ] battleship::house_tests::test_fee_rate_rejects_wrong_version
[ PASS    ] battleship::duel_tests::test_activate_atomic_aborts_with_house_of_other_version
[ PASS    ] battleship::house_tests::test_fees_collected_rejects_wrong_version
[ PASS    ] battleship::house_tests::test_init_sends_single_house_cap_to_publisher
[ PASS    ] battleship::house_tests::test_init_shares_exactly_one_house_with_defaults
[ PASS    ] battleship::house_tests::test_max_bet_rejects_wrong_version
[ PASS    ] battleship::house_tests::test_migrate_bumps_version_and_emits_event
[ PASS    ] battleship::duel_tests::test_activate_atomic_collects_fee_and_pay_conserves_funds
[ PASS    ] battleship::house_tests::test_migrate_rejects_current_version
[ PASS    ] battleship::house_tests::test_migrate_rejects_house_newer_than_package
[ PASS    ] battleship::duel_tests::test_activate_atomic_invite_by_invitee
[ PASS    ] battleship::house_tests::test_min_bet_rejects_wrong_version
[ PASS    ] battleship::house_tests::test_transfer_house_cap_moves_cap_and_emits_event
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_cancelled_duel
[ PASS    ] battleship::house_tests::test_transferred_cap_lets_new_holder_administer
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_clocked_duel
[ PASS    ] battleship::house_tests::test_update_bet_limits_accepts_equal_min_and_max
[ PASS    ] battleship::house_tests::test_update_bet_limits_rejects_min_above_max
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_duel_of_older_version
[ PASS    ] battleship::house_tests::test_update_bet_limits_rejects_wrong_version
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_higher_stake
[ PASS    ] battleship::house_tests::test_update_bet_limits_rejects_zero_min
[ PASS    ] battleship::house_tests::test_update_bet_limits_sets_limits_and_emits_event
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_lower_stake
[ PASS    ] battleship::house_tests::test_update_fee_rate_accepts_max_fee
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_non_invited
[ PASS    ] battleship::house_tests::test_update_fee_rate_rejects_fee_above_max
[ PASS    ] battleship::house_tests::test_update_fee_rate_rejects_wrong_version
[ PASS    ] battleship::house_tests::test_update_fee_rate_sets_rate_and_emits_event
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_other_house
[ PASS    ] battleship::house_tests::test_version_reads_house_with_wrong_version
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_own_duel
[ PASS    ] battleship::house_tests::test_withdraw_fees_rejects_empty_house
[ PASS    ] battleship::house_tests::test_withdraw_fees_rejects_wrong_version
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_resolved_duel
[ PASS    ] battleship::house_tests::test_withdraw_fees_returns_all_fees_and_emits_event
[ PASS    ] battleship::duel_tests::test_activate_atomic_reports_stake_before_has_clock
[ PASS    ] battleship::game_tests::test_accept_by_creator_on_cancelled_game_reports_self_play
[ PASS    ] battleship::coinflip_tests::test_accept_acceptor_wins_pays_payout_and_fee
[ PASS    ] battleship::duel_tests::test_activate_atomic_state_inside_tx_has_zero_mask_and_pending_fee_taken
[ PASS    ] battleship::game_tests::test_accept_by_creator_on_own_invite_reports_self_play
[ PASS    ] battleship::coinflip_tests::test_accept_creator_wins_pays_payout_and_fee
[ PASS    ] battleship::duel_tests::test_activate_invite_by_invitee
[ PASS    ] battleship::game_tests::test_accept_by_other_on_cancelled_invite_reports_not_invited
[ PASS    ] battleship::duel_tests::test_activate_joins_stake_and_sets_clock_state
[ PASS    ] battleship::coinflip_tests::test_accept_from_old_package_aborts_before_the_draw
[ PASS    ] battleship::duel_tests::test_activate_rejects_active_duel
[ PASS    ] battleship::game_tests::test_accept_from_old_package_aborts_in_fee_collection
[ PASS    ] battleship::coinflip_tests::test_accept_from_other_house_version_aborts_before_the_draw
[ PASS    ] battleship::duel_tests::test_activate_rejects_cancelled_duel
[ PASS    ] battleship::game_tests::test_accept_huge_pot_needs_u128_intermediate
[ PASS    ] battleship::duel_tests::test_activate_rejects_clockless_duel
[ PASS    ] battleship::coinflip_tests::test_accept_huge_pot_needs_u128_intermediate
[ PASS    ] battleship::game_tests::test_accept_invite_by_invitee_resolves
[ PASS    ] battleship::duel_tests::test_activate_rejects_duel_of_older_version
[ PASS    ] battleship::coinflip_tests::test_accept_invite_by_invitee_resolves
[ PASS    ] battleship::duel_tests::test_activate_rejects_first_to_move_above_both
[ PASS    ] battleship::game_tests::test_accept_max_bet_with_max_fee_does_not_overflow
[ PASS    ] battleship::duel_tests::test_activate_rejects_higher_stake
[ PASS    ] battleship::coinflip_tests::test_accept_max_bet_with_max_fee_does_not_overflow
[ PASS    ] battleship::game_tests::test_accept_open_game_acceptor_wins_pays_payout_and_fee
[ PASS    ] battleship::duel_tests::test_activate_rejects_house_of_newer_version
[ PASS    ] battleship::duel_tests::test_activate_rejects_invalid_first_to_move
[ PASS    ] battleship::game_tests::test_accept_open_game_creator_wins_pays_payout_and_fee
[ PASS    ] battleship::duel_tests::test_activate_rejects_lower_stake
[ PASS    ] battleship::game_tests::test_accept_rejects_cancelled_game
[ PASS    ] battleship::coinflip_tests::test_accept_never_leaves_duel_active
[ PASS    ] battleship::duel_tests::test_activate_rejects_non_invited
[ PASS    ] battleship::game_tests::test_accept_rejects_game_of_older_version
[ PASS    ] battleship::duel_tests::test_activate_rejects_other_house
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_cancelled_duel
[ PASS    ] battleship::duel_tests::test_activate_rejects_own_duel
[ PASS    ] battleship::game_tests::test_accept_rejects_higher_stake
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_duel_of_older_version
[ PASS    ] battleship::duel_tests::test_activate_reports_authz_before_state
[ PASS    ] battleship::game_tests::test_accept_rejects_house_of_newer_version
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_higher_stake
[ PASS    ] battleship::duel_tests::test_activate_reports_house_before_authz
[ PASS    ] battleship::game_tests::test_accept_rejects_lower_stake
[ PASS    ] battleship::duel_tests::test_activate_reports_house_version_first
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_lower_stake
[ PASS    ] battleship::game_tests::test_accept_rejects_non_invited
[ PASS    ] battleship::duel_tests::test_activate_reports_no_clock_before_bad_mask
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_non_invited
[ PASS    ] battleship::duel_tests::test_activate_reports_stake_before_no_clock
[ PASS    ] battleship::game_tests::test_accept_rejects_other_house
[ PASS    ] battleship::duel_tests::test_activate_reports_state_before_stake
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_other_house
[ PASS    ] battleship::game_tests::test_accept_rejects_own_game
[ PASS    ] battleship::duel_tests::test_activate_reports_version_before_house
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_own_duel
[ PASS    ] battleship::duel_tests::test_cancel_by_other_on_cancelled_duel_reports_not_creator
[ PASS    ] battleship::game_tests::test_accept_rejects_resolved_game
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_cancel_invite_duel_by_creator
[ PASS    ] battleship::game_tests::test_accept_reports_house_before_authz
[ PASS    ] battleship::duel_tests::test_cancel_refunds_full_stake_and_emits_event
[ PASS    ] battleship::coinflip_tests::test_accept_reports_house_before_authz
[ PASS    ] battleship::game_tests::test_accept_reports_state_before_stake
[ PASS    ] battleship::duel_tests::test_cancel_refunds_regardless_of_versions
[ PASS    ] battleship::duel_tests::test_cancel_rejects_active_duel
[ PASS    ] battleship::game_tests::test_accept_reports_version_before_authz
[ PASS    ] battleship::coinflip_tests::test_accept_reports_house_version_before_house_and_authz
[ PASS    ] battleship::duel_tests::test_cancel_rejects_cancelled_duel
[ PASS    ] battleship::coinflip_tests::test_accept_reports_state_before_stake
[ PASS    ] battleship::game_tests::test_accept_reports_version_before_house
[ PASS    ] battleship::duel_tests::test_cancel_rejects_invitee
[ PASS    ] battleship::duel_tests::test_cancel_rejects_other_address
[ PASS    ] battleship::game_tests::test_accept_rounds_fee_down_on_indivisible_pot
[ PASS    ] battleship::coinflip_tests::test_accept_rounds_fee_down_on_indivisible_pot
[ PASS    ] battleship::duel_tests::test_claim_timeout_aborts_with_house_of_other_version
[ PASS    ] battleship::game_tests::test_accept_uses_fee_rate_copied_at_creation
[ PASS    ] battleship::coinflip_tests::test_accept_uses_fee_rate_copied_at_creation
[ PASS    ] battleship::duel_tests::test_claim_timeout_after_refund_stalled_aborts_not_active
[ PASS    ] battleship::game_tests::test_accept_with_max_fee_charges_ten_percent
[ PASS    ] battleship::coinflip_tests::test_accept_with_max_fee_charges_ten_percent
[ PASS    ] battleship::duel_tests::test_claim_timeout_between_collect_and_pay_aborts_not_expired
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_by_invitee_resolves
[ PASS    ] battleship::duel_tests::test_claim_timeout_by_the_pending_player_still_pays_the_rival
[ PASS    ] battleship::duel_tests::test_claim_timeout_by_third_party_pays_the_rival_not_the_caller
[ PASS    ] battleship::game_tests::test_accept_with_random_reaches_both_outcomes
[ PASS    ] battleship::game_tests::test_accept_with_random_resolves_and_conserves_funds
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_maps_draw_to_the_players_per_seed
[ PASS    ] battleship::game_tests::test_accept_with_zero_fee_pays_whole_pot
[ PASS    ] battleship::duel_tests::test_claim_timeout_pays_acceptor_when_creator_pending
[ PASS    ] battleship::game_tests::test_cancel_by_other_on_cancelled_game_reports_not_creator
[ PASS    ] battleship::game_tests::test_cancel_invite_game_by_creator
[ PASS    ] battleship::game_tests::test_cancel_refunds_full_stake_and_emits_event
[ PASS    ] battleship::game_tests::test_cancel_refunds_regardless_of_versions
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_reaches_both_outcomes
[ PASS    ] battleship::game_tests::test_cancel_rejects_cancelled_game
[ PASS    ] battleship::duel_tests::test_claim_timeout_pays_creator_when_acceptor_pending
[ PASS    ] battleship::game_tests::test_cancel_rejects_invitee
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_both_pending
[ PASS    ] battleship::game_tests::test_cancel_rejects_other_address
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_resolves_and_conserves_funds
[ PASS    ] battleship::game_tests::test_cancel_rejects_rejected_game
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_broken_stake
[ PASS    ] battleship::coinflip_tests::test_accept_with_zero_fee_pays_whole_pot
[ PASS    ] battleship::game_tests::test_cancel_rejects_resolved_game
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_clockless_duel
[ PASS    ] battleship::game_tests::test_create_accepts_bet_equal_to_max_bet
[ PASS    ] battleship::coinflip_tests::test_cancel_and_reject_refund_coinflips_regardless_of_versions
[ PASS    ] battleship::game_tests::test_create_accepts_bet_equal_to_min_bet
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_duel_of_older_version
[ PASS    ] battleship::game_tests::test_create_copies_fee_rate_at_creation
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_expired_duel
[ PASS    ] battleship::coinflip_tests::test_cancel_and_reject_work_on_coinflip_duels
[ PASS    ] battleship::game_tests::test_create_invite_game_stores_opponent
[ PASS    ] battleship::coinflip_tests::test_create_accepts_bet_equal_to_max_bet
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_not_active
[ PASS    ] battleship::game_tests::test_create_open_game_stores_fields_and_emits_event
[ PASS    ] battleship::coinflip_tests::test_create_accepts_bet_equal_to_min_bet
[ PASS    ] battleship::game_tests::test_create_rejects_bet_above_max
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_one_ms_before_deadline
[ PASS    ] battleship::game_tests::test_create_rejects_bet_below_min
[ PASS    ] battleship::coinflip_tests::test_create_copies_fee_rate_at_creation
[ PASS    ] battleship::game_tests::test_create_rejects_house_with_wrong_version
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_one_ms_before_deadline_when_acceptor_pending
[ PASS    ] battleship::game_tests::test_create_rejects_self_invite
[ PASS    ] battleship::coinflip_tests::test_create_invite_duel
[ PASS    ] battleship::game_tests::test_create_reports_bet_error_before_self_invite
[ PASS    ] battleship::coinflip_tests::test_create_makes_clockless_pending_duel_and_emits_event
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_other_house
[ PASS    ] battleship::coinflip_tests::test_create_rejects_bet_above_max
[ PASS    ] battleship::coinflip_tests::test_create_rejects_bet_below_min
[ PASS    ] battleship::game_tests::test_fees_from_two_games_accumulate_and_withdraw_exactly
[ PASS    ] battleship::coinflip_tests::test_create_rejects_house_with_wrong_version
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_resolved_duel
[ PASS    ] battleship::coinflip_tests::test_create_rejects_self_invite
[ PASS    ] battleship::game_tests::test_games_of_same_creator_are_independent
[ PASS    ] battleship::game_tests::test_reject_by_other_on_cancelled_invite_reports_not_invited
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_timed_out_duel
[ PASS    ] battleship::coinflip_tests::test_fees_from_coinflip_and_legacy_game_accumulate_in_same_house
[ PASS    ] battleship::game_tests::test_reject_refunds_creator_and_emits_event
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_both_pending_before_broken_stake
[ PASS    ] battleship::game_tests::test_reject_refunds_regardless_of_versions
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_house_version_first
[ PASS    ] battleship::coinflip_tests::test_fees_from_two_coinflips_accumulate_and_withdraw_exactly
[ PASS    ] battleship::game_tests::test_reject_rejects_cancelled_game
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_no_clock_before_version_mismatch
[ PASS    ] battleship::game_tests::test_reject_rejects_creator
[ PASS    ] battleship::game_tests::test_reject_rejects_open_game
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_not_expired_before_both_pending
[ PASS    ] battleship::game_tests::test_reject_rejects_other_address
[ PASS    ] battleship::game_tests::test_reject_rejects_resolved_game
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_version_mismatch_before_wrong_house
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_wrong_house_before_not_expired
[ PASS    ] battleship::duel_tests::test_claim_timeout_still_succeeds_after_grace
[ PASS    ] battleship::duel_tests::test_claim_timeout_stores_timed_out_state_and_event
[ PASS    ] battleship::duel_tests::test_claim_timeout_succeeds_at_deadline
[ PASS    ] battleship::duel_tests::test_clock_helper_sets_exact_timestamp_with_sender_change
[ PASS    ] battleship::duel_tests::test_collect_aborts_in_fee_collection_with_house_of_other_version
[ PASS    ] battleship::duel_tests::test_collect_by_player_out_of_turn_succeeds
[ PASS    ] battleship::duel_tests::test_collect_passes_one_ms_before_deadline
[ PASS    ] battleship::duel_tests::test_collect_rejects_after_deadline
[ PASS    ] battleship::duel_tests::test_collect_rejects_at_deadline
[ PASS    ] battleship::duel_tests::test_collect_rejects_broken_stake
[ PASS    ] battleship::duel_tests::test_collect_rejects_clockless_duel
[ PASS    ] battleship::duel_tests::test_collect_rejects_duel_of_older_version
[ PASS    ] battleship::duel_tests::test_collect_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_collect_rejects_invitee_that_did_not_accept
[ PASS    ] battleship::duel_tests::test_collect_rejects_not_active
[ PASS    ] battleship::duel_tests::test_collect_rejects_other_house
[ PASS    ] battleship::duel_tests::test_collect_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_collect_rejects_third_party
[ PASS    ] battleship::duel_tests::test_collect_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_collect_reports_deadline_before_version
[ PASS    ] battleship::duel_tests::test_collect_reports_house_before_broken_stake
[ PASS    ] battleship::duel_tests::test_collect_reports_not_active_before_not_player
[ PASS    ] battleship::duel_tests::test_collect_reports_not_player_before_deadline
[ PASS    ] battleship::duel_tests::test_collect_reports_version_mismatch_before_wrong_house
[ PASS    ] battleship::duel_tests::test_collect_reports_version_mismatch_for_house_of_newer_version
[ PASS    ] battleship::duel_tests::test_collect_then_pay_resolves_by_play_and_conserves_funds
[ PASS    ] battleship::duel_tests::test_create_accepts_bet_equal_to_max_bet
[ PASS    ] battleship::duel_tests::test_create_accepts_bet_equal_to_min_bet
[ PASS    ] battleship::duel_tests::test_create_copies_fee_rate_and_turn_ms
[ PASS    ] battleship::duel_tests::test_create_invite_duel_stores_opponent
[ PASS    ] battleship::duel_tests::test_create_open_duel_stores_fields_and_emits_event
[ PASS    ] battleship::duel_tests::test_create_rejects_bet_above_max
[ PASS    ] battleship::duel_tests::test_create_rejects_bet_below_min
[ PASS    ] battleship::duel_tests::test_create_rejects_control_255
[ PASS    ] battleship::duel_tests::test_create_rejects_house_with_wrong_version
[ PASS    ] battleship::duel_tests::test_create_rejects_invalid_control
[ PASS    ] battleship::duel_tests::test_create_rejects_self_invite
[ PASS    ] battleship::duel_tests::test_create_reports_bet_error_before_self_invite
[ PASS    ] battleship::duel_tests::test_create_reports_bet_too_high_before_self_invite
[ PASS    ] battleship::duel_tests::test_create_reports_self_invite_before_control
[ PASS    ] battleship::duel_tests::test_create_reports_version_before_bet
[ PASS    ] battleship::duel_tests::test_create_sets_turn_ms_for_each_control
[ PASS    ] battleship::duel_tests::test_duels_of_different_games_are_independent
[ PASS    ] battleship::duel_tests::test_duels_of_same_creator_are_independent
[ PASS    ] battleship::duel_tests::test_fee_is_charged_only_when_resolving
[ PASS    ] battleship::duel_tests::test_fee_is_floor_of_pot_times_rate
[ PASS    ] battleship::duel_tests::test_fee_is_floor_of_pot_times_rate_when_settling_by_play
[ PASS    ] battleship::duel_tests::test_fee_rate_copied_at_creation_is_the_one_charged
[ PASS    ] battleship::duel_tests::test_fee_with_max_bet_and_max_fee_does_not_overflow
[ PASS    ] battleship::duel_tests::test_fee_with_max_bet_and_max_fee_does_not_overflow_when_settling_by_play
[ PASS    ] battleship::duel_tests::test_fees_from_duel_and_game_accumulate_in_same_house
[ PASS    ] battleship::duel_tests::test_pay_pays_acceptor_when_index_is_one
[ PASS    ] battleship::duel_tests::test_pay_pays_creator_when_index_is_zero
[ PASS    ] battleship::duel_tests::test_pay_rejects_bad_winner_index
[ PASS    ] battleship::duel_tests::test_pay_rejects_collected_of_other_duel
[ PASS    ] battleship::duel_tests::test_pay_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_pay_rejects_not_active
[ PASS    ] battleship::duel_tests::test_pay_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_pay_reports_not_active_before_bad_winner_index
[ PASS    ] battleship::duel_tests::test_pay_reports_wrong_duel_before_not_active
[ PASS    ] battleship::duel_tests::test_record_move_passes_one_ms_before_deadline
[ PASS    ] battleship::duel_tests::test_record_move_phase_close_resets_deadline_even_if_closer_moves_next
[ PASS    ] battleship::duel_tests::test_record_move_rejects_after_deadline
[ PASS    ] battleship::duel_tests::test_record_move_rejects_at_deadline
[ PASS    ] battleship::duel_tests::test_record_move_rejects_clockless_duel
[ PASS    ] battleship::duel_tests::test_record_move_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_above_three
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_both_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_other_than_rem_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_other_than_rem_when_rem_is_creator
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_zero_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_zero_or_above_three
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_zero_when_closing_a_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_not_active
[ PASS    ] battleship::duel_tests::test_record_move_rejects_player_outside_to_move
[ PASS    ] battleship::duel_tests::test_record_move_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_record_move_rejects_second_commit_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_third_party
[ PASS    ] battleship::duel_tests::test_record_move_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_record_move_reports_deadline_before_mask
[ PASS    ] battleship::duel_tests::test_record_move_reports_deadline_before_phase_mismatch
[ PASS    ] battleship::duel_tests::test_record_move_reports_not_active_before_not_player
[ PASS    ] battleship::duel_tests::test_record_move_reports_not_player_before_not_your_turn
[ PASS    ] battleship::duel_tests::test_record_move_reports_not_your_turn_before_deadline
[ PASS    ] battleship::duel_tests::test_record_move_same_player_continuing_also_resets_deadline
[ PASS    ] battleship::duel_tests::test_record_move_simultaneous_phase_first_a_keeps_deadline
[ PASS    ] battleship::duel_tests::test_record_move_simultaneous_phase_first_b_keeps_deadline
[ PASS    ] battleship::duel_tests::test_record_move_turn_handoff_resets_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_both_pending_rejects_one_ms_before_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_both_pending_succeeds_after_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_by_third_party_pays_only_the_players
[ PASS    ] battleship::duel_tests::test_refund_stalled_charges_no_fee
[ PASS    ] battleship::duel_tests::test_refund_stalled_one_pending_rejects_one_ms_before_grace
[ PASS    ] battleship::duel_tests::test_refund_stalled_one_pending_succeeds_at_deadline_plus_grace
[ PASS    ] battleship::duel_tests::test_refund_stalled_pays_the_rest_of_the_stake_to_the_acceptor
[ PASS    ] battleship::duel_tests::test_refund_stalled_refunds_both_after_grace_with_one_pending
[ PASS    ] battleship::duel_tests::test_refund_stalled_refunds_both_when_both_pending_at_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_both_pending_before_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_clockless_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_not_active
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_one_pending_before_grace
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_works_with_house_of_other_version
[ PASS    ] battleship::duel_tests::test_reject_by_other_on_cancelled_invite_reports_not_invited
[ PASS    ] battleship::duel_tests::test_reject_refunds_creator_and_emits_event
[ PASS    ] battleship::duel_tests::test_reject_refunds_regardless_of_versions
[ PASS    ] battleship::duel_tests::test_reject_rejects_cancelled_duel
[ PASS    ] battleship::duel_tests::test_reject_rejects_creator
[ PASS    ] battleship::duel_tests::test_reject_rejects_open_duel
[ PASS    ] battleship::duel_tests::test_reject_rejects_other_address
[ PASS    ] battleship::duel_tests::test_simultaneous_phase_then_turns_then_claim_timeout
[ PASS    ] battleship::duel_tests::test_stake_is_two_bets_after_activate
[ PASS    ] battleship::duel_tests::test_surrender_out_of_turn_before_deadline_resolves
[ PASS    ] battleship::duel_tests::test_terminal_states_hold_no_stake
[ PASS    ] battleship::duel_tests::test_turn_based_game_runs_to_resolution_by_collect_and_pay
[ PASS    ] battleship::duel_tests::test_turn_ms_is_never_changed_by_record_move
Test result: OK. Total tests: 309; passed: 309; failed: 0
exit=0
$ cmp <repo>/contracts/Move.lock <scratchpad>/Move.lock.antes
exit=0
$ git -C <repo>/contracts diff --exit-code -- Move.lock Published.toml deployments/testnet.json
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && node --version && cd <repo>/contracts && node --test scripts/*.test.mjs
v26.13.0
✔ parsePublishOutput extrae IDs, versión, digest y timestamp del fixture real (4.466814ms)
✔ parsePublishOutput no depende de la posición en objectChanges (0.626494ms)
✔ parsePublishOutput rechaza una transacción que no terminó en success (0.69017ms)
✔ parsePublishOutput rechaza una salida sin objeto published (0.413739ms)
✔ parsePublishOutput rechaza dos Houses creadas (0.577406ms)
✔ parsePublishOutput rechaza una salida sin HouseCap (0.433233ms)
✔ parsePublishOutput rechaza una salida sin UpgradeCap (0.406018ms)
✔ parsePublishOutput rechaza una House de otro paquete (0.411991ms)
✔ parsePublishOutput rechaza una House no compartida (0.531712ms)
✔ parseDryRunOutput sobre el fixture real: ok, gas estimado y los cuatro IDs (0.656826ms)
✔ parseDryRunOutput da ok = false si el status no es success o falta un objeto (0.518475ms)
✔ buildDeployment arma los 14 campos en orden y validateDeployment lo acepta (7.600345ms)
✔ SEG-3: ningún valor del json armado es una dirección de cuenta del fixture (1.224987ms)
✔ validateDeployment: falta schemaVersion (0.408274ms)
✔ validateDeployment: falta network (0.345828ms)
✔ validateDeployment: falta chainId (0.285646ms)
✔ validateDeployment: falta packageId (0.290995ms)
✔ validateDeployment: falta originalPackageId (0.269998ms)
✔ validateDeployment: falta packageVersion (0.289611ms)
✔ validateDeployment: falta upgradeCapId (0.314743ms)
✔ validateDeployment: falta houseId (0.262171ms)
✔ validateDeployment: falta houseCapId (0.245963ms)
✔ validateDeployment: falta publishTxDigest (0.296198ms)
✔ validateDeployment: falta publishTimestamp (0.243795ms)
✔ validateDeployment: falta sourceCommit (0.176064ms)
✔ validateDeployment: falta suiCliVersion (0.205917ms)
✔ validateDeployment: falta frameworkRev (0.228936ms)
✔ validateDeployment rechaza: clave desconocida (0.564455ms)
✔ validateDeployment rechaza: ID corto (0.32562ms)
✔ validateDeployment rechaza: ID en mayúsculas (0.292629ms)
✔ validateDeployment rechaza: testnet con chain id ajeno (1.252431ms)
✔ validateDeployment rechaza: localnet con el chain id de testnet (0.276754ms)
✔ validateDeployment rechaza: localnet con el chain id de mainnet (0.238766ms)
✔ validateDeployment rechaza: sourceCommit null en testnet (0.235135ms)
✔ validateDeployment rechaza: network mainnet (0.270583ms)
✔ validateDeployment rechaza: publishTimestamp sin milisegundos (0.256702ms)
✔ validateDeployment rechaza: publishTimestamp sin Z (0.254769ms)
✔ validateDeployment: opcional registrado ausente es válido y con formato malo es error (0.752748ms)
✔ parsePublishedToml lee cada campo del fixture real (1.211184ms)
✔ parsePublishedToml rechaza una línea inesperada con su número (0.487791ms)
✔ parsePublishedToml rechaza: clave desconocida, con su número de línea (0.651166ms)
✔ parsePublishedToml rechaza: clave duplicada, con su número de línea (0.242647ms)
✔ parsePublishedToml rechaza: sección duplicada, con su número de línea (0.246153ms)
✔ parsePublishedToml rechaza: sección incompleta, con su número de línea (0.269285ms)
✔ parsePublishedToml rechaza: build-config que no es tabla en línea, con su número de línea (0.257828ms)
✔ parsePublishedToml rechaza: entero mal formado, con su número de línea (0.21397ms)
✔ parsePublishedToml rechaza: texto sin comillas, con su número de línea (0.207672ms)
✔ checkConsistency: igual ⇒ [] y cada campo distinto ⇒ una diferencia (0.927062ms)
✔ readFrameworkRev lee el rev de [pinned.testnet.Sui] del Move.lock del repo (0.510894ms)
✔ redactAddresses oculta direcciones y deja intactos digests y texto sin hex (0.330757ms)
✔ normalizeId rellena, pasa a minúsculas y rechaza lo que no es hex (0.280117ms)
✔ parseUpgradeOutput_with_the_test_upgrade_shape: ID nuevo, versión, digest, timestamp y UpgradeCap del upgrade real (0.582242ms)
✔ parseUpgradeOutput_with_the_test_upgrade_shape no depende de la posición en objectChanges ni devuelve cuentas (0.819649ms)
✔ parseUpgradeOutput rechaza lo que no es un upgrade registrable (sin success, sin published, dos, sin UpgradeCap mutado) (2.147601ms)
✔ parseUpgradeOutput rechaza la salida de una publicación (versión 1 y sin UpgradeCap mutado) (0.364338ms)
✔ parseUpgradeDryRunOutput_with_the_test_upgrade_shape: ok, gas estimado y los IDs simulados (1.020103ms)
✔ parseTypeOriginsOutput (fixture real de object --json): 24 tipos con IDs a 64 hex, house y game en el original (1.616964ms)
✔ parseTypeOriginsOutput: ordenado por (módulo, nombre) con texto plano y determinista (dos corridas, mismo resultado) (2.08869ms)
✔ parseTypeOriginsOutput: un ID no normalizado (corto, mayúsculas) se normaliza a 0x + 64 hex (0.667568ms)
✔ parseTypeOriginsOutput: tabla vacía, ausente, entrada mal formada, par repetido, paquete o versión ajenos ⇒ mensaje claro (1.682148ms)
✔ parseTypeOriginsOutput: dos tipos del mismo módulo con definingId distintos se conservan (S-2) (0.705314ms)
✔ buildUpgradeDeployment: el upgrade real sobre el despliegue base da exactamente el json de la fixture (1.819849ms)
✔ buildUpgradeDeployment: solo cambian los campos de "versión vigente"; la publicación original no se toca (0.35821ms)
✔ SEG-3: el json del upgrade no trae ninguna dirección de cuenta de la salida de la CLI (0.625805ms)
✔ buildUpgradeDeployment: un segundo upgrade (v2 → v3) suma una entrada y reemplaza typeOrigins (1.865493ms)
✔ buildUpgradeDeployment: versión que no es la siguiente (p. ej. registrar dos veces el mismo upgrade) o UpgradeCap ajeno ⇒ error (0.688473ms)
✔ validateDeployment acepta el testnet.json actual (sin upgrades ni typeOrigins, packageVersion 1) y el json real del upgrade (1.313349ms)
✔ validateDeployment: con packageVersion > 1, upgrades y typeOrigins son obligatorios (1.360648ms)
✔ validateDeployment rechaza upgrades mal formado (4.250516ms)
✔ validateDeployment rechaza typeOrigins mal formado (1.620581ms)
✔ validateDeployment: un par (módulo, nombre) repetido rechaza; dos entradas del mismo módulo con definingId distintos se aceptan (S-2) (1.275197ms)
✔ validateDeployment: un definingId ajeno, o un tipo de house/game con otro ID, rechaza (3.383971ms)
✔ validateDeployment: upgrades no consecutivo, último packageId ≠ packageId o última versión ≠ packageVersion rechazan (1.947618ms)
✔ checkConsistency_with_the_test_upgrade_shape: Published.toml de un upgrade (versión 2) coincide; el viejo no (0.473833ms)
✔ parsePubfile_with_the_test_upgrade_shape: el pubfile efímero antes y después de test-upgrade (1.625972ms)
✔ parsePubfile rechaza una entrada incompleta o una línea que no entiende, con su número (1.111205ms)
✔ runSui invoca sin shell, con n por stdin, maxBuffer de 64 MiB, cwd contracts/ y el SUI_CONFIG_DIR validado (6.833552ms)
✔ runSui invoca cada vector permitido (5.338906ms)
✔ runSui rechaza sin invocar todo vector fuera de la lista blanca (1.703539ms)
✔ allowlist (#73): los vectores de upgrade y object se aceptan; un vector parecido se rechaza (2.389144ms)
✔ upgradeCliArgs: testnet = upgrade, localnet = test-upgrade con el pubfile; con y sin dry run; siempre dentro de la lista blanca (0.620979ms)
✔ runSui no invoca sin un configDir validado (0.436694ms)
✔ publishCliArgs: ambas redes, con y sin dry run, siempre dentro de la lista blanca (0.498005ms)
✔ runGit solo admite status --porcelain y rev-parse HEAD, sin shell y en contracts/ (0.743269ms)
✔ parseCliArgs: subcomandos y opciones válidos (2.221256ms)
✔ parseCliArgs rechaza subcomando inválido, opción desconocida o ajena al subcomando y --yes/--force/-y (1.776419ms)
✔ main: uso inválido ⇒ exit 2; guarda de argumentos ⇒ exit 1 (sin invocar la CLI) (3.234722ms)
✔ main: --out con --network testnet ⇒ exit 1 sin leer la config ni invocar la CLI (1.221032ms)
✔ main: con un Node que no es el de .nvmrc ⇒ exit 1 y el mensaje, antes de los argumentos, la config y la CLI (1.099206ms)
✔ checkNodeVersion: el major de Node debe ser el de .nvmrc (1.700516ms)
✔ checkNodeVersion: el .nvmrc real del repo acepta el Node que corre los tests (la CI usa .nvmrc) (0.363784ms)
✔ isEntryPoint: import.meta.main si es boolean; si no, realpath de argv[1] contra el del módulo (0.640146ms)
✔ checkPublishArgs: red válida y --pubfile-path obligatorio en localnet y prohibido en testnet (0.446521ms)
✔ checkPublishArgs y checkOutArg: --out prohibido en testnet (también vacío) y admitido en localnet (0.445037ms)
✔ checkConfigDirGuard rechaza config ausente, relativa, inexistente, sin client.yaml o dentro de ~/.sui (1.356946ms)
✔ checkConfigDirGuard acepta una config propia y devuelve su realpath (0.328082ms)
✔ checkConfigDirGuard: una excepción de fs ⇒ SUI_CONFIG_DIR inválido con solo su código, sin ruta ni mensaje original (1.121832ms)
✔ checkNetworkGuard: env activo distinto ⇒ error sin consultar el chain id (0.382671ms)
✔ checkNetworkGuard: chain id según la red (0.600302ms)
✔ readCliJson y chainIdFromCli leen la salida --json de active-env y chain-identifier (0.809279ms)
✔ redactConfigDir: realpath y valor original ⇒ <SUI_CONFIG_DIR>, la ruta más larga primero, sin tocar el resto (0.497716ms)
✔ readCliJson, formatCliFailure e interpretCliRun: el stderr de la CLI sale sin la ruta de la config ni direcciones (1.275285ms)
✔ checkCliVersion compara con SUI_VERSION/SUI_COMMIT de ci.yml (1.143783ms)
✔ checkTestnetPreconditions: árbol sucio, json o entrada existentes ⇒ error (1.589642ms)
✔ checkLockUnchanged: testnet distinto ⇒ error; localnet distinto ⇒ aviso; igual ⇒ ok (0.31062ms)
✔ confirmación: solo en testnet sin dry run; sin TTY o sin "testnet" aborta (0.502477ms)
✔ confirmación: ninguna variable de entorno la omite (0.456587ms)
✔ resolveRecordMeta: usa meta.json si existe (0.395859ms)
✔ resolveRecordMeta: sin meta.json exige los flags (0.483758ms)
✔ resolveRecordMeta: red o chain id incoherentes con --network ⇒ error (0.377099ms)
✔ checkDeployments: sin archivos ni Published.toml ⇒ 0 despliegues (0.430377ms)
✔ checkDeployments: localnet válido sin entrada en Published.toml (1.738279ms)
✔ checkDeployments: testnet sin Published.toml ⇒ error (1.37922ms)
✔ checkDeployments: entrada de Published.toml sin json ⇒ error (0.302176ms)
✔ checkDeployments: nombre de archivo distinto de network ⇒ error (0.37527ms)
✔ checkDeployments: json inválido ⇒ error (0.576913ms)
✔ checkDeployments: testnet coherente con su [published.testnet]; una diferencia ⇒ error (1.132493ms)
✔ checkDeployments: json que no es un objeto ⇒ error legible, sin TypeError (H3) (0.442604ms)
✔ checkDeployments: Published.toml con formato inválido ⇒ error con su línea (0.254334ms)
✔ fixtures/localnet.deployment.json = buildDeployment del fixture con los valores fijos (0.3181ms)
✔ formatSummary: los 14 campos y el siguiente paso con el prefijo guardado, sin direcciones de cuentas (1.431758ms)
✔ formatSummary (m-2): en testnet las dos líneas de comando se pegan tal cual (bash -n, sin ejecutar) (11.947024ms)
✔ formatCliFailure: digest de stderr, stderr redactado con y sin 0x y consejo fijo tras publicar (0.380252ms)
✔ formatCliFailure: sin publicación real (dry run, record) no aconseja buscar el digest; sin dir no lo nombra (0.319736ms)
✔ formatCliFailure (H-1): estado ≠ 0 con el digest solo en stdout ⇒ solo la línea del digest y el motivo (0.564153ms)
✔ formatCliFailure (H-1): digests distintos en stderr y stdout ⇒ gana el de stderr (0.293817ms)
✔ formatCliFailure (H-1): estado ≠ 0 sin digest ⇒ sin línea Digest, con la línea del motivo (0.245814ms)
✔ interpretCliRun (H-1): estado 0 con stdout no JSON ⇒ no se mira el stdout (ni digest ni motivo) (0.511239ms)
✔ formatPostPublishFailure: directorio temporal, digest y receta de record, sin direcciones (H2) (0.370925ms)
✔ interpretCliRun: estado ≠ 0, stdout que no parsea o forma inválida ⇒ solo la ruta, nunca el stdout (0.771451ms)
✔ interpretCliRun: salida real ⇒ el resultado del parser (0.525662ms)
✔ parseCliArgs: upgrade, record --upgrade y las combinaciones inválidas (2.10432ms)
✔ checkPublishArgs con command upgrade: mismas reglas de red, --pubfile-path y --out, con el mensaje de la Receta U (0.706974ms)
✔ main (#73): flags solo-localnet en testnet, pubfile ausente en localnet y record --upgrade sin --type-origins ⇒ exit 1; --type-origins sin --upgrade ⇒ exit 2 (6.589737ms)
✔ main (#73): upgrade en testnet, con o sin --dry-run, sin SUI_CONFIG_DIR sale con 1 en la guarda de config, antes de cualquier CLI (1.877928ms)
✔ checkConfirmation: el verbo de la acción cambia el mensaje, no la regla (sin TTY o sin "testnet" aborta) (0.531033ms)
✔ formatCliFailure con retryAdvice propio: el consejo del upgrade reemplaza al de la publicación (0.217715ms)
✔ checkUpgradeBase: sin json base, inválido o de otra red ⇒ error claro (el upgrade no inventa ni publica) (2.40905ms)
✔ checkUpgradePreconditions: testnet exige árbol limpio, [published.testnet] y un json base coherente con él (1.540347ms)
✔ checkPubfileGuard (Receta U): source.local = contracts/ sigue; otra ruta aborta con el mensaje de la receta y sin editar nada (2.582281ms)
✔ checkPubfileGuard: el pubfile tiene que ser el del despliegue base (otra génesis o un upgrade que el json no registró) (0.762053ms)
✔ checkUpgradeChain: el json base y el pubfile son de la cadena del env activo (0.418387ms)
✔ parseUpgradeRaw: el upgrade real se interpreta; un error de la CLI o una salida sin cambio de paquete ("digest inexistente") fallan claro (2.380972ms)
✔ formatUpgradeSummary y formatPostUpgradeFailure: IDs y digests públicos, los pasos que siguen y ninguna dirección de cuenta (0.869197ms)
✖ upgrade en localnet, variante A (--out): escribe solo ahí el json de la fixture, con los vectores previstos y nada prohibido (8.665764ms)
✔ upgrade en localnet, variante B (sin --out): reescribe contracts/deployments/localnet.json con upgrades y typeOrigins (6.243429ms)
✔ upgrade en localnet con árbol sucio: sourceCommit null (como publish); los campos base se conservan y solo cambia la versión vigente (4.292677ms)
✔ upgrade en localnet con --dry-run: dry run ok, sin upgrade real, sin json y sin confirmación (1.573879ms)
✔ upgrade: sin deployments/<red>.json base aborta con el mensaje claro y sin invocar sui (1.210856ms)
✔ upgrade: un json base que no es JSON válido o es inválido aborta sin invocar sui (0.991807ms)
✔ upgrade (Receta U): con un pubfile cuyo source.local apunta a otra ruta aborta con el mensaje de la receta y sin invocar sui (2.882564ms)
✔ upgrade: un pubfile ya avanzado (el json no registró el upgrade) o de otra génesis aborta antes de pagar gas (1.764303ms)
✔ upgrade: el despliegue base de otra cadena, o un env activo que no es --network, aborta antes del dry run y del upgrade (2.27288ms)
✔ upgrade: la guarda de config rechaza una config ausente o dentro de ~/.sui antes de leer nada o invocar la CLI (0.928144ms)
✔ upgrade: una CLI de otra versión que ci.yml es solo un aviso en localnet y error en testnet (2.972055ms)
✔ upgrade: un dry run con otra versión (el json base no es el estado de la cadena) o un error de compatibilidad ⇒ STOP, nunca --skip-verify-compatibility (3.736595ms)
✔ upgrade: una CLI que falla muestra el stderr sin direcciones ni la ruta de la config, con el consejo del upgrade, y no escribe el json (1.623549ms)
✔ upgrade: si falla la lectura de la tabla de orígenes después del upgrade, el mensaje dice que ya se ejecutó y cómo rearmar con record --upgrade (2.907898ms)
✔ upgrade: el UpgradeCap que avanzó la transacción real tiene que ser el del json base (si no, no se registra) (2.097679ms)
✖ upgrade en testnet con TTY y "testnet": dry run → confirmación → upgrade → lectura de orígenes → json coherente con Published.toml (1.039591ms)
✖ upgrade en testnet: la transacción real va siempre después de la confirmación; sin TTY o con otra respuesta no se envía (1.397882ms)
✖ upgrade en testnet con --dry-run: no pide confirmación, no envía el upgrade real y no escribe nada (0.955259ms)
✔ upgrade en testnet: árbol sucio, sin testnet.json, sin [published.testnet] o un json que no coincide con Published.toml abortan sin invocar sui (1.585688ms)
✔ upgrade en testnet: los flags solo-localnet (--out, --pubfile-path) se rechazan antes de cualquier cosa (0.639353ms)
✖ upgrade en testnet: si Published.toml no cambió como se espera, el json NO se escribe y el mensaje dice STOP, el digest y record --upgrade (1.366256ms)
✖ upgrade en testnet: un dry run que cambia Move.lock es error (repin pendiente, H13) y no se envía el upgrade (1.032491ms)
✖ upgrade en testnet: un error del dry run (p. ej. compatibilidad) corta antes de la confirmación y del upgrade (1.110769ms)
✔ record --upgrade rearma offline el mismo json que escribió upgrade, sin invocar sui, git ni la red (0.863891ms)
✔ record --upgrade: el json es idéntico al de upgrade con los mismos datos (variante A y record) (2.721522ms)
✔ record --upgrade usa el meta.json que dejó upgrade junto a la salida cruda (como record), sin los cuatro flags (1.040298ms)
✔ record --upgrade: argumentos faltantes, base ausente, salida de error de la CLI o sin cambio de paquete ("digest inexistente") fallan claro y sin escribir (5.233758ms)
✔ record --upgrade en testnet: solo escribe si el json coincide con el Published.toml ya existente; si no, STOP sin registrar (1.975686ms)
✔ ningún test ni código de upgrade llega a la CLI real: spawn siempre inyectado y SUI_BIN inexistente en los tests de main (1.979454ms)
ℹ tests 173
ℹ suites 0
ℹ pass 166
ℹ fail 7
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 321.491809

✖ failing tests:

test at scripts/publish.test.mjs:1450:1
✖ upgrade en localnet, variante A (--out): escribe solo ahí el json de la fixture, con los vectores previstos y nada prohibido (8.665764ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
  + actual - expected
  
  + [
  +   'la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)'
  + ]
  - []
  
      at TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1479:10)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: [ 'la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)' ],
    expected: [],
    operator: 'deepStrictEqual',
    diff: 'simple'
  }

test at scripts/publish.test.mjs:1671:1
✖ upgrade en testnet con TTY y "testnet": dry run → confirmación → upgrade → lectura de orígenes → json coherente con Published.toml (1.039591ms)
  Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)
      at checkCliVersion (file://<repo>/contracts/scripts/publish.mjs:433:36)
      at commandUpgrade (file://<repo>/contracts/scripts/publish.mjs:1143:50)
      at TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1673:9)
      at Test.runInAsyncScope (node:async_hooks:226:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7)

test at scripts/publish.test.mjs:1690:1
✖ upgrade en testnet: la transacción real va siempre después de la confirmación; sin TTY o con otra respuesta no se envía (1.397882ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /^Error: hacer el upgrade en testnet exige una terminal interactiva \(sin TTY: abortado\)/. Input:
  
  'Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)'
  
      at async TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1692:3)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)
        at checkCliVersion (file://<repo>/contracts/scripts/publish.mjs:433:36)
        at commandUpgrade (file://<repo>/contracts/scripts/publish.mjs:1143:50)
        at file://<repo>/contracts/scripts/publish.test.mjs:1692:30
        at waitForActual (node:assert:601:21)
        at strict.rejects (node:assert:738:31)
        at TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1692:16)
        at Test.runInAsyncScope (node:async_hooks:226:14)
        at Test.run (node:internal/test_runner/test:1402:25)
        at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
        at Test.postRun (node:internal/test_runner/test:1542:19),
    expected: /^Error: hacer el upgrade en testnet exige una terminal interactiva \(sin TTY: abortado\)/,
    operator: 'rejects',
    diff: 'simple'
  }

test at scripts/publish.test.mjs:1720:1
✖ upgrade en testnet con --dry-run: no pide confirmación, no envía el upgrade real y no escribe nada (0.955259ms)
  Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)
      at checkCliVersion (file://<repo>/contracts/scripts/publish.mjs:433:36)
      at commandUpgrade (file://<repo>/contracts/scripts/publish.mjs:1143:50)
      at TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1722:9)
      at Test.runInAsyncScope (node:async_hooks:226:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7)

test at scripts/publish.test.mjs:1766:1
✖ upgrade en testnet: si Published.toml no cambió como se espera, el json NO se escribe y el mensaje dice STOP, el digest y record --upgrade (1.366256ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /el json armado no coincide con Published\.toml \(no se escribió el json\):\n {2}packageId .*\n {2}packageVersion \(2\) ≠ version/. Input:
  
  'la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)'
  
      at Object.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1772:14)
      at expectedException (node:assert:547:17)
      at expectsError (node:assert:672:21)
      at strict.rejects (node:assert:738:3)
      at async TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1769:3)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 'la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)',
    expected: /el json armado no coincide con Published\.toml \(no se escribió el json\):\n {2}packageId .*\n {2}packageVersion \(2\) ≠ version/,
    operator: 'match',
    diff: 'simple'
  }

test at scripts/publish.test.mjs:1806:1
✖ upgrade en testnet: un dry run que cambia Move.lock es error (repin pendiente, H13) y no se envía el upgrade (1.032491ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /repin pendiente \(H13\)/. Input:
  
  'Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)'
  
      at async TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1817:3)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)
        at checkCliVersion (file://<repo>/contracts/scripts/publish.mjs:433:36)
        at commandUpgrade (file://<repo>/contracts/scripts/publish.mjs:1143:50)
        at file://<repo>/contracts/scripts/publish.test.mjs:1817:30
        at waitForActual (node:assert:601:21)
        at strict.rejects (node:assert:738:31)
        at TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1817:16)
        at Test.runInAsyncScope (node:async_hooks:226:14)
        at Test.run (node:internal/test_runner/test:1402:25)
        at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
        at Test.postRun (node:internal/test_runner/test:1542:19),
    expected: /repin pendiente \(H13\)/,
    operator: 'rejects',
    diff: 'simple'
  }

test at scripts/publish.test.mjs:1822:1
✖ upgrade en testnet: un error del dry run (p. ej. compatibilidad) corta antes de la confirmación y del upgrade (1.110769ms)
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /nunca --skip-verify-compatibility/. Input:
  
  'Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)'
  
      at async TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1826:3)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: la CLI local (sui 1.86.0-dea419e6261a) no es la de ci.yml (sui 1.86.1-a303423c9359)
        at checkCliVersion (file://<repo>/contracts/scripts/publish.mjs:433:36)
        at commandUpgrade (file://<repo>/contracts/scripts/publish.mjs:1143:50)
        at file://<repo>/contracts/scripts/publish.test.mjs:1826:30
        at waitForActual (node:assert:601:21)
        at strict.rejects (node:assert:738:31)
        at TestContext.<anonymous> (file://<repo>/contracts/scripts/publish.test.mjs:1826:16)
        at Test.runInAsyncScope (node:async_hooks:226:14)
        at Test.run (node:internal/test_runner/test:1402:25)
        at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
        at Test.postRun (node:internal/test_runner/test:1542:19),
    expected: /nunca --skip-verify-compatibility/,
    operator: 'rejects',
    diff: 'simple'
  }
exit=1
$ sed -n 1050p <repo>/contracts/scripts/publish.test.mjs
const REAL_SUI_VERSION_OUTPUT = 'sui 1.86.0-dea419e6261a\n';
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo>/contracts && node scripts/publish.mjs check
1 despliegue(s) válidos y coherentes con Published.toml
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ git -C <repo> diff --exit-code
exit=0
$ bash -c test ! -e <scratchpad>/bc147-1861 && test ! -e <scratchpad>/bc147-1860 && mkdir <scratchpad>/bc147-1861 <scratchpad>/bc147-1860 && for d in bc147-1861 bc147-1860; do cp <repo>/contracts/Move.toml <repo>/contracts/Move.lock <repo>/contracts/Published.toml <scratchpad>/$d/ && cp -r <repo>/contracts/sources <scratchpad>/$d/sources; done && ls -R <scratchpad>/bc147-1861 <scratchpad>/bc147-1860
<scratchpad>/bc147-1860:
Move.lock
Move.toml
Published.toml
sources

<scratchpad>/bc147-1860/sources:
coinflip.move
duel.move
game.move
house.move

<scratchpad>/bc147-1861:
Move.lock
Move.toml
Published.toml
sources

<scratchpad>/bc147-1861/sources:
coinflip.move
duel.move
game.move
house.move
exit=0
$ du -sk <HOME real>/.move
229136	<HOME real>/.move
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && cd <scratchpad>/bc147-1861 && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 move build -e testnet
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.0 | cut -d' ' -f1)" = 9bec38407423c1470339f04a24cb17207489d03469be4d278421bea8800bbb80 && cd <scratchpad>/bc147-1860 && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.0 move build -e testnet
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
exit=0
$ du -sk <HOME real>/.move
229136	<HOME real>/.move
exit=0
$ bash -c cd <scratchpad>/bc147-1861 && sha256sum build/battleship/bytecode_modules/*.mv && wc -c build/battleship/bytecode_modules/*.mv
ad956b0b72d1b468f45f327c1b3c630a60cc17be92d7c4b947f4d2a1578b4e84  build/battleship/bytecode_modules/coinflip.mv
035b82c27ef7d951db6f3916a0412f48987e8a77b86bc5bb3b00d235565f2ad8  build/battleship/bytecode_modules/duel.mv
477c83e52942f83e88d6cbbf4d6087b6f32cd886b0d985a1fac740b939a7a9ab  build/battleship/bytecode_modules/game.mv
326b82e8323b96fceb7ddb0750230212d503cc8609fc66143796793ab132e17a  build/battleship/bytecode_modules/house.mv
 670 build/battleship/bytecode_modules/coinflip.mv
4818 build/battleship/bytecode_modules/duel.mv
2479 build/battleship/bytecode_modules/game.mv
1794 build/battleship/bytecode_modules/house.mv
9761 total
exit=0
$ bash -c cd <scratchpad>/bc147-1860 && sha256sum build/battleship/bytecode_modules/*.mv && wc -c build/battleship/bytecode_modules/*.mv
ad956b0b72d1b468f45f327c1b3c630a60cc17be92d7c4b947f4d2a1578b4e84  build/battleship/bytecode_modules/coinflip.mv
035b82c27ef7d951db6f3916a0412f48987e8a77b86bc5bb3b00d235565f2ad8  build/battleship/bytecode_modules/duel.mv
477c83e52942f83e88d6cbbf4d6087b6f32cd886b0d985a1fac740b939a7a9ab  build/battleship/bytecode_modules/game.mv
326b82e8323b96fceb7ddb0750230212d503cc8609fc66143796793ab132e17a  build/battleship/bytecode_modules/house.mv
 670 build/battleship/bytecode_modules/coinflip.mv
4818 build/battleship/bytecode_modules/duel.mv
2479 build/battleship/bytecode_modules/game.mv
1794 build/battleship/bytecode_modules/house.mv
9761 total
exit=0
$ cmp <scratchpad>/bc147-1861/Move.lock <scratchpad>/Move.lock.antes
exit=0
$ cmp <scratchpad>/bc147-1860/Move.lock <scratchpad>/Move.lock.antes
exit=0
$ cmp <scratchpad>/bc147-1861/Published.toml <scratchpad>/Published.toml.antes
exit=0
$ cmp <scratchpad>/bc147-1860/Published.toml <scratchpad>/Published.toml.antes
exit=0
$ bash -c cd <scratchpad> && for f in coinflip duel game house; do cmp bc147-1861/build/battleship/bytecode_modules/$f.mv bc147-1860/build/battleship/bytecode_modules/$f.mv; done
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ sed -n 1463,1469p <repo>/documents/REPORTES_MULTIGAME_146.md
| modulo   | sha256 old (CLI 1.84.0, PV 142) = sha256 c (CLI 1.86.0, PV 146)  | cmp       | veredicto |
|----------|------------------------------------------------------------------|-----------|-----------|
| coinflip | ad956b0b72d1b468f45f327c1b3c630a60cc17be92d7c4b947f4d2a1578b4e84 | exit 0    | IDENTICO  |
| duel     | 035b82c27ef7d951db6f3916a0412f48987e8a77b86bc5bb3b00d235565f2ad8 | exit 0    | IDENTICO  |
| game     | 477c83e52942f83e88d6cbbf4d6087b6f32cd886b0d985a1fac740b939a7a9ab | exit 0    | IDENTICO  |
| house    | 326b82e8323b96fceb7ddb0750230212d503cc8609fc66143796793ab132e17a | exit 0    | IDENTICO  |

exit=0
$ curl -fsS -X POST -H content-type: application/json -d {"query":"{ epoch { epochId protocolConfigs { protocolVersion } } }"} https://graphql.testnet.sui.io/graphql
{"data":{"epoch":{"epochId":1327,"protocolConfigs":{"protocolVersion":147}}}}exit=0
$ curl -fsS -X POST -H content-type: application/json -d {"query":"{ epoch { referenceGasPrice } }"} https://graphql.testnet.sui.io/graphql
{"data":{"epoch":{"referenceGasPrice":"1000"}}}exit=0
$ bash -c sed -nE 's/^const MAX_PROTOCOL_VERSION: u64 = ([0-9]+);.*/\1/p' <scratchpad>/lib147.rs | head -n 1
147
exit=0
$ /usr/bin/grep -n -A2 ^// Version 147 <scratchpad>/lib147.rs
460:// Version 147: Charge for type instantiations.
461-//              Charge the pre-execution charge to transactions with an early error.
462-
exit=0
$ jq -r [keys[] | tonumber] | max <scratchpad>/manifest147.json
146
exit=0
$ jq -r .["147"] <scratchpad>/manifest147.json
null
exit=0
$ jq -r .["146"].git_revision <scratchpad>/manifest147.json
2177079a531428cdd05fc726d1fe539ea82ca34c
exit=0
$ gh api repos/MystenLabs/sui/releases/tags/testnet-v1.86.1 --jq [.draft,.prerelease,.published_at]
[false,false,"2026-12-15T20:01:35Z"]
exit=0
$ gh api repos/MystenLabs/sui/releases/tags/testnet-v1.86.1 --jq .assets[] | select(.name=="sui-testnet-v1.86.1-ubuntu-x86_64.tgz") | [.name,.digest,.size]
["sui-testnet-v1.86.1-ubuntu-x86_64.tgz","sha256:9a632333709e0b61703e0cf63def76082ebec2b14dbc33aedf734107d41139f0",1156346639]
exit=0
$ gh api repos/MystenLabs/sui/releases?per_page=30 --jq [.[] | select(.tag_name | startswith("testnet-v")) | [.tag_name,.draft,.prerelease,.published_at]] | .[0:5]
[["testnet-v1.86.1",false,false,"2026-12-15T20:01:35Z"],["testnet-v1.86.0",false,false,"2026-12-08T19:19:11Z"],["testnet-v1.85.2",false,false,"2026-12-01T20:26:34Z"],["testnet-v1.85.1",false,false,"2026-11-24T22:28:43Z"],["testnet-v1.84.1",false,false,"2026-11-17T20:35:31Z"]]
exit=0
$ /usr/bin/grep -nE type_instantiation_charge_threshold|charge_pre_execution_on_early_error <scratchpad>/lib147.rs
898:    charge_pre_execution_on_early_error: bool,
1913:    type_instantiation_charge_threshold: Option<u64>,
2966:            type_instantiation_charge_threshold: None,
5242:                    cfg.type_instantiation_charge_threshold = Some(2);
5243:                    cfg.feature_flags.charge_pre_execution_on_early_error = true;
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && node --version && cd <repo> && npm ci
v26.13.0

added 293 packages, and audited 295 packages in 2m

67 packages are looking for funding
  run `npm fund` for details

13 vulnerabilities (10 moderate, 1 high, 2 critical)

To address issues that do not require attention, run:
  npm audit fix

To address all issues, run:
  npm audit fix --force

Run `npm audit` for details.
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit signatures
audited 292 packages in 13s

292 packages have verified registry signatures

143 packages have verified attestations
(use --json --include-attestations to view attestation details)

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit --omit=dev --audit-level=high
found 0 vulnerabilities
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit --json | jq -c .metadata.vulnerabilities
{"info":0,"low":0,"moderate":10,"high":1,"critical":2,"total":13}
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit --json | jq -r '.vulnerabilities | to_entries[] | [.key, .value.severity, (.value.isDirect|tostring), (.value.fixAvailable|tostring)] | @tsv' | sort -k2,2 -k1,1
cross-spawn	critical	false	true
vite	critical	true	{"name":"vite","version":"8.4.6","isSemVerMajor":false}
parse5	high	false	true
eslint	moderate	true	{"name":"eslint","version":"10.17.0","isSemVerMajor":false}
@eslint/config-array	moderate	false	true
minimatch	moderate	false	{"name":"typescript-eslint","version":"8.79.0","isSemVerMajor":false}
semver	moderate	false	true
typescript-eslint	moderate	true	{"name":"typescript-eslint","version":"8.79.0","isSemVerMajor":false}
@typescript-eslint/eslint-plugin	moderate	false	{"name":"typescript-eslint","version":"8.79.0","isSemVerMajor":false}
@typescript-eslint/parser	moderate	false	{"name":"typescript-eslint","version":"8.79.0","isSemVerMajor":false}
@typescript-eslint/typescript-estree	moderate	false	{"name":"typescript-eslint","version":"8.79.0","isSemVerMajor":false}
@typescript-eslint/type-utils	moderate	false	{"name":"typescript-eslint","version":"8.79.0","isSemVerMajor":false}
@typescript-eslint/utils	moderate	false	{"name":"typescript-eslint","version":"8.79.0","isSemVerMajor":false}
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit --json | jq -c '[.vulnerabilities | to_entries[] | select(.value.severity=="high") | {name:.key, via:[.value.via[] | if type=="object" then {title:.title,url:.url,range:.range} else . end]}]'
[{"name":"parse5","via":[{"title":"parse5: denial of service through incorrect low-surrogate pairing","url":"https://github.com/advisories/GHSA-wp8c-jm64-5g84","range":">=7.0.0 <8.1.1"}]}]
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm run lint -w app

> lint
> eslint . --max-warnings 0

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm run typecheck -w app

> typecheck
> tsc --noEmit -p tsconfig.json && tsc --noEmit -p tsconfig.node.json

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm test -w app

> test
> vitest run


 RUN  v5.0.5 <repo>/app


 Test Files  97 passed (97)
      Tests  2138 passed (2138)
   Start at  16:25:17
   Duration  62.10s (environment 56%, tests 16%, import 12%, setup 9%, transform 7%)

Environment  jsdom was created 97 times · 335.89s total, 56% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && VITE_SUI_NETWORK=testnet npm run build -w app

> build
> vite build

vite v8.3.5 building client environment for production...
transforming...
✓ 628 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.46 kB │ gzip:   0.29 kB
dist/assets/index-CJc1ZLwi.css    0.92 kB │ gzip:   0.45 kB
dist/assets/index-Bqk2BeEe.js   963.25 kB │ gzip: 290.45 kB

[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 526ms
exit=0
$ bash -c cd <repo>/app/dist/assets && ls -l index-*.js && wc -c index-*.js && sha256sum index-*.js
-rw-rw-r-- 1 <usuario> <usuario> 963258 Dec 28 16:26 index-Bqk2BeEe.js
963258 index-Bqk2BeEe.js
4ac515b35eefad58e30f22616ecade8f8bd1fdac9fe06291f335e62280c9fa00  index-Bqk2BeEe.js
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ bash -c cd <repo> && /usr/bin/grep -rcE '1\.86\.0|dea419e6261a|PV 146|PV146|29e4faac' . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=build --exclude-dir=dist -I | /usr/bin/grep -v ':0$' | sort
./agents.md:3
./app/README.md:1
./app/src/sui/eventScan.ts:1
./contracts/fixtures/duel-clock.localnet.json:1
./contracts/fixtures/duel-reads.localnet.json:1
./contracts/fixtures/duel-tx.localnet.json:1
./contracts/fixtures/game-reads.localnet.json:1
./contracts/fixtures/game-tx.localnet.json:1
./contracts/fixtures/house-admin.localnet.json:1
./contracts/README.md:12
./contracts/scripts/deployment.test.mjs:11
./contracts/scripts/fixtures/localnet.deployment.json:1
./contracts/scripts/fixtures/localnet-upgrade-base.deployment.json:1
./contracts/scripts/fixtures/localnet.upgraded.deployment.json:2
./contracts/scripts/fixtures/Published.localnet.toml:1
./contracts/scripts/fixtures/Published.upgrade-base.localnet.toml:1
./contracts/scripts/publish.test.mjs:9
./documents/COMPUERTA_PREUPGRADE_MULTIGAME.md:36
./documents/DECISIONES.md:11
./documents/ESTANDARES.md:1
./documents/HANDOFF_MULTIGAME_146.md:78
./documents/HANDOFF_MULTIGAME_147.md:65
./documents/REPORTES_MULTIGAME_146.md:157
./documents/REVISION_HANDOFF_MULTIGAME_146_v1.1.md:3
./documents/REVISION_HANDOFF_MULTIGAME_146_v1.md:13
./documents/REVISION_HANDOFF_MULTIGAME_147_v1.1.md:2
./documents/REVISION_HANDOFF_MULTIGAME_147_v1.md:6
./documents/SMOKE_MULTIGAME.md:1
./documents/STATUS.md:18
exit=0
$ bash -c cd <repo> && /usr/bin/grep -rnoE '.{0,70}(1\.86\.0|dea419e6261a|PV 146|PV146|29e4faac).{0,70}' agents.md app contracts/scripts contracts/fixtures documents/ESTANDARES.md documents/SMOKE_MULTIGAME.md --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=build --exclude-dir=dist -I
agents.md:82:LI `1.86.1` (release `testnet`) vía `suiup` en `~/.local/bin` (antes `1.86.0`, 2026-12-14, `1.84.0`, 2026-11-19 y `1.83.0`, 2026-10-30, que siguen
agents.md:232:   `sui start` 1.83, 1.84, 1.86.0 y 1.86.1 salen con código 144 ante SIGTERM; el harness marca el coman
agents.md:316: | regla del **nodo** (V-4 de TASK-1b, PV 142; medida de nuevo con la PV 146, CLI `1.86.0`, en #73), no del contrato | `MAX_FILTER_LITERALS` = 10 
app/src/sui/eventScan.ts:76:de `ListEvents` (V-4 de TASK-1b, medido en la PV 142 y de nuevo en la PV 146,
app/README.md:395:X_FILTER_LITERALS` = **10** (medido en V-4, PV 142, y de nuevo con la PV 146 en #73: con 11 literales `ListEvents` responde `INVALID_ARGUMENT`; se
contracts/scripts/publish.test.mjs:69:  suiCliVersion: '1.86.0-dea419e6261a',
contracts/scripts/publish.test.mjs:1049:const UPGRADE_LOCALNET_CHAIN_ID = '29e4faac';
contracts/scripts/publish.test.mjs:1050:const REAL_SUI_VERSION_OUTPUT = 'sui 1.86.0-dea419e6261a\n';
contracts/scripts/publish.test.mjs:1090:netPublishedToml({ publishedAt: UPGRADED_PKG, version: 2, toolchain: '1.86.0' });
contracts/scripts/publish.test.mjs:1475:    suiCliVersion: '1.86.0-dea419e6261a',
contracts/scripts/publish.test.mjs:1564:Harness({ files: { [SMOKE_PUBFILE]: PUBFILE_TEXT.replace('chain-id = "29e4faac"', 'chain-id = "cb1e492c"') } });
contracts/scripts/publish.test.mjs:1786:edToml({ publishedAt: `0x${'ee'.repeat(32)}`, version: 2, toolchain: '1.86.0' });
contracts/scripts/publish.test.mjs:1849:  'sui-cli-version': '1.86.0-dea419e6261a',
contracts/scripts/publish.test.mjs:1887:    suiCliVersion: '1.86.0-dea419e6261a',
contracts/scripts/fixtures/localnet.deployment.json:14:  "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/fixtures/Published.localnet.toml:10:toolchain-version = "1.86.0"
contracts/scripts/fixtures/localnet.upgraded.deployment.json:4:  "chainId": "29e4faac",
contracts/scripts/fixtures/localnet.upgraded.deployment.json:14:  "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/fixtures/localnet-upgrade-base.deployment.json:4:  "chainId": "29e4faac",
contracts/scripts/fixtures/Published.upgrade-base.localnet.toml:6:chain-id = "29e4faac"
contracts/scripts/deployment.test.mjs:1:// Tests de `deployment.mjs` sobre salidas reales de la Sui CLI 1.86.0 capturadas en una localnet aislada y desechable
contracts/scripts/deployment.test.mjs:43:const SUI_CLI_VERSION = '1.86.0-dea419e6261a';
contracts/scripts/deployment.test.mjs:44:726d1fe539ea82ca34c'; // fixture localnet.deployment.json: piso de la PV 146 (recapturada en #85)
contracts/scripts/deployment.test.mjs:45:a531428cdd05fc726d1fe539ea82ca34c'; // Move.lock del repo: piso de la PV 146 (repin de #85)
contracts/scripts/deployment.test.mjs:257:    toolchainVersion: '1.86.0',
contracts/scripts/deployment.test.mjs:356:// Fuentes reales (localnet aislada y desechable, CLI 1.86.0 sobre un v1 compilado con la 1.83.0; las de TASK-1a, con la 1.84.0):
contracts/scripts/deployment.test.mjs:377:  suiCliVersion: '1.86.0-dea419e6261a',
contracts/scripts/deployment.test.mjs:743:      network: 'localnet', chainId: '29e4faac', publishedAt: ORIGINAL_PKG, originalId: ORIGINAL_PKG,
contracts/scripts/deployment.test.mjs:749:      network: 'localnet', chainId: '29e4faac', publishedAt: UPGRADED_PKG, originalId: ORIGINAL_PKG,
contracts/scripts/deployment.test.mjs:750:      version: 2, toolchain: '1.86.0', cap: UPGRADED_CAP,
contracts/scripts/deployment.test.mjs:792:  assert.throws(() => parsePubfile(text.replace('chain-id = "29e4faac"', 'chain-id = 29e4faac')), /chain-id debe ser un texto/);
contracts/fixtures/house-admin.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-clock.localnet.json:9:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
documents/ESTANDARES.md:32:e **sin `-i`**. **Dependencias del protocolo de Sui** (medidas con la PV 146 en #73 —restricción posterior a `Random` y clique caliente— y **re-ve
documents/SMOKE_MULTIGAME.md:112:LI local del owner **= `ci.yml`** (`printf 'n\n' \| sui --version` = `1.86.0-dea419e6261a`) y Node de `.nvmrc` | las dos versiones | ⏳ |
exit=0
$ bash -c cd <repo>/contracts/scripts && sed -n '1,8p' deployment.test.mjs | cut -c1-260 && sed -n '40,46p' deployment.test.mjs | cut -c1-200 && sed -n '354,380p' deployment.test.mjs | cut -c1-260 && sed -n '404,408p' deployment.test.mjs | cut -c1-200
// Tests de `deployment.mjs` sobre salidas reales de la Sui CLI 1.86.0 capturadas en una localnet aislada y desechable
// (`fixtures/`, TASK-1 de #7). Los valores esperados se leyeron del fixture a mano (`jq`) y van como literales.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  DEPLOYMENT_FIELDS,
const DIGEST = '2Nk2Yzd8MF6KCbBQFs1MyG8yTwLTnyWpKoRL3rHZDECN';
const TIMESTAMP_MS = '1797270910028';
const SOURCE_COMMIT = 'eb8489d239e661c22134d5c2eea019f0a67d25db';
const SUI_CLI_VERSION = '1.86.0-dea419e6261a';
const FRAMEWORK_REV = '2177079a531428cdd05fc726d1fe539ea82ca34c'; // fixture localnet.deployment.json: piso de la PV 146 (recapturada en #85)
const LOCK_FRAMEWORK_REV = '2177079a531428cdd05fc726d1fe539ea82ca34c'; // Move.lock del repo: piso de la PV 146 (repin de #85)

// ---------- Upgrade (#73, TASK-4) ----------
//
// Fuentes reales (localnet aislada y desechable, CLI 1.86.0 sobre un v1 compilado con la 1.83.0; las de TASK-1a, con la 1.84.0):
// - `localnet-upgrade.json` y `localnet-upgrade-dry-run.json` (TASK-1a): `sui client test-upgrade` con un módulo de ensayo.
// - `localnet-upgrade-duel-coinflip.json` + `localnet-object-package.json` + `localnet-upgrade-base.deployment.json`
//   (TASK-4): el upgrade real v1 → v2 que agrega `duel` y `coinflip`, la lectura `object --json` del paquete nuevo y el
//   `record` del v1; `localnet.upgraded.deployment.json` es el json que arma el script con esas tres.
// No existe una salida real de `sui client upgrade` (testnet): la corre solo el owner. Los tests de parseo usan la forma
// de `test-upgrade` y lo dicen en el nombre (`…_with_the_test_upgrade_shape`); no afirman que sea la de testnet.
const UPGRADE_TEST_SHAPE = JSON.parse(readFixture('localnet-upgrade.json'));
const UPGRADE_DRY_RUN_TEST_SHAPE = JSON.parse(readFixture('localnet-upgrade-dry-run.json'));
const UPGRADE_DUEL = JSON.parse(readFixture('localnet-upgrade-duel-coinflip.json'));
const OBJECT_PACKAGE = JSON.parse(readFixture('localnet-object-package.json'));
const UPGRADE_BASE = JSON.parse(readFixture('localnet-upgrade-base.deployment.json'));
const UPGRADED_TEXT = readFixture('localnet.upgraded.deployment.json');
const UPGRADED = JSON.parse(UPGRADED_TEXT);

const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
const UPGRADED_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
const UPGRADED_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
const UPGRADE_META = Object.freeze({
  sourceCommit: 'ab61256275c31ba3d4050bed1e33c695159ca92a',
  suiCliVersion: '1.86.0-dea419e6261a',
  frameworkRev: '2177079a531428cdd05fc726d1fe539ea82ca34c',
});
const DIGEST_V3 = 'GH5sBfbPhhNwiJ4uQXgzP5agEfqx6nYgtSxRuH3trKKQ';
  });
  assert.deepEqual(parsedUpgrade(), {
    digest: UPGRADED_DIGEST,
    timestampMs: '1797291066337',
    packageId: UPGRADED_PKG,
exit=0
$ bash -c cd <repo> && /usr/bin/grep -nE '1\.86\.0|dea419e6261a|PV 146|PV146|29e4faac' contracts/README.md | cut -c1-420
18:| `scripts/*.test.mjs`, `scripts/fixtures/` | Tests (`node --test`) y salidas reales de la CLI 1.86.0 en una localnet desechable |
603:| `app/scripts/capture-duel-clock.mjs` | `fixtures/duel-clock.localnet.json` | **Sandbox**, recapturada con la PV 146 / CLI 1.86.0 en #73 (TASK-3b): `_meta.sandbox = true` y `_meta.sandboxConstants` (`SANDBOX_CONTROL_8_ID`, `SANDBOX_CONTROL_8_TURN_MS`, `SANDBOX_CLAIM_GRACE_MS`). Descubre el juego por los eventos con el literal **prefijo** de `DuelCreated` |
652:El `testgame.move` **tal como compiló** con la CLI `1.86.0` en #73 (TASK-3b de `HANDOFF_MULTIGAME_146`; compiló como se propuso, sin
984:   Medida con la **PV 146 (CLI `1.86.0`) en #73** (re-medición del handoff `HANDOFF_MULTIGAME_146`, 2026-12-15): el PTB atacante
989:   secuencia como `FailedTransaction`**, con gas cobrado y sin efectos (no la descarta el nodo sin cobrar). Medida con la **PV 146
990:   (CLI `1.86.0`) en #73**, con un sandbox `testgame` reconstruido en la TASK-3b, 3b.4 (fuente en "Sandbox de reloj: fuente de
997:PV 146 (CLI `1.86.0`) en #73** (2026-12-15): 10 literales responden, 11 dan `INVALID_ARGUMENT` (`filter contains 11 literals; at most
1468:   (`MAX_PROTOCOL_VERSION`; la CLI `1.86.0` cubre la PV 146). Si es mayor: **no se sigue**, es otro task de toolchain.
1489:   precio de gas**. Medido en la localnet aislada con la **PV 146** (CLI `1.86.0`, #73): el upgrade de la v1 a la v2 (4 módulos y 2
1508:   dos formas existen en la ayuda de la CLI `1.86.0`, vista en la localnet aislada y sin red, y conviene un `--dry-run` antes de
1658:destruida. Son historia de la 1.84.0 y no se recapturan; la forma se verificó igual con la 1.86.0 en #73 (2.8), contra un upgrade
1670:publicado con la CLI `1.83.0`; el upgrade, con la `1.86.0`, agrega `duel` y `coinflip` a la `House` real, no a un
exit=0
$ bash -c cd <repo> && /usr/bin/grep -noE '.{0,80}(1\.86\.0|dea419e6261a|PV 146|PV146|29e4faac).{0,60}' documents/STATUS.md documents/DECISIONES.md | cut -c1-260
documents/STATUS.md:27:suiup 0.1.1`, binarios en `~/.local/bin`; instalada el 2026-12-19 (#94), antes `1.86.0-dea419e6261a` (#85), `1.84.0-9dc25070cf2e` (#75) y `1.83.0-
documents/STATUS.md:27:binaries/testnet/` (el ensayo de upgrade de #73 publica el v1 con la 1.83.0; la 1.86.0 es la referencia del bytecode y del retroceso; no correr `s
documents/STATUS.md:28:omando de la CI, comprobado **antes** de ejecutar el binario. **Histórico de la 1.86.0** (#85), tal como estaban en las líneas 24-25 de `git show 
documents/STATUS.md:32:trada 147 (última entrada: la 146), porque el framework no cambió (el `compare` 1.86.0..1.86.1 no lo toca); con testnet en la PV 147 (época 1319),
documents/STATUS.md:53:st de la 1.86.1 no trae la PV 147; el piso es la 146, `2177079a…`; el `compare` 1.86.0..1.86.1 no toca el framework), `~/.move` sin cambio (229136
documents/STATUS.md:53: producción** de `battleship::game` y `battleship::house` **idéntico** entre la 1.86.0 y la 1.86.1 (sha256 de los 2 `.mv`: `477c83e5…` y `730ead04
documents/STATUS.md:53:k-drift` corrido en local: "lock al día", sin "CLI atrasada". Línea base con la 1.86.0 re-medida antes de cambiar nada: sin delta, salvo el `npm a
documents/STATUS.md:53:pleto (12 en vez de 10, solo desarrollo; ver la fila de `app`). Histórico de la 1.86.0: tgz `2d9fb460…`, binario `9bec3840…` (líneas 24-25 de `git
documents/STATUS.md:54:esta 1 041 000 000 MIST de cómputo y 46 246 000 de storage, lo mismo que con la 1.86.0 y la PV 146, así que `GAME_STORAGE_DEPOSIT_MIST` y las medi
documents/STATUS.md:56:| re-medición de #73 @ `feature/issue-73-multigame`, CLI `1.86.0-dea419e6261a`, Node `v26.13.0`, 2026-12-15 | gates de `contracts`/`scrip
documents/STATUS.md:56:dex-Bqk2BeEe.js` 963.25 kB (963 258 B); `deploy-image` `OK (positivo)`; testnet PV 146 (época 1314) |
documents/STATUS.md:57:`feature/issue-73-multigame`, v1 con `1.83.0-16d2dc1e05ed` y red y upgrade con `1.86.0-dea419e6261a`, 2026-12-15 | ensayo de upgrade, costo, regla
documents/STATUS.md:57:s del nodo, SEG-5 y fixtures `duel-*` | 🟢 cliente 1.83.0 contra el nodo 1.86.0: anda (aviso de PV 140 contra 146, sin error); **costo del 
documents/STATUS.md:57:explica el sobrecosto de ≈ 87 000 000 a ≈ 1 146 000 000; reglas del nodo con la PV 146: restricción posterior a `Random` igual, cota de literales 
documents/STATUS.md:58:| toolchain @ `feature/issue-85-toolchain-1860` (#85), CLI `1.86.0-dea419e6261a`, Node `v26.13.0`, 2026-12-14 | `ci.yml` (`SUI_VERSION`/`SU
documents/STATUS.md:58:del binario), `Move.lock`, gates de `contracts`, `node --test`, `check` | 🟢 CLI 1.86.0 (release `testnet`, 2026-12-08), V-7: testnet PV 146 (época
documents/STATUS.md:58:ck` repineado con `update-deps -e testnet`: `e6f43880…` (PV 142) → `2177079a…` (PV 146), solo los dos `rev` (`version` y los tres `manifest_digest
documents/STATUS.md:59:| localnet aislada @ `feature/issue-85-toolchain-1860` (#85), CLI `1.86.0-dea419e6261a`, 2026-12-14 | recaptura de `contracts/scripts/fixtures/*` 
documents/STATUS.md:59:ixtures de `scripts/`; **gas idéntico en las 12 transacciones ejecutadas con la PV 146** (`GAME_STORAGE_DEPOSIT_MIST` y las mediciones del contrat
documents/STATUS.md:60:ellas con la salvedad de un build concurrente, las limpia el owner). V-7 final: PV 146 |
documents/STATUS.md:158: con la 1.83.0 como histórico (sigue instalada). **2026-12-14 (#85):** Sui CLI `1.86.0-dea419e6261a` (release `testnet`), con la 1.84.0 y la 1.83.
documents/STATUS.md:158:(#94):** **Sui CLI `1.86.1-a303423c9359`** (release `testnet`, default), con la 1.86.0, la 1.84.0 y la 1.83.0 como histórico (siguen instaladas). 
documents/STATUS.md:170: PV **146** (época 1313 al medirse el 2026-12-13 y de nuevo el 2026-12-14); CLI 1.86.0 (PV máx 146), lock repineado a `2177079a…`; `framework-drif
documents/STATUS.md:170:sigue compilado con 1.83.0 (`Published.toml:10`) y un upgrade lo escribe con la 1.86.0. ✅ **2026-12-19 (#94)**: testnet pasó a la PV **147** (époc
documents/STATUS.md:171:| H14 | toolchain | `sui start` 1.83, 1.84, 1.86.0 y 1.86.1 salen con código **144** ante SIGTERM (cierre de l
documents/STATUS.md:171:como fallido (TASK-4 de #9, 2026-11-02; la 1.84 se midió en #75, 2026-11-20, la 1.86.0 en #85, 2026-12-14, en las 9 génesis, y la 1.86.1 en #94, 2
documents/STATUS.md:200:| #85 (Sui CLI 1.86.0 y `Move.lock` a la PV 146: testnet estaba en la PV 146 y la CLI 1.84.0 solo cubre la 142) | ✅ 2026-12-14 | PR #92 
documents/STATUS.md:200:: `contracts`, `app`, `deploy-image` y `framework-drift` sin anotaciones). CLI `1.86.0-dea419e6261a` verificada por SHA-256 antes de ejecutarla (t
documents/STATUS.md:200:n otra máquina con cache miss); `Move.lock` repineado por la CLI a `2177079a…` (PV 146, época 1313) solo en los dos `rev`; **19 `mut` sin uso quit
documents/STATUS.md:200:ublicar el paquete cuesta **1 041 000 000 MIST de cómputo** en la localnet 1.86/PV 146 (1 000 000 con la 1.84.0), causa sin determinar y sin medir
documents/STATUS.md:201:86.1 para la PV 147 y `Move.lock` verificado: testnet pasó a la PV 147 y la CLI 1.86.0 solo cubre la 146) | ✅ 2026-12-19 | PR #95 mergeado (`68eb0
documents/STATUS.md:201: y justo antes del merge. **`Move.lock` sin delta** (`2177079a…`, el piso de la PV 146: el manifest de la 1.86.1 no trae la 147 y el `compare` 1.8
documents/STATUS.md:201:6.0..1.86.1 no toca el framework). **Bytecode de producción idéntico** entre la 1.86.0 y la 1.86.1 (`game.mv` `477c83e5…`, `house.mv` `730ead04…`;
documents/STATUS.md:201: cuesta 1 041 000 000 MIST de cómputo y 46 246 000 de storage, igual que con la 1.86.0 y la PV 146 (dato para #73). `npm audit` completo **12** (l
documents/STATUS.md:203:por defecto de la máquina (es la 1.86.1 desde #94; la branch de #73 sigue en la 1.86.0). P-1: la regla de `contracts/README.md:754-757` se reescri
documents/STATUS.md:297:| #85 Sui CLI 1.86.0, `Move.lock` a la PV 146, 19 `mut` sin uso quitados de `house_tests.move`, fixtures 
documents/STATUS.md:298:#94 Sui CLI 1.86.1 para la PV 147, `Move.lock` verificado sin delta (piso de la PV 146), bytecode idéntico y docs; sin fixtures nuevas | #95 → `68
documents/DECISIONES.md:26:86.1** (`sui 1.86.1-a303423c9359`, release `testnet-v1.86.1` del 2026-12-15; la 1.86.0 solo llega a la PV 146 y testnet pasó a la **147**, época 1
documents/DECISIONES.md:26:2177079a…`), `sui move update-deps -e testnet` deja el lock sin delta y el diff 1.86.0..1.86.1 (8 commits, 91 archivos) no toca el framework, el e
documents/DECISIONES.md:26:` y `battleship::house` es idéntico entre las dos CLI; las CLI 1.83.0, 1.84.0 y 1.86.0 siguen instaladas. **(4)** Para #73: la autorización del up
documents/DECISIONES.md:26: El `sui` por defecto de la máquina es la 1.86.1 y la branch de #73 sigue en la 1.86.0 hasta integrar `master`: no se corre nada de #73 con el `su
documents/DECISIONES.md:27:- **Alternativa descartada:** quedarse en la CLI 1.86.0 (no llega a la PV 147: el upgrade de #73 se ejecutaría cont
documents/DECISIONES.md:28:ework que de verdad rige; el gas de publicar en localnet es el mismo que con la 1.86.0 (cómputo 1 041 000 000 MIST y storage 46 246 000), así que 
documents/DECISIONES.md:32:b687f458e2d3a7c99e7` y caducó por su propia condición (cambió la toolchain —CLI 1.86.0 y framework de la PV 146, #85— y 13 archivos más fuera de l
documents/DECISIONES.md:32:**(2)** la **CI en verde sobre `H`**. Además, el owner usa la CLI de `ci.yml` (`1.86.0`, con su hash verificado en U3) y la **PV de testnet tiene 
documents/DECISIONES.md:33:- **Costo (medido en la localnet aislada con la CLI 1.86.0 y la PV 146; tres mediciones con la misma cifra):** el upgrade cuesta ≈
documents/DECISIONES.md:44:o:** el owner pidió el upgrade y el recorrido de UX sobre él; testnet pasó a la PV 146 y #73 se re-midió completa con la CLI 1.86.0 en la localnet
documents/DECISIONES.md:44: módulos es **byte a byte idéntico** con la CLI 1.84.0 sobre `3b109f3` y con la 1.86.0 sobre `C′`; 309/309 tests; build y `--lint` limpios); SEG-5
documents/DECISIONES.md:44: y las dos reglas del nodo se cumplen igual en la PV 146; la CI del PR #83 está en verde. La PV de testnet se leyó p
documents/DECISIONES.md:44:or GraphQL público justo antes de pedir la autorización: **PV 146, época 1314, `referenceGasPrice` 1000** (2026-12-15, 19:31 
documents/DECISIONES.md:45: SUI en una moneda, el costo de un intento enviado que falla, el STOP de U3, la PV 146 y que reemplaza a `D-20261120-03`; `6f89dc3` = el SHA compl
documents/DECISIONES.md:49:- **Decisión:** ante el STOP S-4 del DEV (la Sui CLI 1.86.0 emite `error[EC09012]` —`mut` sin uso— en 19 de las 22 líne
documents/DECISIONES.md:49:e commit; medición del orquestador, la excepción de D-20261214-01 (4)) y con la 1.86.0 (la del DEV): build y lint con 0 avisos y 83 tests.
documents/DECISIONES.md:54:### D-20261214-01 — #85: Sui CLI 1.86.0 y `Move.lock` a la PV 146; STOPs S-11 y S-9 y la excepción de gates del orquestador
documents/DECISIONES.md:55:- **Decisión:** **(1)** CLI **1.86.0** (la 1.85.x solo llega a la PV 144), con `SUI_COMMIT` = lo
documents/DECISIONES.md:55:o, y `Move.lock` repineado por `sui move update-deps -e testnet` a `2177079a…` (PV 146 = la de testnet, época 1313); las CLI 1.83.0 (ensayo de upg
documents/DECISIONES.md:55:t` con la 1.84.0 sobre el árbol del commit `8616695`, y `build` y `test` con la 1.86.0, `node --test` y `check` sobre el de `bec5f25`, todo sobre 
documents/DECISIONES.md:57:- **Motivo:** testnet está en la PV 146 y la CLI 1.84.0 solo cubre la 142, de modo que el upgrade d
documents/DECISIONES.md:57:s y pasaron por el MID y el MAYOR. Dato que queda para #73: en la localnet 1.86/PV 146 publicar el paquete cuesta 1 041 000 000 MIST de cómputo (1
exit=0
$ bash -c cd <repo> && sed -n '203p' documents/STATUS.md && sed -n '196,199p' documents/STATUS.md | cut -c1-300
| Siguiente | ⏳ | MVP cerrado (tag `v0.1.0`). En curso: #73 (plataforma multijuego, PR #83 en borrador: plan v1.3.1 y handoff v1.2 aprobados por el MAYOR, 14 STOP decididos, D-20261119-05; **PRE-1 = #75 ✅**; las tareas previas de toolchain **#85 ✅** y **#94 ✅** (CLI 1.86.1, PV 147) ya están en `master`; nada se ejecutó en testnet) integra `master`, se re-mide con la CLI 1.86.1 y la PV 147 (los 309 tests de Move, las fixtures, el ensayo de upgrade 1.83.0 → 1.86.1, la app, `deploy-image` y la compuerta de pre-upgrade; el costo de publicar y de hacer el upgrade, ver #85 y #94) y se le vuelve a pedir al owner la autorización del upgrade, que no sobrevive a un cambio del árbol. Hasta integrar `master`, no se corre nada de #73 con el `sui` por defecto de la máquina (es la 1.86.1 desde #94; la branch de #73 sigue en la 1.86.0). P-1: la regla de `contracts/README.md:754-757` se reescribe en la TASK-4 de #73 con el texto aprobado por el owner (D-20261219-03). Post-MVP: #70 (`type:bug` P2: "Retirar" trabado sin aviso), #71 (campos del panel durante la firma), #72 (rediseño de UI/UX, con O-1/O-2/O-3/O-5/O-8/O-9), #76 (`isHistoryPruned` trata `ABOVE_LATEST_AVAILABLE` como historial podado), #82 (con `wrong_chain` la app no debería armar ni firmar transacciones; dos notas menores del MAYOR de #77), #78 (`feesCollected` depende de la moneda), #87 (`cross-spawn` *critical* de desarrollo: decisión del owner), #96 (`vite` *critical* y `semver` *moderate* de desarrollo: decisión del owner), #89 (`readCreatedNotice` y `explorerTxUrl` validan el digest distinto), #90 (`rmi` sin `--no-prune` en `check-deploy-image.sh`), #18, #35, #51, #53, #54, #56, #58, #60 |
| #17 (smoke de punta a punta en testnet, cierre del MVP) | ✅ 2026-11-19 | PR #63 mergeado (`8adf882`, MAYOR APPROVE); tag `v0.1.0` sobre ese merge (D-20261119-04). **MVP cerrado.** `git show 8adf882:documents/SMOKE_MVP.md`: **30/30 ✅, 0 ❌** (paso 0 8/8, pasos 1-5 15/15, panel 7/7; H1, H2 y H4 con n
| #75 (PRE-1: Sui CLI 1.84.0 y `Move.lock` a la PV 142) | ✅ 2026-11-20 | PR #79 mergeado (`8cc35ab`, merge commit; MAYOR APPROVE sin 🔴/🟠, revisión publicada; MINOR de bisectabilidad documentado en el PR); CI del PR verde (`contracts`, `app`, `deploy-image`; `framework-drift` sin avisos, run 44680891
| #77 (`VITE_LOCALNET_URL`: el navegador alcanza una localnet en otro puerto de loopback) | ✅ 2026-11-20 | PR #81 mergeado (`440f44e`, merge commit; MAYOR sin 🔴/🟠, revisión publicada; CI verde: `contracts`, `app`, `deploy-image`, `framework-drift`). Parámetro de **solo localnet**: `http://127.0.0.1:
| #86 (`react-router` 8.5.3: dos avisos *high* de producción dejaban en rojo el `npm audit` del job `app` de todo PR) | ✅ 2026-12-13 | PR #88 mergeado (`f6e9490`, merge commit; MAYOR APPROVE sin 🔴/🟠, revisión publicada antes del merge; CI del PR y del merge verdes, con el paso "Vulnerabilidades de p
exit=0
$ bash -c cd <repo>/contracts && /usr/bin/grep -n 'Si es mayor' README.md | cut -c1-300; sed -n '1168p;1214p;1228p;1236,1239p' README.md | cut -c1-360; /usr/bin/grep -n 'no medido' README.md | cut -c1-200; sed -n '1526,1530p' README.md | cut -c1-300
1468:   (`MAX_PROTOCOL_VERSION`; la CLI `1.86.0` cubre la PV 146). Si es mayor: **no se sigue**, es otro task de toolchain.
  `PackageIDDoesNotMatch` pagando el cargo de la PV 143, ≈ 1,06 SUI según el PR 28637; no medido en #73) o si el `chain-id` del
printf 'n\n' | sui --version            # sui 1.86.1-a303423c9359 (= SUI_VERSION/SUI_COMMIT de ci.yml)
#### 2. Versión de protocolo, justo antes de publicar (STATUS H13)
`protocolVersion` debe ser la PV del framework de `Move.lock` (`documents/STATUS.md` → Toolchain → Framework). Si es
mayor: **no publicar** y avisar al orquestador. Antes hay que subir la CLI a un release `testnet` cuya PV máxima la
cubra (`ci.yml`, tests y fixtures de `scripts/`), repinear el lock, re-medir los gates y repetir el ensayo en la localnet
aislada, todo en un PR. El dry run no lo detecta: la CLI solo avisa con más de 2 versiones de diferencia.
1168:  `PackageIDDoesNotMatch` pagando el cargo de la PV 143, ≈ 1,06 SUI según el PR 28637; no medido en #73) o si el `chain-id` del
1500:   y, según el PR 28637 (no medido en #73), **se pierde el presupuesto entero**; usar al menos `B` es la cota práctica, con margen. Y,
1501:   según el mismo PR (no medido en #73), **un upgrade enviado que falla paga igual el cargo entero** (≈ 1,06 SUI, aunque el comando
1512:   enviar (comportamiento del cliente, **no medido en #73**): aun así U4 no se prueba "a ver si alcanza", el saldo se verifica
1619:  `Published.toml` viejo, un segundo `upgrade` **falla con `PackageIDDoesNotMatch` y paga el cargo completo de la PV 143 (≈ 1,06 SUI según el PR 28637; no medido en #73)**, y no crea la versión 3
- **Cota de control sobre el `Gas estimado` (`N`): STOP si `N` difiere de `E` = 1 146 667 363 MIST en más de 0,02 SUI (20 000 000
  MIST).** No se sigue a U4 y se avisa al orquestador. El costo es determinista para el mismo bytecode, la misma PV y el mismo
  paquete base (tres mediciones en la localnet con la misma cifra), así que un `N` lejos de `E` es la última señal barata, antes de
  algo irreversible, de que cambió el bytecode, la PV, el framework o el paquete base. El margen cubre el reembolso de la moneda de
  gas del owner, que varía en ≈ 1 000 000 MIST. Un dry run no ejecuta nada en la cadena ni cobra.
exit=0
$ bash -c cd <repo> && /usr/bin/grep -c 'pre-vuelo' agents.md contracts/README.md documents/STATUS.md; /usr/bin/grep -rn 'CLI 1.86' app/scripts/capture-duel-tx.mjs | cut -c1-200; git diff origin/master -- .github/workflows/ci.yml | /usr/bin/grep -E '^[+-]' | /usr/bin/grep -vE '^(\+\+\+|---)' | cut -c1-200
agents.md:0
contracts/README.md:0
documents/STATUS.md:1
373:// `effects.status.error` que imprime `sui client tx-block <digest> --json` (CLI 1.86). Solo la dirección del paquete.
395:        'SuiGrpcClient.getTransaction({ digest, include: { effects: true, events: true, objectTypes: true } }) de transacciones hechas con la CLI 1.86; effects.bcs y bcs de eventos en base64, sin 
-            warn "CLI atrasada: testnet en PV ${TESTNET_PV}, la CLI ${SUI_VERSION} llega a ${CLI_MAX_PV} (pre-vuelo #8, paso 1)"
+            warn "CLI atrasada: testnet en PV ${TESTNET_PV}, la CLI ${SUI_VERSION} llega a ${CLI_MAX_PV} (hace falta un task de toolchain: subir la CLI de ci.yml y repinear Move.lock)"
-            verdict="lock atrasado: repinear en el pre-vuelo de #8"
-            warn "Move.lock en PV ${LOCK_PV:-?} (${LOCK_REV:0:12}); el framework vigente en testnet (PV ${TESTNET_PV}) es el de PV ${EXPECTED_PV} (${EXPECTED_REV:0:12}): repinear en el pre-vuelo de #
+            verdict="lock atrasado: repinear con un task de toolchain (sui move update-deps -e testnet)"
+            warn "Move.lock en PV ${LOCK_PV:-?} (${LOCK_REV:0:12}); el framework vigente en testnet (PV ${TESTNET_PV}) es el de PV ${EXPECTED_PV} (${EXPECTED_REV:0:12}): repinear con un task de toolc
exit=0
$ bash -c cd <repo> && git show HEAD:contracts/scripts/fixtures/localnet-upgrade-base.deployment.json | jq -c 'keys'; git show HEAD:contracts/scripts/fixtures/localnet.upgraded.deployment.json | jq -c 'keys'; git show HEAD:contracts/scripts/fixtures/localnet.upgraded.deployment.json | jq -c '.upgrades | length, (.[0]|keys)'; git show HEAD:contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json | jq -c 'keys'; git show HEAD:contracts/scripts/fixtures/localnet-object-package.json | jq -c 'keys'
["chainId","frameworkRev","houseCapId","houseId","network","originalPackageId","packageId","packageVersion","publishTimestamp","publishTxDigest","schemaVersion","sourceCommit","suiCliVersion","upgradeCapId"]
["chainId","frameworkRev","houseCapId","houseId","network","originalPackageId","packageId","packageVersion","publishTimestamp","publishTxDigest","schemaVersion","sourceCommit","suiCliVersion","typeOrigins","upgradeCapId","upgrades"]
1
["packageId","txDigest","version"]
["balanceChanges","checkpoint","digest","effects","objectChanges","timestampMs","transaction"]
["content","digest","objType","objectId","owner","prevTx","storageRebate","version"]
exit=0
$ bash -c cd <repo>/contracts/scripts && cat fixtures/Published.upgrade-base.localnet.toml && sed -n '1040,1050p' publish.test.mjs | cut -c1-240 && git show HEAD:contracts/scripts/fixtures/localnet-object-package.json | jq -c '{objectId,digest,prevTx,version}'
# generated by Move
# this file contains metadata from ephemeral publications
# this file should not be committed to source control

build-env = "testnet"
chain-id = "29e4faac"

[[published]]
source = { local = "<REPO>/contracts" }
published-at = "0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672"
original-id = "0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672"
version = 1
toolchain-version = "1.83.0"
build-config = { flavor = "sui", edition = "2024" }
upgrade-capability = "0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2"
const PUBFILE_TEXT = readRepoFile('./fixtures/Published.upgrade-base.localnet.toml');
const REAL_LOCK_TEXT = readRepoFile('../Move.lock');
const UPGRADE_BASE = JSON.parse(UPGRADE_BASE_TEXT);
const UPGRADED = JSON.parse(UPGRADED_TEXT);

const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
const UPGRADE_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
const UPGRADE_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
const UPGRADE_LOCALNET_CHAIN_ID = '29e4faac';
const REAL_SUI_VERSION_OUTPUT = 'sui 1.86.0-dea419e6261a\n';
{"objectId":"0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0","digest":"BCVrL35mKrCeLdF8cgUbj2HiD27eAW3SkQCiewCEpPy4","prevTx":"PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv","version":2}
exit=0
$ bash -c cd <repo> && F=contracts/scripts/fixtures && { for n in localnet-upgrade-base.deployment.json localnet.upgraded.deployment.json; do git show HEAD:$F/$n | jq -r --arg f $n '. as $d | ["chainId","packageId","originalPackageId","upgradeCapId","houseId","houseCapId","publishTxDigest","publishTimestamp","sourceCommit","suiCliVersion","frameworkRev","packageVersion"][] | "\($f)\t.\(.)\t\($d[.])"'; done; git show HEAD:$F/localnet.upgraded.deployment.json | jq -r '.upgrades[0] | to_entries[] | "localnet.upgraded.deployment.json\t.upgrades[0].\(.key)\t\(.value)"'; git show HEAD:$F/localnet-upgrade-duel-coinflip.json | jq -r '"localnet-upgrade-duel-coinflip.json\t.digest\t\(.digest)", "localnet-upgrade-duel-coinflip.json\t.timestampMs\t\(.timestampMs)"'; git show HEAD:$F/localnet-object-package.json | jq -r '"localnet-object-package.json\t.objectId\t\(.objectId)", "localnet-object-package.json\t.digest\t\(.digest)", "localnet-object-package.json\t.prevTx\t\(.prevTx)", "localnet-object-package.json\t.version\t\(.version)"'; git show HEAD:$F/Published.upgrade-base.localnet.toml | /usr/bin/grep -E '^(chain-id|published-at|original-id|upgrade-capability|toolchain-version|version) =' | sed -E 's/^([a-z-]+) = "?([^"]*)"?$/Published.upgrade-base.localnet.toml\t\1\t\2/'; } > <scratchpad>/viejo-g1.txt && /usr/bin/grep -oE '0x[0-9a-f]{64}' <scratchpad>/viejo-g1.txt | sort -u | cut -c1-6 | sort -u > <scratchpad>/viejo-g1-prefijos.txt && wc -l <scratchpad>/viejo-g1.txt <scratchpad>/viejo-g1-prefijos.txt
  39 <scratchpad>/viejo-g1.txt
   5 <scratchpad>/viejo-g1-prefijos.txt
  44 total
exit=0
$ cat <scratchpad>/viejo-g1.txt <scratchpad>/viejo-g1-prefijos.txt
localnet-upgrade-base.deployment.json	.chainId	29e4faac
localnet-upgrade-base.deployment.json	.packageId	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672
localnet-upgrade-base.deployment.json	.originalPackageId	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672
localnet-upgrade-base.deployment.json	.upgradeCapId	0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2
localnet-upgrade-base.deployment.json	.houseId	0xc59847f9aace34acd8ee0b6e0a8a9eb207a957da4793f3fe3b357249336f97f4
localnet-upgrade-base.deployment.json	.houseCapId	0x99044ff6b8a7867fe851db123d3f878cbfdf9c1cca4783af445ee8743b395487
localnet-upgrade-base.deployment.json	.publishTxDigest	BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF
localnet-upgrade-base.deployment.json	.publishTimestamp	2026-12-14T23:30:14.372Z
localnet-upgrade-base.deployment.json	.sourceCommit	26f267626d797f3b2b1939c0fec496103b6d135f
localnet-upgrade-base.deployment.json	.suiCliVersion	1.83.0-16d2dc1e05ed
localnet-upgrade-base.deployment.json	.frameworkRev	05ad86a3e86c522deea116f80dc2bf2309a53363
localnet-upgrade-base.deployment.json	.packageVersion	1
localnet.upgraded.deployment.json	.chainId	29e4faac
localnet.upgraded.deployment.json	.packageId	0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0
localnet.upgraded.deployment.json	.originalPackageId	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672
localnet.upgraded.deployment.json	.upgradeCapId	0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2
localnet.upgraded.deployment.json	.houseId	0xc59847f9aace34acd8ee0b6e0a8a9eb207a957da4793f3fe3b357249336f97f4
localnet.upgraded.deployment.json	.houseCapId	0x99044ff6b8a7867fe851db123d3f878cbfdf9c1cca4783af445ee8743b395487
localnet.upgraded.deployment.json	.publishTxDigest	BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF
localnet.upgraded.deployment.json	.publishTimestamp	2026-12-14T23:30:14.372Z
localnet.upgraded.deployment.json	.sourceCommit	ab61256275c31ba3d4050bed1e33c695159ca92a
localnet.upgraded.deployment.json	.suiCliVersion	1.86.0-dea419e6261a
localnet.upgraded.deployment.json	.frameworkRev	2177079a531428cdd05fc726d1fe539ea82ca34c
localnet.upgraded.deployment.json	.packageVersion	2
localnet.upgraded.deployment.json	.upgrades[0].version	2
localnet.upgraded.deployment.json	.upgrades[0].packageId	0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0
localnet.upgraded.deployment.json	.upgrades[0].txDigest	PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv
localnet-upgrade-duel-coinflip.json	.digest	PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv
localnet-upgrade-duel-coinflip.json	.timestampMs	1797291066337
localnet-object-package.json	.objectId	0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0
localnet-object-package.json	.digest	BCVrL35mKrCeLdF8cgUbj2HiD27eAW3SkQCiewCEpPy4
localnet-object-package.json	.prevTx	PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv
localnet-object-package.json	.version	2
Published.upgrade-base.localnet.toml	chain-id	29e4faac
Published.upgrade-base.localnet.toml	published-at	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672
Published.upgrade-base.localnet.toml	original-id	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672
Published.upgrade-base.localnet.toml	version	1
Published.upgrade-base.localnet.toml	toolchain-version	1.83.0
Published.upgrade-base.localnet.toml	upgrade-capability	0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2
0x1a15
0x5fc4
0x9904
0xc598
0xcc02
exit=0
$ bash -c cut -f3 <scratchpad>/viejo-g1.txt | /usr/bin/grep -vxE '1|2|1\.83\.0|1\.83\.0-16d2dc1e05ed|26f267626d797f3b2b1939c0fec496103b6d135f|05ad86a3e86c522deea116f80dc2bf2309a53363|ab61256275c31ba3d4050bed1e33c695159ca92a|2177079a531428cdd05fc726d1fe539ea82ca34c' | sort -u > <scratchpad>/viejo-g1-patrones.txt; cat <scratchpad>/viejo-g1-prefijos.txt >> <scratchpad>/viejo-g1-patrones.txt; wc -l <scratchpad>/viejo-g1-patrones.txt
17 <scratchpad>/viejo-g1-patrones.txt
exit=0
$ bash -c cd <repo> && /usr/bin/grep -rcF -f <scratchpad>/viejo-g1-patrones.txt . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=build --exclude-dir=dist -I | /usr/bin/grep -v ':0$' | sort
./contracts/fixtures/duel-clock.localnet.json:1
./contracts/fixtures/duel-reads.localnet.json:1
./contracts/fixtures/duel-tx.localnet.json:1
./contracts/fixtures/game-reads.localnet.json:1
./contracts/fixtures/game-tx.localnet.json:1
./contracts/fixtures/house-admin.localnet.json:1
./contracts/scripts/deployment.test.mjs:12
./contracts/scripts/fixtures/localnet.deployment.json:1
./contracts/scripts/fixtures/localnet-object-package.json:28
./contracts/scripts/fixtures/localnet-upgrade-base.deployment.json:8
./contracts/scripts/fixtures/localnet.upgraded.deployment.json:35
./contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json:12
./contracts/scripts/fixtures/Published.upgrade-base.localnet.toml:4
./contracts/scripts/publish.test.mjs:11
./documents/COMPUERTA_PREUPGRADE_MULTIGAME.md:6
./documents/HANDOFF_MULTIGAME_146.md:10
./documents/HANDOFF_MULTIGAME_147.md:7
./documents/REPORTES_MULTIGAME_146.md:62
./documents/REVISION_HANDOFF_MULTIGAME_146_v1.md:2
./documents/REVISION_HANDOFF_MULTIGAME_147_v1.md:1
./documents/SMOKE_MULTIGAME.md:1
./documents/STATUS.md:7
exit=0
$ bash -c cd <repo>/contracts/scripts && /usr/bin/grep -nF -f <scratchpad>/viejo-g1-patrones.txt deployment.test.mjs publish.test.mjs | cut -c1-230
deployment.test.mjs:43:const SUI_CLI_VERSION = '1.86.0-dea419e6261a';
deployment.test.mjs:371:const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
deployment.test.mjs:372:const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
deployment.test.mjs:373:const UPGRADED_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
deployment.test.mjs:374:const UPGRADED_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
deployment.test.mjs:377:  suiCliVersion: '1.86.0-dea419e6261a',
deployment.test.mjs:407:    timestampMs: '1797291066337',
deployment.test.mjs:568:  assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF');
deployment.test.mjs:706:  assert.match(errorsOf(withFields({ packageId: PKG_V3 })), /el último upgrade \(0x5fc4.*\) ≠ packageId/);
deployment.test.mjs:743:      network: 'localnet', chainId: '29e4faac', publishedAt: ORIGINAL_PKG, originalId: ORIGINAL_PKG,
deployment.test.mjs:749:      network: 'localnet', chainId: '29e4faac', publishedAt: UPGRADED_PKG, originalId: ORIGINAL_PKG,
deployment.test.mjs:792:  assert.throws(() => parsePubfile(text.replace('chain-id = "29e4faac"', 'chain-id = 29e4faac')), /chain-id debe ser un texto/);
publish.test.mjs:69:  suiCliVersion: '1.86.0-dea419e6261a',
publish.test.mjs:1045:const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
publish.test.mjs:1046:const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
publish.test.mjs:1047:const UPGRADE_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
publish.test.mjs:1048:const UPGRADE_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
publish.test.mjs:1049:const UPGRADE_LOCALNET_CHAIN_ID = '29e4faac';
publish.test.mjs:1050:const REAL_SUI_VERSION_OUTPUT = 'sui 1.86.0-dea419e6261a\n';
publish.test.mjs:1475:    suiCliVersion: '1.86.0-dea419e6261a',
publish.test.mjs:1564:  const otherChain = upgradeHarness({ files: { [SMOKE_PUBFILE]: PUBFILE_TEXT.replace('chain-id = "29e4faac"', 'chain-id = "cb1e492c"') } });
publish.test.mjs:1849:  'sui-cli-version': '1.86.0-dea419e6261a',
publish.test.mjs:1887:    suiCliVersion: '1.86.0-dea419e6261a',
exit=0
$ bash -c cd <repo>/contracts/scripts && sed -n '556,572p' deployment.test.mjs | cut -c1-250; /usr/bin/grep -n 'cb1e492c' publish.test.mjs deployment.test.mjs | cut -c1-250; /usr/bin/grep -rn 'cb1e492c' <repo>/contracts/scripts/fixtures <repo>/contracts/fixtures -l
  assert.equal(`${JSON.stringify(deployment, null, 2)}\n`, UPGRADED_TEXT);
  assert.deepEqual(validateDeployment(deployment), []);
  assert.deepEqual(Object.keys(deployment), [...DEPLOYMENT_FIELDS, 'upgrades', 'typeOrigins']);
});

test('buildUpgradeDeployment: solo cambian los campos de "versión vigente"; la publicación original no se toca', () => {
  const deployment = UPGRADED;
  const changed = DEPLOYMENT_FIELDS.filter((k) => deployment[k] !== UPGRADE_BASE[k]);
  assert.deepEqual(changed, ['packageId', 'packageVersion', 'sourceCommit', 'suiCliVersion', 'frameworkRev']);
  for (const key of ['originalPackageId', 'upgradeCapId', 'houseId', 'houseCapId', 'publishTxDigest', 'publishTimestamp', 'chainId']) {
    assert.equal(deployment[key], UPGRADE_BASE[key], key);
  }
  assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF');
  assert.deepEqual(deployment.upgrades, [{ version: 2, packageId: UPGRADED_PKG, txDigest: UPGRADED_DIGEST }]);
});

test('SEG-3: el json del upgrade no trae ninguna dirección de cuenta de la salida de la CLI', () => {
publish.test.mjs:1379:  assert.throws(() => checkUpgradeChain({ base: UPGRADE_BASE, chainId: 'cb1e492c' }), /el despliegue base es de otra cadena/);
publish.test.mjs:1381:    () => checkUpgradeChain({ base: UPGRADE_BASE, chainId: UPGRADE_LOCALNET_CHAIN_ID, pubfileChainId: 'cb1e492c' }),
publish.test.mjs:1564:  const otherChain = upgradeHarness({ files: { [SMOKE_PUBFILE]: PUBFILE_TEXT.replace('chain-id = "29e4faac"', 'chain-id = "cb1e492c"') } });
publish.test.mjs:1565:  await assert.rejects(() => commandUpgrade(LOCALNET_VALUES, otherChain.io), /el pubfile es de otra génesis \(chain-id cb1e492c\)/);
publish.test.mjs:1571:  const otherBase = upgradeHarness({ files: { [DEPLOYMENTS_LOCALNET]: JSON.stringify({ ...UPGRADE_BASE, chainId: 'cb1e492c' }, null, 2) } });
publish.test.mjs:1915:    ['chain id de otra cadena que la del base', { 'chain-id': 'cb1e492c' }, undefined, /el despliegue base es de otra cadena/],
exit=1
$ bash -c cd <repo>/contracts/scripts && /usr/bin/grep -nE 'computationCost|storageCost|storageRebate|checkpoint|gasUsed|1797[0-9]{9}|[0-9]{10,}' deployment.test.mjs publish.test.mjs | /usr/bin/grep -vE '0x[0-9a-f]{64}' | cut -c1-220
deployment.test.mjs:41:const TIMESTAMP_MS = '1797270910028';
deployment.test.mjs:400:    timestampMs: '1795153813508',
deployment.test.mjs:407:    timestampMs: '1797291066337',
deployment.test.mjs:465:  assert.throws(() => parseUpgradeDryRunOutput({ ...structuredClone(UPGRADE_DRY_RUN_TEST_SHAPE), effects: {} }), /gasUsed/);
exit=0
$ bash -c stat -c '%y %s %n' <HOME real>/.sui/sui_config/client.yaml && ls -la <HOME real>/.sui/sui_config/ && sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12 && du -sk <HOME real>/.move
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
total 12
drwx------ 2 <usuario> <usuario> 4096 Oct 30 16:04 .
drwx------ 3 <usuario> <usuario> 4096 Oct 30 16:04 ..
-rw-rw-r-- 1 <usuario> <usuario>  244 Oct 30 17:52 client.yaml
ef12fd09615f
229136	<HOME real>/.move
exit=0
$ bash -c ss -ltn | /usr/bin/grep ':9000 '; ss -ltn | /usr/bin/grep -c ':19000 '; ss -ltn | /usr/bin/grep -c ':8090 '
LISTEN 0      4096              0.0.0.0:9000       0.0.0.0:*   
LISTEN 0      4096                 [::]:9000          [::]:*   
0
0
exit=1
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ git -C <repo> status --porcelain --ignored
!! app/dist/
!! app/node_modules/
!! contracts/build/
!! node_modules/
exit=0
$ git -C <repo> stash list
exit=0
$ bash -c ps -eo pid,args | /usr/bin/grep -E 'sui (start|client|move)|suiup' | /usr/bin/grep -v grep | wc -l
0
exit=0
$ bash -c cd <repo>/contracts/tests && for f in coinflip duel game house; do /usr/bin/grep -cE '^\s*#\[test[],]' ${f}_tests.move; done
40
186
57
26
exit=0
$ git -C <repo> diff --stat origin/master -- contracts/sources
 contracts/sources/coinflip.move |  98 +++++
 contracts/sources/duel.move     | 830 ++++++++++++++++++++++++++++++++++++++++
 2 files changed, 928 insertions(+)
exit=0
$ git -C <repo> diff --stat 6f89dc3 3720b44 -- . :(exclude)documents
 .github/workflows/ci.yml           |  8 ++++----
 README.md                          |  4 ++--
 agents.md                          |  8 ++++----
 contracts/README.md                | 23 +++++++++++++++--------
 contracts/scripts/publish.test.mjs |  4 ++--
 5 files changed, 27 insertions(+), 20 deletions(-)
exit=0
$ bash -c cd <repo> && jq -c '{suiCliVersion,frameworkRev,sourceCommit,packageVersion,protocolVersion}' contracts/deployments/testnet.json; git ls-tree --name-only 26f2676 contracts/sources/; find app/src -name '*.test.ts' -o -name '*.test.tsx' | wc -l; sha256sum contracts/sources/house.move | cut -c1-64
{"suiCliVersion":"1.83.0-16d2dc1e05ed","frameworkRev":"05ad86a3e86c522deea116f80dc2bf2309a53363","sourceCommit":"26f267626d797f3b2b1939c0fec496103b6d135f","packageVersion":1,"protocolVersion":null}
contracts/sources/game.move
contracts/sources/house.move
97
e28bc3a4864cda32d7f5d7035dfb36979384fe12b90d0417df011c4fc47a5c25
exit=0
$ bash -c cd <repo>/contracts && /usr/bin/grep -n 'Si es mayor' README.md | cut -c1-80; /usr/bin/grep -n 'debe ser la PV del framework' README.md | cut -c1-120; /usr/bin/grep -n 'Sandbox de reloj' README.md | cut -c1-120
1468:   (`MAX_PROTOCOL_VERSION`; la CLI `1.86.0` cubre la PV 146). Si es mayor: 
1236:`protocolVersion` debe ser la PV del framework de `Move.lock` (`documents/STATUS.md` → Toolchain → Framework). Si e
638:  reconstrucción, tal como compiló, está en "Sandbox de reloj: fuente de referencia" (al final de esta sección). Los
650:#### Sandbox de reloj: fuente de referencia
990:   (CLI `1.86.0`) en #73**, con un sandbox `testgame` reconstruido en la TASK-3b, 3b.4 (fuente en "Sandbox de reloj:
exit=0
$ bash -c cd <repo> && P='"(sender|owner|AddressOwner|ObjectOwner|creator|opponent|acceptor|winner|cancelled_by|claimed_by)":[[:space:]]*"0x[0-9a-f]{64}"' && /usr/bin/grep -ohE "$P" contracts/scripts/fixtures/*.json | /usr/bin/grep -oE '0x[0-9a-f]{64}' | sort -u > <scratchpad>/direcciones-head-scripts.txt && /usr/bin/grep -ohE "$P" contracts/fixtures/*.json | /usr/bin/grep -oE '0x[0-9a-f]{64}' | sort -u > <scratchpad>/direcciones-head-fixtures.txt && cat <scratchpad>/direcciones-head-scripts.txt <scratchpad>/direcciones-head-fixtures.txt | sort -u > <scratchpad>/direcciones-todas.txt && wc -l < <scratchpad>/direcciones-head-scripts.txt && wc -l < <scratchpad>/direcciones-head-fixtures.txt && wc -l < <scratchpad>/direcciones-todas.txt
3
7
10
exit=0
$ bash -c cd <scratchpad> && /usr/bin/grep -c 'command not found' REPORTE_MULTIGAME_147.txt; /usr/bin/grep -nE 'Cannot run genesis|sui_config|Address already in use' REPORTE_MULTIGAME_147.txt | cut -c1-120
1
38:| `~/.sui/sui_config/client.yaml` | 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`; solo ese arch
206:- `~/.sui/sui_config/`: solo `client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, 12 hex `ef12fd09615f
213:- Guardas sobre este borrador: `grep -c 'command not found'` y `/usr/bin/grep -nE 'Cannot run genesis|sui_config|Add
420:$ stat -c %y %s %n <HOME real>/.sui/sui_config/client.yaml
421:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
423:$ ls -la <HOME real>/.sui/sui_config/
429:$ bash -c sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12
512:$ stat -c %y %s %n <HOME real>/.sui/sui_config/client.yaml
513:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
515:$ bash -c ls <HOME real>/.sui/sui_config/ && sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12
1836:$ bash -c stat -c '%y %s %n' <HOME real>/.sui/sui_config/client.yaml && ls -la <HOME real>/.sui/sui_config/ && sha2
1837:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
exit=0
$ bash -c stat -c '%y %s %n' <HOME real>/.sui/sui_config/client.yaml && ls -la <HOME real>/.sui/sui_config/ && sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12 && du -sk <HOME real>/.move
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
total 12
drwx------ 2 <usuario> <usuario> 4096 Oct 30 16:04 .
drwx------ 3 <usuario> <usuario> 4096 Oct 30 16:04 ..
-rw-rw-r-- 1 <usuario> <usuario>  244 Oct 30 17:52 client.yaml
ef12fd09615f
229136	<HOME real>/.move
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
exit=0
$ bash -c stat -c '%y %s %n' <HOME real>/.sui/sui_config/client.yaml && ls -la <HOME real>/.sui/sui_config/ && sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12 && du -sk <HOME real>/.move
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
total 12
drwx------ 2 <usuario> <usuario> 4096 Oct 30 16:04 .
drwx------ 3 <usuario> <usuario> 4096 Oct 30 16:04 ..
-rw-rw-r-- 1 <usuario> <usuario>  244 Oct 30 17:52 client.yaml
ef12fd09615f
229136	<HOME real>/.move
exit=0
$ bash -c ss -ltn | /usr/bin/grep ':9000 '; ss -ltn | /usr/bin/grep -c ':19000 '; ss -ltn | /usr/bin/grep -c ':8090 '; ps -eo pid,args | /usr/bin/grep -E 'sui (start|client|move)|suiup' | /usr/bin/grep -v grep | wc -l
LISTEN 0      4096              0.0.0.0:9000       0.0.0.0:*   
LISTEN 0      4096                 [::]:9000          [::]:*   
0
0
0
exit=0
$ git -C <repo> status -sb
## feature/issue-73-multigame
exit=0
$ git -C <repo> stash list
exit=0


---

## Parte 2 — TASK-2 (punto de control 2): nota del orquestador

**Verificaciones del orquestador (2026-12-28; todas de solo lectura salvo los dos gates baratos del punto 3, que no escriben en el árbol).**

1. *Auditoría mecánica de la transcripción del DEV* (`audit_dev.sh`; acumulada de la TASK-1 y la TASK-2, deduplicada por id: 182 comandos Bash distintos y 61 Write/Edit; la TASK-1 ya estaba auditada con 63 y 16). Heredoc 0, `sed -i` 0, `node -e`/`python3 -c` 0, `awk` con redirección 0, `pkill` 0, `docker` 0, `rm` 0, faucet/`new-address`/regenesis 0, `gh api -f`/`-X` 0, `suiup` 0, Railway/Chrome/`sudo`/segundo plano 0, `sui` sin `printf 'n\n' |` delante 0, git que modifica 0 (solo `status` y `stash list`). Lo que el auditor marca y es excepción permitida o desvío menor declarado: `echo $$ > "$SMOKE_DIR/sui.pid"` (excepción (i)); `printf 'n\n' |` de `suic`/`suic_v1`/`sui --version` (excepción (iii)); `cat <anexo> >> <reporte>` (armado); un `curl` GET a una URL pública de `raw.githubusercontent.com`; `sleep 3` tras el `kill`; los `:9000` de `ss -ltn` para anotar el servicio ajeno. **Desvíos menores de C-13, todos declarados por el DEV y sin efecto:** un `| tee house.v1.fields.json` (salida de `jq` hacia un archivo nuevo de `<SMOKE_DIR>`), un `printf "%s\n" "$ADMIN"` dentro de `<( … )` para comparar con `cmp` sin imprimir la cuenta, y un `echo "SIN-FUENTE …"` a pantalla dentro de un bucle de comprobación de hashes (no escribe nada). Las 28 líneas con `sui client` son todas `suic`/`suic_v1`, funciones de `<SMOKE_DIR>/env.sh` (escrito con Write y leído entero por el orquestador): fijan `SUI_CONFIG_DIR` y `HOME` de la génesis aislada, comprueban el sha256 completo del binario en cada llamada y `smoke_guard` exige que el env activo sea `localnet` con el RPC exactamente `http://127.0.0.1:19000`; ninguna corrió contra testnet ni contra la config por defecto. `test-publish`, `test-upgrade` y `sui start` solo sobre esa localnet. Los únicos archivos del repo editados con Edit son `deployment.test.mjs` (8 ediciones) y `publish.test.mjs` (5); las fixtures se copiaron con `cp`/`jq` (Q-10).
2. *Cierre*: ningún proceso `sui`, 19000 libre, el 9000 ajeno con las mismas dos líneas de escucha, `~/.sui` con una sola entrada (`client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`), `~/.move` 229136, sin stash, HEAD `61a5225`, y `git status` con exactamente los 7 archivos de la TASK-2 y ningún archivo nuevo.
3. *Comprobaciones propias sobre el árbol*: `git diff --stat` idéntico al del reporte (7 archivos, +150/−150). Las fixtures son coherentes entre sí: el `chainId` `75c818c8` es el mismo en `localnet-upgrade-base.deployment.json`, `localnet.upgraded.deployment.json` y `Published.upgrade-base.localnet.toml`; el paquete v1, el del upgrade y el `UpgradeCap` coinciden entre las cuatro; el json del upgrade trae `packageVersion` 2, `suiCliVersion` `1.86.1-a303423c9359`, `frameworkRev` del piso de la 146, el `sourceCommit` fijo de test y 24 `typeOrigins`; `localnet-upgrade-duel-coinflip.json` trae `success` y el `gasUsed` 1 061 000 000 / 87 301 200 / 2 621 738; `localnet-object-package.json` trae la versión 2 y `content.Package` con solo `id`, `linkage_table`, `type_origin_table` y `version`. Los literales de los dos tests son los valores de esas fixtures. **`node --test scripts/*.test.mjs` = 173 tests, 173 pasan, 0 fallan y `node scripts/publish.mjs check` = `1 despliegue(s) válidos y coherentes con Published.toml`**, corridos por el orquestador (el árbol sigue con los mismos 7 archivos).
4. *§R-6 y control de direcciones sobre el diff*: grep 3 (rutas, claves, usuario) y grep 4 (abreviaturas con puntos suspensivos): 0 y 0. Los IDs de 64 hex que el diff agrega son 7, todos de la génesis desechable de G-1: seis IDs de objeto o paquete y **una dirección de cuenta de esa génesis** (la del firmante, `ADMIN`), que aparece en 10 líneas `+` de `localnet-upgrade-duel-coinflip.json` (6 `AddressOwner`, 1 `owner`, 3 `sender`): es la salida cruda de la CLI, igual que la de `HEAD` con la génesis anterior. El control de C-7 excluye las fixtures por diseño (handoff, C-7 (i)); sobre el diff **sin** fixtures es 0 con el conjunto combinado de 15 y sobre las otras cuatro fixtures es 0 con el conjunto de G-1 (5). Esa dirección es de una cuenta efímera que nace y muere con la localnet aislada, no de una cuenta del dueño.

**Decisiones del orquestador sobre lo que pide el DEV (no hay STOP levantado).**

- **(a)** El **commit 1** (las cinco fixtures y los literales de los dos tests: los 7 archivos) se hace después de la revisión del MID de esta parte y antes de la TASK-3 (H-14).
- **(b)** Las dos rutas `effects.created.*.owner` de las fixtures de TASK-1a de upgrade (por el **largo** del arreglo `effects.created`: 2 contra 1) **no son S-8b**, igual que en 146 (`REPORTES_MULTIGAME_146.md`, revisión del MID y decisión del orquestador); la posición de la entrada `published` en `objectChanges` es un índice de arreglo, no una clave.
- **(c)** Upgrade pagado desde el saldo de dirección (2.8c): se acepta la forma distinta (`effects.accumulatorEvents`, `gasData.payment` vacío) y **no se pide otra corrida de `publish.mjs upgrade`**: la función pura `parseUpgradeOutput` lee bien las dos salidas reales (versión 3 y mismo `UpgradeCap`) y, si algo fallara después de un upgrade irreversible, el mensaje del script ya da la receta `record --upgrade`. La confirma el MAYOR en su revisión de la evidencia; si la objeta, es una corrida extra de G-2, no un cambio de script.
- **(d)** Costo y saldo (se le avisa al dueño en el chat): publicar 1 087 246 000 MIST; upgrade `E` 1 146 667 363, `R` 1 145 679 462, `B` 1 147 667 363, **idénticos a la PV 146**; desde el saldo de dirección `R` 1 145 679 363; preliminar `S1` 1,40 SUI y `S2` 2,55 SUI (el cálculo oficial es de 4.4).
- **(e)** Lo medido en 2.5b y 2.8 sobre el cobro de un upgrade que falla (1 061 000 262 MIST, no el presupuesto entero) y sobre la frase de `contracts/README.md:1500` queda para 4.1 (c) de la TASK-4 (el MAYOR esperaba ≈ 1 061 000 000 más el almacenamiento: se cumple).
- **(f)** El `<SMOKE_DIR>` de G-1 y los dos directorios `bc147-*` de la parte 1 se borran (ruta literal) solo con la autorización del dueño, después de guardar esta parte.

---

## Parte 2 — reporte del DEV (transcrito sin editar)

## Task completado: HANDOFF_MULTIGAME_147 — TASK-2 (punto de control 2, parte 2 de 4). TASK-3 (con 3b o 3b-min) y TASK-4: pendiente

**Diferencia de cómputo o `storageCost` respecto de la PV 146: NO.** Publicar (1.83.0) y upgrade real (1.86.1) dieron, cifra por cifra, las de la PV 146: publicar cómputo 1 041 000 000 / storage 46 246 000 / rebate 0 / presupuesto 1 088 246 000; upgrade cómputo 1 061 000 000 / storage 87 301 200 / rebate 2 621 738 / `E` 1 146 667 363 / `R` 1 145 679 462 / `B` 1 147 667 363 (`B − E` = 1 000 000). Las únicas cifras de storage distintas de esas son las del upgrade pagado desde el saldo de dirección (2.8c: storage 86 313 200, −988 000; rebate 1 633 837, −987 901), que no es una diferencia con la PV 146 (esa corrida no midió esa forma) sino la predicción de la regla 2.8c (7), cumplida. Detalle en "Costos y saldo".

> Fecha de la corrida: 2026-12-28. Alcance de esta sesión: solo la TASK-2 (pasos 2.1 a 2.10, G-1); no se abrió la TASK-3. Las salidas de cada comando están en los anexos que siguen a este texto (cada una lleva su línea `$ <comando>` y `exit=<código>`); rutas y usuario sustituidos por `<repo>`, `<HOME real>`, `<scratchpad>`, `<SMOKE_DIR>` (= `<scratchpad>/g1-147`), `<usuario>` y `<login GitHub>`. Las cuentas de la génesis se nombran solo por su rol (`ADMIN`, `A`, `B`, `C`); ninguna dirección de cuenta aparece en el texto ni en los anexos (control de C-7 más abajo).

### Lo que el orquestador tiene que leer primero

1. **G-1 completo, sin ningún STOP.** Localnet aislada del 19000 con la CLI 1.86.1 (hash comprobado en cada llamada), **PV de la localnet medida por gRPC = 147** (al abrir, `checkpointHeight` 201, y otra vez antes de cerrar, 3934), chain id corto `75c818c8`. El cliente 1.83.0 contra el nodo 1.86.1 / PV 147 **anda** (2.2 y 2.3): solo el aviso `[warning] CLI's protocol version is 140, but the active network's protocol version is 147`; ningún error de decodificación ni de versión de API (S-4 no se levanta).
2. **Costos de publicar y de upgradear: idénticos a la PV 146** (tabla "PV 146 → PV 147" en "Costos y saldo"): la predicción del MAYOR se cumple exacta. `computationCost − (1 000 000 + P)` = 0 con `P` = 1 060 000 000 (4 módulos + 2 dependencias leídos de `object-output.json` y del comando `Upgrade`).
3. **Dos mediciones nuevas del cobro de un upgrade que no llega a ejecutarse bien** (primeras de #73; "Costos y saldo"): (a) la sonda 2.5b con presupuesto 1 060 000 000 es **rechazada antes de ejecutar** (`Gas budget: 1060000000 is lower than min: 1061000000`; sin digest; saldo idéntico antes y después); (b) con 1 100 000 000 se **envía y falla con `InsufficientGas`**, con digest, y cobra **1 061 000 262 MIST** (cómputo 1 061 000 000 + storage 2 622 000 − rebate 2 621 738), **no** el presupuesto entero; (c) el reintento con el pubfile viejo (`PackageIDDoesNotMatch` en el comando 1) deja digest y cobra **los mismos 1 061 000 262 MIST** (`P` + 1 000 000 + 262). No S-5 (ninguna de las dos sondas tuvo éxito). Lo que `contracts/README.md:1500` dice ("se pierde el presupuesto entero") no es lo medido para este caso: queda para 4.1 (c), no se editó.
4. **Upgrade pagado desde el saldo de dirección (2.8c): éxito y todas las cifras de la regla (7) se cumplen** → no hay S-14. `gasData.payment` = `[]`; `E` = `E_ctl` = 1 146 667 363; `B` = 1 147 667 363; `computationCost` 1 061 000 000; `R` = 1 145 679 363 = `R` de 2.6 − 99; la baja del saldo de dirección (5 000 000 000 → 3 854 320 637) = `R`. **Para el orquestador, sin editar ningún script (2.8c (6)):** la salida cruda de ese upgrade difiere en forma de la pagada con moneda: **clave nueva `effects.accumulatorEvents`** (arreglo de objetos con `accumulatorObj`, `address`, `operation`, `ty`, `value.integer`), `transaction.data.gasData.payment` vacío (desaparecen las claves de sus elementos) y largos de array menores (`effects.mutated` 2→1, `effects.modifiedAtVersions` 2→1, `objectChanges` 3→2); `objectChanges` trae **un solo `published`** y el `UpgradeCap` como `mutated`. **La función pura `parseUpgradeOutput` de `deployment.mjs` (la que usa `publish.mjs`) la lee bien** (probada sobre las dos salidas con una sonda de solo lectura; anexo 2.8c): devuelve paquete v3, versión 3 y el mismo `UpgradeCap`. El JSON de `tx-block` **no trae** campo de expiración (ni en `.transaction.data` ni en `.transaction`): no es STOP.
5. **Juntar monedas, las dos formas (2.8b), medidas:** `merge-coin` con una tercera moneda de gas: éxito, `gasUsed` 1 000 000 + 1 976 000 = 2 976 000; PTB `--merge-coins gas "[@<ID>]" --gas-coin @<ID>`: éxito, 1 000 000 + 988 000 = 1 988 000 (dry run previo: estimado 2 988 000 con el colchón de la CLI). La sintaxis del PTB pide `@` también en `--gas-coin` (el primer intento sin `@` falló en el parser del PTB, sin transacción: no es STOP).
6. **Fixtures del grupo R recapturadas (Q-10 = recaptura real) y literales editados; los 7 rojos pasan a verde por la causa real:** `node --test scripts/*.test.mjs` = **173 tests, 173 pasan, 0 fallan**; `check` = `1 despliegue(s)…`; `npm test -w app` = **97 archivos, 2138 tests, 0 fallos** con las fixtures nuevas. Árbol: **7 archivos modificados** (las 5 fixtures y los dos tests), nada más. H-A resuelta: `deployment.test.mjs:568` editado como un literal más; el digest viejo completo no aparece en ningún otro archivo fuera de `documents/`.
7. **Formas (2.8 (2) y 2.9 (1)):** sin claves distintas, salvo lo que 146 ya declaró (2 rutas `effects.created.*.owner` de `localnet-upgrade-dry-run.json` y de `localnet-upgrade.json`, por el **largo** del arreglo `effects.created`: 2 en la fixture de TASK-1a, 1 en el upgrade real; **no las traté como S-8b**, igual que en 146; pido que lo confirmen) y la posición de la entrada `published` en `objectChanges` de `localnet-upgrade-duel-coinflip.json` (índice 1 en `HEAD`, 2 ahora; es un índice de arreglo, no una clave).
8. **Observación para que la tenga el orquestador (sin explicar, no concluyo causa):** la publicación del v1 con el cliente 1.83.0 usó las **5 monedas** de `ADMIN` como pago de gas (`gasData.payment` de 5) y dejó una sola moneda; el upgrade de 2.6, la sonda 2.5b (b), el reintento y las dos formas de juntar monedas usaron 1 moneda (`gasData.payment` de 1), y el upgrade de 2.8c ninguna. Dato para U2.5, no para el costo.
9. **Sin STOPs.** Decisiones que pido: ver "STOPs levantados y decisiones".

### Branch (con SHA corto del HEAD) y árbol de partida

- Worktree `<repo>`, rama `feature/issue-73-multigame`, **HEAD `61a5225`** (`61a52250beca76b6e4e94d558a39abcc2842fedd`) = `093353b` + dos commits **solo de docs** (`dd0628a`: D-20261228-01/02 en `DECISIONES.md`; `61a5225`: la parte 1 en `documents/REPORTES_MULTIGAME_147.md`; `git diff --stat 093353b 61a5225` en el anexo 2.0: dos archivos de `documents/`). C-2 cumplido.
- `git status -sb` limpio al arrancar (lo vi en la primera llamada de la sesión, que no pasó por `capture.sh`; no se pega) y, **al entregar, solo los 7 archivos de la TASK-2** (anexo 2.10).
- Scripts auxiliares verificados con `sha256sum` contra el mensaje de reanudación antes de usarlos y vueltos a verificar al armar este reporte (anexo 2.0): `capture.sh` `a60728ef3ca450ef67fdbab7b3c9723c0bae65a22f16192efe43467bbb23e396`, `forma.sh` `1f367e0b8341964ecea9163e37985e6d000ff0c410dce5952738d9c4612a7e7d`, `audit_dev.sh` `dff8ab1afa2d028547da1e06ca14ff5c8fcf302dc8a804919cc18e9e1f83697c` (coinciden; S-10 no se levanta).
- Node `v26.13.0`; CLI de la red y del upgrade `sui 1.86.1-a303423c9359` (sha256 `2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c`); cliente de v1 `sui 1.83.0-16d2dc1e05ed` (sha256 `29e1beb96434d0d2e00642929dbab1d8813039b80c3eb514bbae2751fb2648fa`); los dos hashes se comprueban **dentro de las funciones** `sui_ok`/`sui_v1_ok` de `env.sh` en cada llamada (C-3); `sui --version` de los dos en el anexo 2.2.

### Archivos modificados/creados

`git status --short` al entregar (anexo 2.10) y `git diff --stat` (anexo 2.9-check):

```
 contracts/scripts/deployment.test.mjs              |  24 ++---
 .../fixtures/Published.upgrade-base.localnet.toml  |   8 +-
 .../scripts/fixtures/localnet-object-package.json  |  56 +++++------
 .../fixtures/localnet-upgrade-base.deployment.json |  16 ++--
 .../fixtures/localnet-upgrade-duel-coinflip.json   | 106 ++++++++++-----------
 .../fixtures/localnet.upgraded.deployment.json     |  70 +++++++-------
 contracts/scripts/publish.test.mjs                 |  20 ++--
 7 files changed, 150 insertions(+), 150 deletions(-)
```

(Copia de la salida real del anexo 2.9-check.) `git diff --numstat` de los dos tests: `deployment.test.mjs` +12/−12 y `publish.test.mjs` +10/−10. Sin archivos nuevos en el repo. **No se tocó** `contracts/README.md`, `documents/` (ni `REPORTES_MULTIGAME_147.md` ni `STATUS.md:203`), `contracts/sources`, `contracts/tests`, `Move.toml`, `Move.lock`, `Published.toml`, `deployments/testnet.json` (`cmp` con las copias de 1.0: iguales tras 2.6), `publish.mjs`, `deployment.mjs`, las fixtures de forma de TASK-1a, `localnet.deployment.json`, `Published.localnet.toml`, `contracts/fixtures/*`, `app/**`, `ci.yml`.

### Qué se implementó (3 líneas máx)

- G-1 sobre la PV 147: v1 con el cliente 1.83.0, upgrade con la 1.86.1, costo (publicar, dry run, real, sonda de presupuesto bajo, reintento, juntar monedas, upgrade pagado desde el saldo de dirección) y formas de todas las salidas.
- Recaptura real de las 5 fixtures del grupo R y edición de los literales de `deployment.test.mjs` y `publish.test.mjs` (ninguna aserción, matcher ni fórmula cambió): 173/173/0 y `app` 97/2138/0.

### Tests y gates (output pegado COMPLETO en los anexos; paths con placeholders)

- **Tabla `ruta → viejo → nuevo` de cada literal cambiado.** Los valores nuevos salen de `jq`/`grep` sobre las fixtures nuevas (anexo 2.9-tabla; el comando que la armó, en 2.9-tabla-comando; el diff real de los dos tests en 2.9-difftests). Los valores viejos son los de `viejo-g1.txt` (1.7).

| Archivo:línea | Qué | Viejo | Nuevo | Fuente (`jq`) |
|---|---|---|---|---|
| `deployment.test.mjs:356` | comentario | `CLI 1.86.0 sobre un v1 compilado con la 1.83.0; …` | `CLI 1.86.1 sobre un v1 compilado con la 1.83.0; …` | — |
| `deployment.test.mjs:371` `ORIGINAL_PKG` | `.originalPackageId` | `0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672` | `0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c` | `localnet-upgrade-base.deployment.json` |
| `deployment.test.mjs:372` `UPGRADED_PKG` | `.packageId` | `0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0` | `0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036` | `localnet.upgraded.deployment.json` |
| `deployment.test.mjs:373` `UPGRADED_CAP` | `.upgradeCapId` | `0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2` | `0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054` | `localnet.upgraded.deployment.json` |
| `deployment.test.mjs:374` `UPGRADED_DIGEST` | `.upgrades[0].txDigest` | `PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv` | `3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E` | `localnet.upgraded.deployment.json` |
| `deployment.test.mjs:377` `UPGRADE_META.suiCliVersion` | `.suiCliVersion` | `1.86.0-dea419e6261a` | `1.86.1-a303423c9359` | `localnet.upgraded.deployment.json` |
| `deployment.test.mjs:407` | `.timestampMs` | `1797291066337` | `1798494669229` | `localnet-upgrade-duel-coinflip.json` |
| `deployment.test.mjs:568` | `.publishTxDigest` (H-A) | `BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF` | `D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14` | `localnet-upgrade-base.deployment.json` |
| `deployment.test.mjs:706` | prefijo del regex de `PKG` del upgrade | `0x5fc4` | `0x8645` | 6 primeros caracteres de `UPGRADED_PKG` |
| `deployment.test.mjs:743, :749, :792` | `chainId` | `29e4faac` | `75c818c8` | `.chainId` de las dos fixtures |
| `publish.test.mjs:1045` `ORIGINAL_PKG` | idem `:371` | `0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672` | `0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c` | idem |
| `publish.test.mjs:1046` `UPGRADED_PKG` | idem `:372` | `0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0` | `0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036` | idem |
| `publish.test.mjs:1047` `UPGRADE_CAP` | idem `:373` | `0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2` | `0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054` | idem |
| `publish.test.mjs:1048` `UPGRADE_DIGEST` | idem `:374` | `PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv` | `3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E` | idem |
| `publish.test.mjs:1049` `UPGRADE_LOCALNET_CHAIN_ID` | `.chainId` | `29e4faac` | `75c818c8` | idem |
| `publish.test.mjs:1050` `REAL_SUI_VERSION_OUTPUT` | `sui --version` de la CLI de `ci.yml` | `'sui 1.86.0-dea419e6261a\n'` | `'sui 1.86.1-a303423c9359\n'` | `ci.yml:18-25` (1.1c de la parte 1) |
| `publish.test.mjs:1475, :1849, :1887` | `suiCliVersion` del meta / flag `sui-cli-version` | `1.86.0-dea419e6261a` | `1.86.1-a303423c9359` | `localnet.upgraded.deployment.json` |
| `publish.test.mjs:1564` | **solo el primer argumento** del `.replace` | `'chain-id = "29e4faac"'` | `'chain-id = "75c818c8"'` | `.chainId` (H-D: el segundo argumento y los demás `cb1e492c` de `:1379, :1381, :1565, :1571, :1915` no cambian) |

  **No cambiaron, como dice el mapa de 1.6:** `deployment.test.mjs:1, :41, :43, :44-45, :257, :400, :750` y `publish.test.mjs:69, :1090, :1786` (`SUI_CLI_VERSION`/`N`/`toolchain` de fixtures de forma de TASK-1a o de la fila de `HEAD` que no es de G-1). `publish.test.mjs:1051` (`HEAD_SHA`) tampoco.

- **H-A, la lista que pidió el orquestador (grep mecánico del digest viejo completo en los dos tests, anexo 2.9-digest):** el literal `BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF` aparece **solo en `deployment.test.mjs:568`** (no hay copia en `publish.test.mjs`). Las líneas que **leen o comparan** el `publishTxDigest` del v1 **sin literal** (lo toman de la fixture, así que se actualizan solas): `deployment.test.mjs:565-566` (el bucle `for (const key of ['originalPackageId', … 'publishTxDigest', …])` que compara `deployment[key]`, el json del upgrade, con `UPGRADE_BASE[key]`) y `publish.test.mjs:1504-1506` (el mismo bucle, sobre el json que escribe `commandUpgrade`). `deployment.test.mjs:186` usa `DIGEST` (un literal de test sin relación con G-1). Tras la edición, el mismo grep sobre el repo (fuera de `documents/`) no da ningún acierto del digest viejo (anexo 2.9-busqueda-despues).
- **Los 7 rojos de la parte 1 pasan a verde por la causa real** (`REAL_SUI_VERSION_OUTPUT` = la CLI de `ci.yml`): variante A `:1450` y las seis "en testnet" `:1671, 1690, 1720, 1766, 1806, 1822`, cada una con `✔` por nombre (anexo 2.9-siete).
- **`node --test scripts/*.test.mjs` (Node `v26.13.0`): `tests 173`, `pass 173`, `fail 0`, `cancelled 0`** (salida completa en el anexo 2.9-tests). **`node scripts/publish.mjs check` = `1 despliegue(s) válidos y coherentes con Published.toml`** (con `contracts/deployments/localnet.json` movido, `ls deployments` = `testnet.json`; anexo 2.9-check).
- **`npm test -w app` con las fixtures nuevas de G-1 ya escritas:** `Test Files 97 passed (97)`, `Tests 2138 passed (2138)` (anexo 2.9-app); `app/src/sui/config.test.ts` lee entera `localnet.upgraded.deployment.json`.
- **Contracts (build/lint/test de Move):** no se corrieron en la TASK-2 (no hay cambio de fuentes ni de `Move.lock`); `Move.lock`, `Published.toml` y `deployments/testnet.json` con `cmp` contra las copias de 1.0 después de 2.6: **iguales** (anexo 2.6), y `git status` limpio en `contracts/` salvo lo de arriba.

### Verificación manual / smoke 🧪 (G-1, pasos 2.1 a 2.10)

**2.1 Localnet (Receta P).** `ss -ltn`: 9000 ajeno escuchando (2 líneas de escucha, línea base guardada), 19000 libre (conteo 0). `env.sh` escrito con Write (con `sui_ok`, `sui_v1_ok`, `smoke_guard_pre`, `smoke_guard`, `smoke_guard_v1`, `suic`, `suic_v1`, `act_as`). Génesis con `sui_ok &&` delante y sin ningún `suic` (exit 0); `~/.sui` idéntico justo después (12 hex `ef12fd09615f`, solo `client.yaml`; esa guarda se corrió sin `capture.sh`). `exec "$SUI" start --network.config … --fullnode-rpc-port 19000` como comando en segundo plano del harness con `sui_ok &&` delante. **Dueño del puerto:** `kill -0` del PID de `sui.pid` OK y `ss -ltnp 'sport = :19000'` con `sui-v1.86.1` y **el mismo PID** (conteo `pid=<PID>,` = 1; anexo 2.1). `smoke_guard` en verde (alias `localnet` = `http://127.0.0.1:19000`), `active-env` `localnet`, chain id Base58 `8vmfhiCh5x1WJBQiZspN2esVxQWJ9eJYYhLSqyUEHoU1`, hex `75c818c8`. **`addresses.json` con 5 entradas (`jq '.addresses | length'` = 5)**, sin imprimirlo; `ids.env` con `ADMIN` (entrada 1), `A`, `B`, `C` (entradas 2, 3, 4) generado con `jq` desde `addresses.json`; el conjunto de direcciones de G-1 (`direcciones-g1.txt`, tamaño **5**) con `jq -r '.addresses[][1]' | sort -u`. **PV de la localnet MEDIDA por gRPC (`getServiceInfo` + `getEpoch` con la máscara `protocol_config.protocol_version`; sonda `probe/pv.mjs` escrita con Write, `node_modules` enlazado): `{"chainId":"75c818c8","epoch":"0","checkpointHeight":"201","server":"sui-node/unknown","protocolVersion":"147"}`** (anexo 2.1); otra vez al final, con altura 3934: también 147.

**2.2 Sonda de viabilidad del cliente 1.83.0 contra el nodo 1.86.1 / PV 147 (anexo 2.2): ANDA.** Los cuatro pasos en orden: `smoke_guard_v1` y `suic_v1 --json active-address` (= `ADMIN`, comparado sin imprimirlo); `suic_v1 --json gas` (misma forma que con la 1.86.1: `addressMistBalance`, `addressSuiBalance`, `gasCoins`; 5 monedas de 30 000 000 000 000 000 MIST); `chain-identifier` (hex `75c818c8`, igual al de la 1.86.1); dry run de `test-publish --build-env testnet --pubfile-path <SMOKE_DIR>/Pub.v1.dry.toml --dry-run` desde `<SMOKE_DIR>/v1/contracts` (`git archive 26f2676 contracts`): `effects.status` `success`, cómputo 1 041 000 000, storage 46 246 000, rebate 0; después `test ! -e <SMOKE_DIR>/Pub.v1.toml` OK. Avisos del cliente (no son STOP, se declaran): `[warning] CLI's protocol version is 140, but the active network's protocol version is 147. … If publishing/upgrading returns a dependency verification error, then install the latest CLI version.` (sin error de verificación de dependencias después). Dos ruidos míos en el anexo: un filtro de `jq` mal escapado (`\.` dentro de un `-c` entre comillas) falló al compilar y el cliente 1.83.0, al escribir en una tubería cuyo lector ya había salido, imprimió `Broken pipe … Aborted (core dumped)` y `exit=3`; no es una falla del cliente contra el nodo, y el mismo paso se repitió bien en el comando siguiente.

**2.3 v1 con la 1.83.0 y su costo (anexos 2.3 y 2.3b).** `act_as "$ADMIN"`, `test-publish --build-env testnet --pubfile-path <SMOKE_DIR>/Pub.v1.toml` (exit 0): digest `D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14`, `timestampMs` `1798494513902` (`2026-12-28T21:48:33.902Z`), paquete `0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c` versión 1, módulos `game` y `house`; creados `UpgradeCap`, `House`, `Publisher` y `HouseCap`. **Medida 1:** `gasUsed` cómputo 1 041 000 000, storage 46 246 000, rebate 0 → neto **1 087 246 000**; `gasData.price` 1000, `gasData.budget` **1 088 246 000**. **Igual que la PV 146** (§1: 1 041 000 000 / 46 246 000 / `B_pub` 1 088 246 000). `record` **sin `--out`** con `test ! -e <SMOKE_DIR>/meta.json` antes, `--chain-id 75c818c8 --source-commit 26f267626d797f3b2b1939c0fec496103b6d135f --sui-cli-version 1.83.0-16d2dc1e05ed --framework-rev 05ad86a3e86c522deea116f80dc2bf2309a53363`; escribió `contracts/deployments/localnet.json` (ignorado por git), copiado a `<SMOKE_DIR>/base.deployment.json` **antes** de upgradear (`schemaVersion 1`, `packageVersion 1`, `sourceCommit` = `26f2676`, `suiCliVersion` `1.83.0-16d2dc1e05ed`, `frameworkRev` `05ad86a3e86c522deea116f80dc2bf2309a53363`). `House` leída antes (`suic --json object`): `version` 1, `fee_rate` 0.0, `fees_collected` "0", `min_bet` 1000000, `max_bet` 50000000000. Pago de gas del publish: **5 monedas** (`gasData.payment` de 5), una sola moneda después (149 999 998 912 754 000 MIST = 150 000 000 000 000 000 − 1 087 246 000).

**2.4 Pubfiles (Receta U; anexo 2.4).** Cuatro copias de `Pub.v1.toml` hechas con `cp` y con Edit **solo en la línea `source`** (`diff` contra el original: 2 líneas, la de `source`): `Pub.v1.repo.toml` y `Pub.v1.retry.toml` (`source.local` = `<repo>/contracts`), `Pub.v1.fixture.toml` (`<REPO>/contracts`) y **`Pub.v1.probe.toml`** (nueva, `<repo>/contracts`).

**2.5 Dry run del upgrade por el script (medida 2: `E`; anexo 2.5).** `sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs upgrade --network localnet --pubfile-path <SMOKE_DIR>/Pub.v1.repo.toml --out <SMOKE_DIR>/upgraded.A.json --dry-run` desde `<repo>/contracts`: **`Dry run ok. Gas estimado: 1146667363 MIST.`**, exit 0, `git status` sin cambios. Crudo (`dry-run-output.json`): `status` `success`, `computationCost` 1 061 000 000, `storageCost` 87 301 200, `storageRebate` 1 633 837, `nonRefundableStorageFee` 163 → **`E` = 1 146 667 363 = la `E` de la PV 146** (§1).

**2.5b Sonda de presupuesto bajo, dos presupuestos (informativa; antes de 2.6; anexo 2.5b).** `suic test-upgrade --help` confirma `--gas-budget <GAS_BUDGET>` (en MIST). Con `Pub.v1.probe.toml`, desde `<repo>/contracts`, `act_as "$ADMIN"`:

| Punto | `--gas-budget` | Resultado | Digest | Saldo de la moneda de gas de `ADMIN` antes → después |
|---|---|---|---|---|
| (a) | 1 060 000 000 (= `P`) | **rechazado antes de ejecutar:** `Gas selection failed … Error checking transaction input objects: Gas budget: 1060000000 is lower than min: 1061000000` | **sin digest** | 149 999 998 912 754 000 → 149 999 998 912 754 000 (**idéntico**) |
| (b) | 1 100 000 000 | **enviado y fallido:** `Error executing transaction 'AK9fHbGELBfimXcfAfoe9trEhE8oJZesxhV8eXmiqj6N': InsufficientGas`; `tx-block`: `status` `failure`, `error` `InsufficientGas` | `AK9fHbGELBfimXcfAfoe9trEhE8oJZesxhV8eXmiqj6N` | 149 999 998 912 754 000 → 149 999 997 851 753 738 (**−1 061 000 262**) |

`gasUsed` de (b) (`jq` solo de `.effects.gasUsed` y `.effects.status`): cómputo **1 061 000 000**, storage **2 622 000**, rebate **2 621 738**, `nonRefundableStorageFee` 262 → **neto 1 061 000 262**, que coincide con la baja del saldo; `gasData.budget` de la transacción 1 100 000 000, `price` 1000. **El mínimo que informa el nodo en (a) es 1 061 000 000** = `P` + 1 000 000, como predijo el MAYOR. **Contra lo que esperaba el MAYOR (no medido):** "≈ 1 061 000 000 más el almacenamiento de los objetos mutados, y no 1 100 000 000" → **medido 1 061 000 262** (cargo + cómputo + un storage neto de 262 MIST). Ninguno de los dos tuvo éxito: **S-5 no se levanta**. `git status` sin cambios tras las dos. El cobro de (b) bajó el saldo de `ADMIN` (se releyó antes de 2.6: S-12 no aplica, el saldo es de ~1,5 × 10^17 MIST).

**2.6 Upgrade real, variante A (medidas 3 y 4; anexos 2.6 y 2.7).** `sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs upgrade --network localnet --pubfile-path <SMOKE_DIR>/Pub.v1.repo.toml --out <SMOKE_DIR>/upgraded.A.json` (exit 0): digest `3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E`, `timestampMs` `1798494669229`, `packageVersion` 1 → **2**, paquete nuevo `0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036`, `typeOrigins` 24 (11 definidos en un upgrade), `sourceCommit` `61a52250beca76b6e4e94d558a39abcc2842fedd` (árbol limpio, HEAD real), `suiCliVersion` `1.86.1-a303423c9359`, `frameworkRev` `2177079a531428cdd05fc726d1fe539ea82ca34c`.
- **Costos:** `gasUsed` cómputo 1 061 000 000, storage 87 301 200, rebate 2 621 738, `nonRefundableStorageFee` 262 → **`R` = 1 145 679 462**; `gasData.budget` **`B` = 1 147 667 363**, `price` 1000; **`B − E` = 1 000 000** (= 1000 × el precio de gas). Baja del saldo de `ADMIN`: 149 999 997 851 753 738 → 149 999 996 706 074 276 = **1 145 679 462** (= `R`).
- **`P` con el recuento leído:** `object-output.json` crudo trae `module_map` con 4 módulos (`coinflip`, `duel`, `game`, `house`), `linkage_table` de 2, `type_origin_table` de 24 y `version` 2; el comando `Upgrade` de `upgrade-output.json` lista 2 dependencias (`jq` `.Upgrade[0] | length` = 2); el PTB son tres comandos (`MoveCall`, `Upgrade`, `MoveCall`). `P` = 1 000 000 000 + 10 000 000 × (4 + 2) = **1 060 000 000**; **`computationCost − (1 000 000 + P)` = 0**: la regla de la PV 143 se confirma para la PV 147.
- **Cadena:** `typeOrigins` **24 (13 del ID original + 11 del upgrade)** iguales entre `upgraded.A.json`, `object-output.json` (CLI) y `SuiGrpcClient` (sonda `probe/origins.mjs`, `getObject` con máscara `package`): `cmp` de las tres tablas ordenadas sin diferencias; 11 con `definingId` = el paquete nuevo. `UpgradeCap` leído con `suic --json object`: `version` 2, `package` = el ID nuevo, `policy` 0.0; **mismo `UpgradeCap`** (`0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054`). **`House` intacta:** `version` 1, `fee_rate` 0.0, `fees_collected` "0", `min_bet` 1000000, `max_bet` 50000000000 (`cmp` del recorte con el de 2.3: idéntico).
- **Pubfile reescrito por la CLI** (`Pub.v1.repo.toml`): `published-at` = el ID nuevo, **`version = 2`**, **`toolchain-version = "1.86.1"`**, `original-id` y `upgrade-capability` iguales. `git status` vacío; `cmp` de `Move.lock`, `Published.toml` y `deployments/testnet.json` con las copias de 1.0: iguales.

**Medida 5, comparación `PV 146 → PV 147` (todas las cifras en MIST; la columna PV 146 es `REPORTES_MULTIGAME_146.md:110-111` y §1 del handoff):**

| Cifra | PV 146 | PV 147 | Diferencia |
|---|---|---|---|
| Publicar: cómputo / storage / rebate | 1 041 000 000 / 46 246 000 / 0 | 1 041 000 000 / 46 246 000 / 0 | ninguna |
| Publicar: neto / presupuesto `B_pub` | 1 087 246 000 / 1 088 246 000 | 1 087 246 000 / 1 088 246 000 | ninguna |
| Upgrade dry run: cómputo / storage / rebate | 1 061 000 000 / 87 301 200 / 1 633 837 | 1 061 000 000 / 87 301 200 / 1 633 837 | ninguna |
| `E` (estimado de la CLI) | 1 146 667 363 | 1 146 667 363 | ninguna |
| Upgrade real: cómputo / storage / rebate | 1 061 000 000 / 87 301 200 / 2 621 738 | 1 061 000 000 / 87 301 200 / 2 621 738 | ninguna |
| `R` (neto real) | 1 145 679 462 | 1 145 679 462 | ninguna |
| `B` (presupuesto) / `B − E` | 1 147 667 363 / 1 000 000 | 1 147 667 363 / 1 000 000 | ninguna |
| `P` / `computationCost − (1 000 000 + P)` | 1 060 000 000 / 0 | 1 060 000 000 / 0 | ninguna |
| `gasData.price` | 1000 (= `referenceGasPrice` de testnet) | 1000 (= `referenceGasPrice` 1000, época 1327, parte 1) | ninguna; relación de precios 1 |

**2.7 `record --upgrade` y la fixture del json (anexo 2.7).** Con `--meta` (el `meta.json` que dejó `upgrade`): `cmp upgraded.A.json upgraded.record.json` **idénticos** (exit 0). Variante de fixture: `fx/` con **solo** `upgrade-output.json` y `object-output.json` (`test ! -e <SMOKE_DIR>/fx/meta.json`), `--chain-id 75c818c8 --source-commit ab61256275c31ba3d4050bed1e33c695159ca92a` (el de `git show HEAD:…/localnet.upgraded.deployment.json | jq -r .sourceCommit`) `--sui-cli-version 1.86.1-a303423c9359 --framework-rev 2177079a531428cdd05fc726d1fe539ea82ca34c`: `diff` contra la variante A = **solo `sourceCommit`** (`61a52250beca76b6e4e94d558a39abcc2842fedd` contra `ab61256275c31ba3d4050bed1e33c695159ca92a`; **no** vacío: sin S-9). `check` con la variante A copiada a `contracts/deployments/localnet.json`: **`2 despliegue(s) válidos y coherentes con Published.toml`**, y **enseguida** `test ! -e <SMOKE_DIR>/localnet.g1.json && mv contracts/deployments/localnet.json <SMOKE_DIR>/localnet.g1.json` (`cmp` con `upgraded.A.json`: idéntico; `ls deployments` = `testnet.json`).

**2.8 Reintento, su `gasUsed` y formas (anexos 2.8 y 2.8-formas).** (1) `suic --json test-upgrade --build-env testnet --pubfile-path <SMOKE_DIR>/Pub.v1.retry.toml` desde `<repo>/contracts` ⇒ `Error executing transaction '5mUmAzLut4zxvRibWGAVUGT4qzPuz3oeGSiSRFDA6yNw': PackageUpgradeError { upgrade_error: PackageIDDoesNotMatch { package_id: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c, ticket_id: 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036 } } in command 1` (no hubo éxito: S-5 no aplica; el error sale por la salida del comando y deja digest). **`tx-block` del digest, solo `jq` de `status`, `gasUsed` y `gasData.budget`:** `status` `failure` con el mismo error, cómputo **1 061 000 000**, storage **2 622 000**, rebate **2 621 738**, `nonRefundableStorageFee` 262 → **neto 1 061 000 262** (baja del saldo de `ADMIN`: 149 999 996 706 074 276 → 149 999 995 645 074 014 = 1 061 000 262), `gasData.budget` 1 062 988 163 (el que armó la CLI al no recibir `--gas-budget`). **Contra `P`:** `P` + 1 000 000 de cómputo + 262 de storage neto. Es la **primera medición** de "un upgrade enviado que falla durante la ejecución paga el cargo" (`contracts/README.md:1501, 1566, 1619` lo dan por "≈ 1,06 SUI, no medido"); **lo que el reintento no mide (H-1):** el error temprano, que desde la PV 147 también paga el cargo previo, **no se midió**: queda "según el fuente del tag, no medido". `Pub.v1.retry.toml` quedó sin reescribir (`version = 1`). (2) **Formas por formato** (la fixture de `HEAD` contra la salida real de G-1, antes de recapturar, con `forma.sh`):

| Fixture de `HEAD` ↔ salida real de G-1 | Resultado |
|---|---|
| `localnet-upgrade-dry-run.json` ↔ dry run crudo del script | **igual salvo 2 rutas** (`effects.created.*.owner` y `effects.created.*.owner.AddressOwner`): `effects.created` tiene **2** elementos en la fixture de TASK-1a (módulo de ensayo) y **1** en el upgrade real (el paquete); `objectChanges` 4 → 3 y el índice de `modules` 2 → 1. Es un **largo de arreglo**, no una clave distinta: declarado, **no tratado como S-8b** (igual que en 146; pido confirmación) |
| `localnet-upgrade.json` ↔ `upgrade-output.json` | lo mismo (2 rutas, `created` 2 → 1, `objectChanges` 4 → 3, índice de `modules` 3 → 2) |
| `localnet-upgrade-duel-coinflip.json` ↔ `upgrade-output.json` | **0 claves distintas**; en `arrays` solo el índice de la entrada `published` (`objectChanges.1.modules` → `objectChanges.2.modules`) |
| `localnet-object-package.json` ↔ `object-output.json` sin `module_map` | igual (0) |
| `Published.upgrade-before.localnet.toml` ↔ `Pub.v1.toml` | mismas claves (0 líneas de diferencia) |
| `Published.upgrade.localnet.toml` ↔ `Pub.v1.repo.toml` reescrito | mismas claves (0); `toolchain-version` pasa de `1.84.0` (fixture de TASK-1a, no se toca) a `1.86.1` (valor) |
| `Published.upgrade-base.localnet.toml` ↔ `Pub.v1.fixture.toml` | mismas claves (0) |
| `localnet-upgrade-retry-error.txt` ↔ texto del reintento | `grep -c "PackageUpgradeError { upgrade_error: PackageIDDoesNotMatch {"` = 1 en los dos |
| `localnet-type-origins-upgraded.json` | **N** (la fixture de TASK-1b es un objeto, no un arreglo: mi `jq 'length'` sobre ella dio error, anexo 2.8-formas; su forma la cubre 3.6 (2)) |

Las fixtures de forma de TASK-1a **no se tocaron**; no hay clave distinta en ninguna: S-8b no se levanta (con la lectura de arriba).

**2.8b Juntar monedas, las dos formas (anexos 2.8b-ayuda y 2.8b).** Con las 5 monedas de **`C`** (cada una de 30 000 000 000 000 000 MIST; `suic merge-coin --help` y `suic ptb --help` leídos antes).
- (1) `suic --json merge-coin --primary-coin <ID0> --coin-to-merge <ID1> --gas <ID2>` (una tercera moneda para el gas): digest `9VGttbVNXuAn2bTSkhbvgrpbdnGhxFXRY7vMrYF5EdEn`, `status` `success`, `gasUsed` cómputo 1 000 000, storage 1 976 000, rebate 0 → **2 976 000**. Saldos (solo `gasCoinId` y `mistBalance`): la primaria 30 000 000 000 000 000 → **60 000 000 000 000 000**; la juntada ya no existe; la de gas 30 000 000 000 000 000 → 29 999 999 997 024 000 (−2 976 000).
- (2) `suic --json ptb --merge-coins gas "[@<ID4>]" --gas-coin "@<ID3>"`: **dry run** primero (la salida es texto, no JSON, aun con `--json`; solo se pegaron las líneas sin cuentas: `Dry run completed, execution status: success`, storage 988 000, cómputo 1 000 000, rebate 0, `Estimated gas cost (includes a small buffer): 2988000 MIST`); **real** con `--summary` (para no traer cuentas): digest `CQJ1DYBiBCgwnvSmNYhQNuoESKcbQJsCLTpFoagqS8ks`, `status` success; `tx-block`: `gasUsed` cómputo 1 000 000, storage 988 000, rebate 0 → **1 988 000**. Saldos: la moneda de gas 30 000 000 000 000 000 + 30 000 000 000 000 000 − 1 988 000 = **59 999 999 998 012 000** (exacto); la juntada ya no existe. Sintaxis: `--gas-coin` pide `@` (el primer intento sin `@` no armó el PTB: `Expected an address … Addresses or object IDs require the character '@'`; sin transacción).
- Es lo único que 4.1 (c) puede afirmar sobre `contracts/README.md:1503-1510`.

**2.8c Upgrade pagado desde el saldo de dirección (H-15, M-13; anexo 2.8c).** Todo vive en `<SMOKE_DIR>/addr`; el repo y las fixtures no se tocaron (`git status` igual).
1. **Fuente y pubfile:** `test ! -e <SMOKE_DIR>/addr`, `mkdir`, `git archive HEAD contracts | tar -x -C <SMOKE_DIR>/addr`; `Pub.addr.toml` = copia de `Pub.v1.repo.toml` (**versión 2**, avanzado por 2.6) con Edit **solo** en `source` → `<SMOKE_DIR>/addr/contracts`.
2. **Antes y control (A-1):** `ADMIN`: 1 moneda de 149 999 995 645 074 014 MIST, saldo de dirección `addressMistBalance` = 0 (`addressSuiBalance` "0.00"). **Dry run de control** (con moneda) desde `<SMOKE_DIR>/addr/contracts`: `status` success, cómputo 1 061 000 000, storage 87 301 200, rebate 1 633 837 → **`E_ctl` = 1 146 667 363**.
3. **Dejar a `ADMIN` sin monedas y con poco saldo de dirección:** `suic send-funds --help` confirma `--to`, `--amount` y `--all-coins`. (a) `act_as "$ADMIN"`, `suic --json send-funds --to "$C" --all-coins`: digest `9M18qzJvM6kz9qLbjKihezNSscyZBcTY7VcwNfvfeuiE`, `status` success, `gasUsed` cómputo 1 000 000, storage 0, rebate 987 901 (`nonRefundableStorageFee` 99). Después: `ADMIN` con **0 monedas** y saldo de dirección 0. (b) `act_as "$C"`, `suic --json send-funds --to "$ADMIN" --amount 5000000000`: digest `GRjrj6XqcoztJbGADTPWwULqvPbs1iEZMkQZy8eahx5c`, `status` success, `gasUsed` cómputo 1 000 000, storage 0, rebate 2 963 704 (`nonRefundableStorageFee` 296). (c) `act_as "$ADMIN"`, `suic --json gas`: **0 monedas y saldo de dirección = 5 000 000 000** (= 0 + 5 000 000 000 exacto). Sin repetir (a): no quedaron monedas.
4. **Dry run y upgrade real** desde `<SMOKE_DIR>/addr/contracts`, **sin `--gas` ni `--gas-budget`**, como los lanza `publish.mjs:259`: dry run `status` success, cómputo 1 061 000 000, storage 87 301 200, rebate 1 633 837 → **`E` = 1 146 667 363 (= `E_ctl`)**. Real (salida JSON guardada con la redirección del propio comando en `<SMOKE_DIR>/addr/upgrade-output.addr.json`): digest **`T7kVALmhmyoDhZVxyvx98zsXMfe3FCgrTk7jAJCWNfL`**, éxito, paquete nuevo `0x49e4f95fbc35c709b736155444cc7536f9720e1f099e2aa4f96eaca898fe7497` **versión 3**; `Pub.addr.toml` reescrito con `version = 3`, `toolchain-version = "1.86.1"`, mismo `original-id` y mismo `upgrade-capability`; `UpgradeCap` leído: `version` 3, `package` = el ID nuevo, `policy` 0.0; `House` intacta (idéntica a la de 2.3).
5. **Evidencia sin cuentas (C-6), de `suic --json tx-block <digest>` con `jq` solo de estos campos:** `gasData.payment` = **`[]`** (largo 0: **lo paga el nodo desde el saldo de dirección**); `gasData.budget` **1 147 667 363** (= `E` + 1 000 000); `gasData.price` 1000; **expiración: no aparece** (ni `.transaction.data` ni `.transaction` traen el campo; no es STOP); `effects.status` success; `effects.gasUsed` cómputo 1 061 000 000, storage **86 313 200**, rebate **1 633 837**, `nonRefundableStorageFee` 163. Saldo de dirección **antes 5 000 000 000, después 3 854 320 637**: baja de **1 145 679 363**.
6. **Forma de la salida (A-6), `upgrade-output.addr.json` contra `upgrade-output.json` de 2.6 con `forma.sh`:** claves nuevas en `effects.accumulatorEvents` (`.*.accumulatorObj`, `.*.address`, `.*.operation`, `.*.ty`, `.*.value`, `.*.value.integer`) y ausentes las de los elementos de `transaction.data.gasData.payment` (`.*.digest`, `.*.objectId`, `.*.version`, `.*`), porque `payment` está vacío; largos: `payment` 1 → 0, `effects.mutated` 2 → 1, `effects.modifiedAtVersions` 2 → 1, `objectChanges` 3 → 2, `effects.accumulatorEvents` (nuevo) 1, e índice de `published` 2 → 1. **`objectChanges` trae un solo `published` y el `UpgradeCap` (`0x2::package::UpgradeCap`) como `mutated`** (en 2.6: 2 `mutated` —la moneda de gas y el `UpgradeCap`— y 1 `published`; ahora 1 y 1). **Se declara al orquestador (arriba) y no se edita ningún script.** Prueba extra de solo lectura: `parseUpgradeOutput` de `deployment.mjs` (importada por una sonda `probe/parse-upgrade.mjs`, sin tocar el repo ni la red) sobre las dos salidas: la de 2.6 da paquete v2 / versión 2 y la de 2.8c paquete v3 / versión 3, las dos con el mismo `upgradeCapId`.
7. **Tabla `E` / `R` / `B` de 2.8c contra la de 2.5/2.6 (con moneda) y la regla (A-2; predicción del MAYOR, no medición):**

| | 2.5 / 2.6 (moneda de gas) | 2.8c (saldo de dirección) | Regla (7) | ¿Se cumple? |
|---|---|---|---|---|
| `E` | 1 146 667 363 | 1 146 667 363 (`E_ctl` = 1 146 667 363) | `E` de 2.8c = `E_ctl` = `E` de 2.5 | sí |
| `B` | 1 147 667 363 | 1 147 667 363 | `E` + 1 000 000 | sí (`B − E` = 1 000 000) |
| `computationCost` | 1 061 000 000 | 1 061 000 000 | el de 2.6 | sí |
| storage | 87 301 200 | 86 313 200 | (baja 988 000) | −988 000 |
| rebate | 2 621 738 | 1 633 837 | (baja 987 901) | −987 901 |
| `R` | 1 145 679 462 | 1 145 679 363 | `R` de 2.6 − 99 | sí (diferencia 99) |
| baja del saldo de dirección | — | 1 145 679 363 | = `R` | sí |

   **Todo se cumple: no hay S-14.** Aritmética con `jq -n` en el anexo 2.8c (`R_diff` 99, `drop` 1 145 679 363).

**2.9 Recaptura del grupo R y literales (anexos 2.9a, 2.9-tabla, 2.9-difftests, 2.9-busqueda-*, 2.9-digest, 2.9-siete, 2.9-tests, 2.9-check, 2.9-app, 2.9-c7).**
1. **Las cinco fixtures con `cp`/`jq`** (nunca a mano): `localnet-upgrade-base.deployment.json` ← `<SMOKE_DIR>/base.deployment.json`; `localnet-upgrade-duel-coinflip.json` ← `<SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json` (la salida cruda de 2.6); `localnet-object-package.json` ← `jq 'del(.content.Package.module_map)' object-output.json` (conserva `content.Package` con exactamente `id`, `linkage_table`, `type_origin_table` y `version`); `localnet.upgraded.deployment.json` ← `<SMOKE_DIR>/upgraded.fixture.json`; `Published.upgrade-base.localnet.toml` ← `Pub.v1.fixture.toml`. Formato idéntico a las viejas (`jq . archivo | cmp - archivo` sin diferencias en las 4 viejas y en las 4 nuevas; `\n` final `0a`). **Forma contra `HEAD` (`shapeN`/`arrays`): igual** en las cuatro JSON salvo el índice de `published` en `localnet-upgrade-duel-coinflip.json` (`objectChanges.1.modules : 4` → `objectChanges.2.modules : 4`), y 0 diferencias de claves del `.toml`.
2. **Tabla `ruta → viejo → nuevo`:** la de arriba, de `jq` sobre las fixtures nuevas; las 39 filas fixture/ruta del anexo 2.9-tabla (viejo ↔ nuevo; `packageVersion`, `sourceCommit` del base y `frameworkRev` no cambian, y el `sourceCommit` de `localnet.upgraded.deployment.json` queda en el valor fijo de test `ab61256275c31ba3d4050bed1e33c695159ca92a`).
3. **Edit de los literales** (los de la tabla): ningún matcher, aserción ni fórmula cambió (anexo 2.9-difftests: las 12 líneas cambiadas de `deployment.test.mjs` y las 10 de `publish.test.mjs` son literales, un comentario y el primer argumento del `.replace` de `:1564`); los casos con `1.83.0` y las fixtures de forma no se tocan.
4. **Búsqueda mecánica de cada valor viejo y de los 6 primeros caracteres de cada ID viejo** (`viejo-g1-patrones.txt`: los 17 patrones, incluidos `0x1a15`, `0x5fc4`, `0x9904`, `0xc598`, `0xcc02`) con `git grep -nI -F -f`: **antes de editar** (con las fixtures ya nuevas) daba hits en los dos tests; **después** (anexo 2.9-busqueda-despues) quedan solo: `contracts/fixtures/*.localnet.json` (6 archivos de grupo D: `suiCliVersion` `1.86.0-dea419e6261a`, de la TASK-3), `deployment.test.mjs:43` (`SUI_CLI_VERSION`), `publish.test.mjs:69` (`N`), `contracts/scripts/fixtures/localnet.deployment.json:14` (fixture de forma de TASK-1a): **los mismos que el mapa de 1.6 permite**; y, en `documents/`, solo historia y los hits ya clasificados en la parte 1 (`COMPUERTA_PREUPGRADE_MULTIGAME.md`, `HANDOFF_MULTIGAME_146.md`, `REPORTES_MULTIGAME_146.md`, `REVISION_*`, `SMOKE_MULTIGAME.md:112` y `STATUS.md`, que son de la TASK-4 o del orquestador). **Ninguna afirmación vigente fuera del mapa: S-9 no se levanta.** Ningún ID, digest ni chain id viejo de G-1 queda fuera de `documents/`.
5. **`node --test`: 173/173/0** (anexo 2.9-tests; los 7 por nombre en 2.9-siete); **`check` = `1 despliegue(s)…`; `git diff --stat`** (anexo 2.9-check); **`npm test -w app` = 97 archivos / 2138 tests / 0 fallos** (anexo 2.9-app).
6. **Control de C-7 con el conjunto de G-1 (tamaño 5; anexo 2.9-c7):** conjuntos: `direcciones-g1.txt` 5, `direcciones-todas-147-2.txt` 15 (los 3 de las fixtures de `scripts`, los 7 de `contracts/fixtures` y los 5 de G-1; sin imprimirlos). Sobre `git diff -- . ':(exclude)contracts/fixtures' ':(exclude)contracts/scripts/fixtures'` (el diff sin fixtures) = **0**. Dentro de las fixtures: **10** líneas `+` con direcciones de G-1, todas en `localnet-upgrade-duel-coinflip.json` (la salida cruda de la CLI trae `sender` y `owner` de la génesis desechable, como en `HEAD`), y **0** en cada una de las otras cuatro fixtures.

**2.10 Cierre de G-1 (anexo 2.10):** ver "Cierre (C-14)".

### Costos y saldo (datos para 4.1 (c), 4.4 y Q-5; el cálculo de `S1`/`S2` es de la TASK-4)

- **Saldos de `ADMIN` en G-1 (una génesis desechable, no el saldo del owner):** inicio 5 monedas × 30 000 000 000 000 000 = 150 000 000 000 000 000 MIST; tras publicar 149 999 998 912 754 000; tras 2.5b (b) 149 999 997 851 753 738; tras 2.6 149 999 996 706 074 276; tras el reintento 149 999 995 645 074 014. S-12 (costo mayor que el saldo): no aplica.
- **Resumen por operación (neto = cómputo + storage − rebate; MIST):** publicar v1 1 087 246 000 (`B_pub` 1 088 246 000); dry run del upgrade `E` 1 146 667 363; upgrade real `R` 1 145 679 462 (`B` 1 147 667 363); upgrade real pagado desde el saldo de dirección 1 145 679 363 (`B` 1 147 667 363); sonda 2.5b (b) y reintento (fallo durante la ejecución, comando 1): **1 061 000 262** cada uno; rechazo al firmar (2.5b (a)): 0; `merge-coin` 2 976 000; PTB que junta sobre la moneda de gas 1 988 000.
- **Los tres tramos del presupuesto de un upgrade (para 4.1 (c), medidos):** (i) por debajo de `P` + 1 000 000 = 1 061 000 000: rechazo al firmar, sin digest, sin cobro; (ii) entre ese mínimo y el neto (1 145 679 462): enviado, `InsufficientGas`, cobra 1 061 000 262 (no el presupuesto entero); (iii) al neto o más: éxito. El "se pierde el presupuesto entero" de `contracts/README.md:1500` no se confirma para este caso.
- **Dato preliminar para Q-5 (el cálculo oficial lo hace la TASK-4; sin cifra de faucet ni saldo del owner):** `max(B, E, R)` = 1 147 667 363 → × 1,2 = 1 377 200 836 → redondeado hacia arriba a 0,05 SUI = **1,40 SUI** (`S1`); `S1` + `max(B, retry medido 1 061 000 262)` = 1,40 + 1,147667363 → **2,55 SUI** (`S2`). Coinciden con los de la PV 146 (1,40 y 2,55).
- **Sin explicar / "según el fuente del tag, no medido":** el error temprano que desde la PV 147 paga el cargo previo no se midió. No hay diferencia de cómputo ni de `storageCost` con la PV 146 que explicar.

### Control de direcciones de cuenta, solo conteos, y guardas

- `addresses.json` de G-1: **5** entradas (`jq '.addresses | length'` = 5; anexo 2.1); `direcciones-g1.txt`: 5; contra el diff sin fixtures: **0** (anexo 2.9-c7). Contra **este reporte** y contra **cada anexo `anexo-147-2.*`**: ver la sección §R-6 (se corre sobre el reporte armado).
- Guarda de `~/.sui/sui_config/` (solo `stat`, `ls -la`, 12 hex de `sha256sum`; nunca `cat`): al arrancar la sesión (anexo 2.0 re-corre solo lo de los scripts; la guarda inicial la vi en la primera llamada), **tras la génesis** (`client.yaml` 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`, único archivo; llamada sin `capture.sh`), tras cerrar la red y al final (anexo 2.10): **idéntica en todas**. `du -sk <HOME real>/.move` = **229136** (igual que en la parte 1).

### Desviaciones del handoff

- **Qué cambió:** (1) las llamadas de arranque de la sesión (hashes de scripts, `git status`, guarda de `~/.sui`, puertos, `node --version`) no pasaron por `capture.sh`; el anexo 2.0 re-corre lo que se podía repetir (hashes, HEAD, `git diff --stat 093353b 61a5225`); (2) la guarda de `~/.sui` tras la génesis se corrió sin `capture.sh` (resultado idéntico, declarado arriba); (3) el PTB de 2.8b imprime texto y no JSON (aun con `--json`), así que se usó `--summary` en el real y, del dry run, solo líneas sin cuentas (`sed -n` a otro archivo, excepción (ii)); (4) la sonda de 2.8c incluye una verificación extra no pedida: `parseUpgradeOutput` sobre las dos salidas; (5) el arreglo del primer intento del PTB (`--gas-coin` sin `@`); (6) un filtro de `jq` mal escapado en 2.2 (ver arriba).
- **Por qué (motivo técnico):** (1)-(2) eran verificaciones de arranque donde el valor útil es el resultado y los anexos 2.0 y 2.10 las repiten; (3) comportamiento de la CLI; (4) A-6 dice que el error de lectura llegaría después de lo irreversible: la función es pura y la prueba no toca nada; (5)-(6) errores de sintaxis míos o de la CLI, sin efecto en la cadena.
- **Verificación extra realizada:** `typeOrigins` por `SuiGrpcClient` (sonda `probe/origins.mjs`) contra el json y contra la CLI; PV de la localnet al abrir y al cerrar; recuento de monedas de pago por transacción (`gasData.payment`); `House` y `UpgradeCap` releídos después de 2.6 y de 2.8c; nombres de los 7 tests (2.9-siete).
- **Lo que el auditor mecánico va a marcar y por qué (no afirmo ningún recuento):** (a) `printf "%s\n" "$ADMIN"` dentro de `<( … )` en 2.2, para comparar la dirección activa con `ADMIN` con `cmp` sin imprimirla (un `printf` que no es la entrada de `sui`); (b) un `| tee house.v1.fields.json` en 2.3 para guardar y mostrar una salida de `jq` (contenido que produjo el comando, no texto a mano); (c) variables con prefijo `echo_` que escribí de más y no hacen nada (`echo_code=$?` en 2.2; `echo_unused=` y `echo_unused=0` en 2.8-formas y 2.9; `echo_skip=1` en una consulta sin captura; `echo_n=`), más un `cp /dev/null /dev/null` sin efecto que falló con "same file"; no son llamadas a `echo` pero el patrón de `audit_dev.sh` puede rozarlas; (d) `echo $$ > "$SMOKE_DIR/sui.pid"` (excepción (i)) y los `printf 'n\n' |` de `suic`/`suic_v1`/`sui --version` (excepción (iii)); (e) los `cat <anexo> >> <reporte>` de armado y `cat` de archivos del scratchpad solo para leer (`sui.pid`, un archivo de salida); (f) los `sed` sin `-i` hacia archivos nuevos (sustitución de rutas de los anexos y `sed -n` de extracción) y el `sed -E` dentro de un bucle de lectura que armó `nuevo-g1.txt`; (g) los `cp` de fixtures, `mkdir`, un `ln -s` del `node_modules` para la sonda (lo manda 2.1), un `mv contracts/deployments/localnet.json …` (lo manda 2.7), un `kill <PID de sui.pid>` (propio); (h) `:9000` de `ss -ltn` para anotar el servicio ajeno; (i) `sleep 3` tras el `kill`. **Los `echo GUARD-FAIL` de `env.sh`** están en un archivo escrito con Write (la plantilla de `agents.md` §3), no en un comando. No escribí ningún texto a mano con heredoc, `sed -i`, `node -e`, `python3 -c`, `tee` hacia un archivo de texto ni `awk` con redirección.

### Riesgos / pendientes

- Las 2 rutas `effects.created.*.owner` de las fixtures de TASK-1a de upgrade (largo del arreglo) siguen declaradas, no S-8b; si el orquestador las lee como S-8b, la decisión es suya (igual que en 146).
- Lo medido en 2.8c cambia la forma de la salida del upgrade (`effects.accumulatorEvents`, `payment` vacío); `parseUpgradeOutput` la lee bien, pero **`publish.mjs` no se corrió** con ese upgrade (la receta manda `suic` directo): si el orquestador quiere evidencia de punta a punta del script, sería otra corrida (decisión suya).
- `contracts/README.md:1500` ("se pierde el presupuesto entero") y `:1497-1503, :1501, :1566, :1619, :1503-1510`: lo medido está arriba; la edición es de 4.1 (c), no de esta TASK.
- **P-1:** el texto aprobado va en el mensaje de la TASK-4; aquí no se tocó `contracts/README.md`. H-B (localizador `grep -n 'debe ser la PV del framework'`) anotada para la TASK-4. H-C (`STATUS.md:203`) es del orquestador.
- La **TASK-3 no se abrió.** La localnet de G-1 está cerrada; `<SMOKE_DIR>` queda en el scratchpad hasta que el orquestador lo borre (necesita `base.deployment.json`, `upgraded.*.json` y `localnet.g1.json` solo para consulta; las fixtures ya están recapturadas).

### STOPs levantados y decisiones que pide al orquestador

- STOPs levantados: **ninguno** (revisados sin disparo: S-1 (PV de la localnet 147), S-4 (el cliente 1.83.0 anda contra el nodo 1.86.1), S-5 (el upgrade salió bien y las dos sondas no tuvieron éxito), S-7 (`~/.sui` idéntico), S-8 (la forma del `--json` no obliga a cambiar scripts), S-8b (sin claves distintas en las fixtures de forma, salvo el largo de arreglo ya declarado), S-9 (los tests fallaron solo por literales y se arreglaron con ellos), S-10 (hashes de scripts y del binario, dueño del puerto por PID, guardas), S-12 (saldo suficiente), S-14 (2.8c cumple la regla (7))).
- Decisiones: (a) revisar y guardar esta parte y hacer el **commit 1** (fixtures de G-1 y literales: los 7 archivos de arriba) antes de la TASK-3; (b) confirmar que las 2 rutas de largo de arreglo de TASK-1a no son S-8b (igual que 146); (c) tomar nota de las diferencias de forma de 2.8c y decidir si hace falta correr `publish.mjs upgrade` con el saldo de dirección más adelante (no se pidió aquí); (d) avisar al owner el saldo con las cifras de arriba (el cálculo de `S1`/`S2` queda para la TASK-4) y decidir sobre la frase de `contracts/README.md:1500` en 4.1 (c); (e) que el orquestador borre `<SMOKE_DIR>` de G-1 (ruta literal en mi respuesta; M-10: yo no borro) cuando haya guardado esta parte.

### §R-6: los 4 greps sobre este reporte y sus anexos, y control de direcciones

Corridos con `/usr/bin/grep -nE` sobre el **reporte armado** (texto y anexos 2.0 a 2.11) y sobre `git diff -U0` (líneas `+`); los comandos y sus salidas del diff y de las guardas están en el anexo 2.11. No hay archivos nuevos del repo (lo nuevo está en el scratchpad: anexos, sondas de `<SMOKE_DIR>/probe/`, copias).

| Grep | Sobre el reporte armado | Sobre el diff (`+`) | Clasificación |
|---|---|---|---|
| 1. `[0-9a-fA-F]{40,64}` | 111 líneas, 27 valores distintos | 92 líneas | **Todos públicos**: (a) IDs de objeto/paquete de la génesis desechable de G-1: paquete v1, v2 y v3, `UpgradeCap`, `House`, `HouseCap` y cinco monedas de la cuenta `C` (objetos, no direcciones de cuenta); (b) IDs de la génesis anterior, ya commiteados en las fixtures de `HEAD` (paquete original, paquete del upgrade, `UpgradeCap`, `House`, `HouseCap`), en la tabla `viejo → nuevo`; (c) sha256 de `capture.sh`, `forma.sh`, `audit_dev.sh` y de los binarios 1.83.0 y 1.86.1 (y de `forma.sh` en la tabla de 2.0); (d) SHAs de commit (HEAD, `26f2676`, el `sourceCommit` fijo de test) y revisiones del framework (`2177079a531428cdd05fc726d1fe539ea82ca34c`, `05ad86a3e86c522deea116f80dc2bf2309a53363`); (e) el SHA de `rustc` `48a229ceaefd4985c50990b14116b6d856af0985`, de la ruta de la biblioteca estándar en el mensaje de pánico del cliente 1.83.0 del anexo 2.2. Ninguno es clave ni dirección de cuenta |
| 2. `0x[0-9a-fA-F]{8,}` | 81 líneas, 17 valores distintos | 92 líneas | los 16 IDs de objeto/paquete de (a) y (b) (también salen en el grep 1) y un prefijo truncado de 10 caracteres de una moneda dentro de un mensaje de error de `jq` (anexo 2.8b) |
| 3. `suiprivkey\|mnemonic\|seed phrase\|/home/\|/Users/\|claude-[0-9]+\|-home-` | 2 aciertos | 0 | solo **citas del propio patrón**: esta fila y las líneas `$` del anexo 2.11 que lo corren (sin ellas, 0); rutas, usuario y login ya sustituidos en los anexos |
| 4. `[0-9a-fA-F]{4}(…\|\.\.\.)[0-9a-fA-F]{4}` | **vacío (0)** | 0 | ninguna abreviatura de hash o ID: todos van completos |

- **Por archivo del diff** (líneas `+` con un ID o hash de 40+ hex; anexo 2.11): `deployment.test.mjs` 3 y `publish.test.mjs` 3 (los tres IDs de cada test: paquete original, paquete del upgrade, `UpgradeCap`); fixtures: `Published.upgrade-base.localnet.toml` 3, `localnet-upgrade-base.deployment.json` 5, `localnet-upgrade-duel-coinflip.json` 22, `localnet-object-package.json` 26, `localnet.upgraded.deployment.json` 30. Todos son IDs/digests de objetos y paquetes de la génesis desechable (y, en `localnet-upgrade-duel-coinflip.json`, las direcciones de las cuentas de esa génesis que trae la salida cruda de la CLI: ver abajo).
- **Control de direcciones de cuenta (C-7), solo conteos; los conjuntos no se imprimen:** `addresses.json` de G-1 con **5** entradas (`jq '.addresses | length'` = 5; anexo 2.1); `direcciones-g1.txt` de tamaño **5**; `direcciones-todas-147-2.txt` de tamaño **15** (3 de las fixtures de `scripts` de `HEAD`, 7 de `contracts/fixtures` de `HEAD`, 5 de G-1). `grep -cFf` sobre (i) **el diff sin fixtures** (`git diff -- . ':(exclude)contracts/fixtures' ':(exclude)contracts/scripts/fixtures'`) = **0** (anexo 2.9-c7); (ii) **este reporte** = **0** (anexo 2.11, corrido antes de anexar 2.11; el final se repite abajo); (iii) **cada uno de los anexos `anexo-147-2.*`** = **0** (28 de 28 en 2.11 antes de 2.11 y 29 de 29 en la verificación final de abajo). En las fixtures, las únicas líneas `+` con direcciones del conjunto de G-1 son **10, todas en `localnet-upgrade-duel-coinflip.json`** (la salida cruda de la CLI trae `sender` y `owner` de la génesis desechable, como la de `HEAD`); en las otras cuatro fixtures, 0.
- **Rastros de ejecución accidental sobre este borrador (anexo 2.11):** `grep -c 'command not found'` sobre el reporte armado = 4 líneas, **todas citas del propio patrón** (esta línea, "Auditoría de C-13" y las dos del anexo 2.11 que lo corren); ninguna salida de shell con ese error; `Cannot run genesis|sui_config|Address already in use` acierta solo por la ruta `~/.sui/sui_config/` de las guardas (`stat`, `ls`, `sha256sum` de `client.yaml`: "Control de direcciones y guardas", "Cierre" y los anexos 2.10 y 2.11) y por la cita del patrón; **ninguno por una ejecución accidental de `sui`**. Guarda de `~/.sui` tras escribir este borrador (anexo 2.11): `client.yaml` 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`, único archivo; `~/.move` 229136 KB; 19000 libre; 9000 ajeno igual; `git status` con los 7 archivos de la TASK-2.

### Cierre (C-14), guardas y lo que el orquestador debe borrar

- **Lanzado en segundo plano:** un solo proceso, `sui start` (CLI 1.86.1) de la localnet de G-1, con `exec`, PID guardado en `<SMOKE_DIR>/sui.pid`. **Cierre:** `kill <PID de sui.pid>` (por PID, nunca por patrón); en otra llamada, `kill -0 <PID>` **falla**; el comando en segundo plano terminó con **código 144** (esperado ante SIGTERM; el harness lo marcó como fallido); `ss -ltn | grep -c ':19000 '` = **0** (19000 libre); el 9000 ajeno **igual que al empezar** (`diff` de `ss -ltn | grep ':9000 '` contra la línea base guardada: sin diferencias; 2 líneas de escucha); `ps` de procesos `sui-v1.86.1` propios = 0 (anexo 2.10). No quedan monitores ni procesos propios.
- `~/.sui/sui_config/`: solo `client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`: **idéntico**. `du -sk <HOME real>/.move` = 229136.
- `contracts/deployments/localnet.json`: **inexistente** (`test ! -e`; se movió en 2.7 a `<SMOKE_DIR>/localnet.g1.json`; `ls contracts/deployments` = `testnet.json`); `! compgen -G 'contracts/Pub.*.toml'` OK; `git status` solo con las 5 fixtures y los 2 tests; `git stash list` no se usó.
- **El DEV no borró nada** (ni `rm`, ni `rmdir`, ni `docker`). Para el orquestador, con ruta literal en mi respuesta (no aquí, porque el reporte va a un archivo versionado): el `<SMOKE_DIR>` de G-1 (`<scratchpad>/g1-147`, con la génesis y sus claves desechables, `v1/`, `addr/`, `tmp/battleship-upgrade-*`, `probe/` con el enlace a `node_modules`) y, de la parte 1, `<scratchpad>/bc147-1861` y `<scratchpad>/bc147-1860` si no los borró ya. Se **conservan** para las TASK siguientes: `capture.sh`, `forma.sh`, `audit_dev.sh`, las copias `*.antes`, `viejo-g1*.txt`, `direcciones-*.txt` (incluido el nuevo `direcciones-g1.txt` y `direcciones-todas-147-2.txt`), `lib147.rs`, `manifest147.json`, `nuevo-g1.txt` y los `anexo-147-*`/`raw-147-*`.

### Auditoría de C-13

- Ningún `echo` ni `printf` a pantalla fuera de las excepciones (i) y (iii); **el recuento lo da el orquestador con `audit_dev.sh`** (no afirmo un total). Los desvíos que conozco están en "Desviaciones" (el `printf` de `<( … )` de 2.2, el `tee`, las variables `echo_*` y el `cp /dev/null /dev/null`, los `cat … >> …` de armado).
- Guardas sobre este borrador: `grep -c 'command not found'` y `/usr/bin/grep -nE 'Cannot run genesis|sui_config|Address already in use'` (resultado en §R-6).

### Documentación

- READMEs / `agents.md` / `contracts/README.md` / `STATUS.md` actualizados: **no aplica** en la TASK-2 (las ediciones de documentos son de la TASK-4: 4.1, 4.2, 4.8; `STATUS.md:203` es del orquestador por M-12).
- **Snippet para `documents/STATUS.md` (parcial; lo completa la TASK-4 con G-2):** fila de G-1: CLI `1.86.1-a303423c9359` (PV 147 medida), v1 con `1.83.0-16d2dc1e05ed`, 2026-12-28; cliente 1.83.0 contra el nodo 1.86.1: **anda** (solo el aviso de la PV 140); costo del upgrade estimado **1 146 667 363**, real **1 145 679 462**, presupuesto **1 147 667 363** MIST (publicar 1 087 246 000); reintento fallido cobra **1 061 000 262**; presupuesto bajo: 1 060 000 000 **rechazado al firmar, sin cobro**, 1 100 000 000 **falla con `InsufficientGas` y cobra 1 061 000 262**; upgrade pagado desde el saldo de dirección: **con éxito, `payment` vacío, cifras según la regla de 2.8c (7)** (`R` 1 145 679 363); saldo propuesto `S1` 1,40 / `S2` 2,55 SUI (preliminar); `node --test` **173/173**; `app` **2138 tests en 97 archivos**; puerto 19000, 9000 ajeno intacto; cierre limpio. El resto del snippet (reglas del nodo, SEG-5, clique caliente, grupo D, `sui start` sale con 144 en G-2) queda "no medido" hasta la TASK-3.

### Datos para la compuerta que ya existen (M-11; el resto lo completa la TASK-4)

Upgrade de G-1 sobre la PV 147: versión 2, `typeOrigins` 24 (13 + 11) iguales a la cadena (CLI y gRPC), `House` intacta, `UpgradeCap` mismo y con `version` 2, pubfile reescrito con `toolchain-version = "1.86.1"`, `check` = `2 despliegue(s)…` con la variante A; costos idénticos a la PV 146; sondas de presupuesto y reintento medidos; upgrade desde el saldo de dirección con éxito. Pendiente: SEG-5, reglas del nodo, clique caliente, C2 y C4, costo de G-2 y del sandbox, `S1`/`S2` definitivos, qué no se re-midió, P-1.

---

## Anexos (salidas completas, en el orden de los pasos)

Índice: 2.0 hashes de scripts, HEAD y diff de docs · 2.1 dueño del puerto, guardas, chain id, `addresses.json` y PV · 2.2 sonda de viabilidad del cliente 1.83.0 · 2.3 publicar el v1, `record` y `House` · 2.3b monedas de pago por transacción · 2.4 pubfiles · 2.5 dry run del upgrade · 2.5b sonda de presupuesto bajo (dos presupuestos) · 2.6 upgrade real, `typeOrigins`, `UpgradeCap`, `House`, `cmp` y `git status` · 2.7 `record --upgrade`, fixture y `check` · 2.8 reintento y su `gasUsed` · 2.8-formas formas de las fixtures · 2.8b-ayuda y 2.8b juntar monedas · 2.8c upgrade pagado desde el saldo de dirección · 2.9a recaptura y formas · 2.9-tabla-comando y 2.9-tabla tabla `viejo → nuevo` · 2.9-difftests diff de los tests · 2.9-busqueda-antes y 2.9-busqueda-despues búsqueda mecánica · 2.9-digest H-A · 2.9-siete los 7 tests · 2.9-tests `node --test` · 2.9-check `check` y `git diff --stat` · 2.9-app `npm test -w app` · 2.9-c7 control de direcciones · 2.10 cierre · 2.11 guardas tras el borrador, greps §R-6 sobre el diff y control de direcciones.

$ bash -c sha256sum <scratchpad>/capture.sh <scratchpad>/forma.sh <scratchpad>/audit_dev.sh; git -C <repo> rev-parse HEAD; git -C <repo> log --oneline -4; git -C <repo> branch --show-current; git -C <repo> diff --stat 093353b 61a5225
a60728ef3ca450ef67fdbab7b3c9723c0bae65a22f16192efe43467bbb23e396  <scratchpad>/capture.sh
1f367e0b8341964ecea9163e37985e6d000ff0c410dce5952738d9c4612a7e7d  <scratchpad>/forma.sh
dff8ab1afa2d028547da1e06ca14ff5c8fcf302dc8a804919cc18e9e1f83697c  <scratchpad>/audit_dev.sh
61a52250beca76b6e4e94d558a39abcc2842fedd
61a5225 docs: add the #73 PV 147 DEV report, part 1 (#73)
dd0628a docs: record the 2026-12-28 owner decisions: P-1 text approved and PR #98 order (#73)
093353b docs: add the #73 PV 147 re-measurement handoff and its MAYOR reviews (#73)
3720b44 Merge master (11dc6bf) into feature/issue-73-multigame: CLI 1.86.1 and PV 147 (#94)
feature/issue-73-multigame
 documents/DECISIONES.md             |   14 +
 documents/REPORTES_MULTIGAME_147.md | 1989 +++++++++++++++++++++++++++++++++++
 2 files changed, 2003 insertions(+)
exit=0
$ bash -c D=<SMOKE_DIR>; P=$(cat $D/sui.pid); kill -0 "$P" && ss -ltnp "sport = :19000" | /usr/bin/grep -c "pid=$P,"; ss -ltn | /usr/bin/grep -c ":19000 "; ss -ltn | /usr/bin/grep -c ":9000 "; ps -o pid,comm -p "$P"
1
1
2
    PID COMMAND
2190254 sui-v1.86.1
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && suic active-env && suic chain-identifier && suic --json envs | jq -c "[.[0][] | {alias, rpc}], .[1]" && suic addresses --json > "$SMOKE_DIR/addresses.json" && jq ".addresses | length" "$SMOKE_DIR/addresses.json"
localnet
Base58: 8vmfhiCh5x1WJBQiZspN2esVxQWJ9eJYYhLSqyUEHoU1
Hex: 75c818c8
[{"alias":"localnet","rpc":"http://127.0.0.1:19000"},{"alias":"devnet","rpc":"https://fullnode.devnet.sui.io:443"}]
"localnet"
5
exit=0
$ bash -c cd <SMOKE_DIR>/probe && <HOME real>/.nvm/versions/node/v26.13.0/bin/node pv.mjs http://127.0.0.1:19000
{"chainId":"75c818c8","epoch":"0","checkpointHeight":"201","server":"sui-node/unknown","protocolVersion":"147"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && cd "$SMOKE_DIR/probe" && "$NODE" pv.mjs "$RPC_URL"
{"chainId":"75c818c8","epoch":"0","checkpointHeight":"3934","server":"sui-node/unknown","protocolVersion":"147"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && smoke_guard_v1 && sui_v1_ok && printf "n\n" | "$SUI_V1" --version && sui_ok && printf "n\n" | "$SUI" --version && act_as "$ADMIN" && suic_v1 --json active-address | jq -r . | cmp - <(printf "%s\n" "$ADMIN") && suic_v1 --json gas | jq -c "paths | map(tostring) | join(\".\")" | head -20
sui 1.83.0-16d2dc1e05ed
sui 1.86.1-a303423c9359
"gasCoins"
"gasCoins.0"
"gasCoins.0.gasCoinId"
"gasCoins.0.mistBalance"
"gasCoins.0.suiBalance"
"gasCoins.1"
"gasCoins.1.gasCoinId"
"gasCoins.1.mistBalance"
"gasCoins.1.suiBalance"
"gasCoins.2"
"gasCoins.2.gasCoinId"
"gasCoins.2.mistBalance"
"gasCoins.2.suiBalance"
"gasCoins.3"
"gasCoins.3.gasCoinId"
"gasCoins.3.mistBalance"
"gasCoins.3.suiBalance"
"gasCoins.4"
"gasCoins.4.gasCoinId"
"gasCoins.4.mistBalance"
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && smoke_guard_v1 && suic_v1 --json gas | jq -c "{paths: [paths | map(tostring) | join(\".\") | select(test(\"^gasCoins\\.0\\.|^address\"))], nCoins: (.gasCoins | length), balances: [.gasCoins[].mistBalance], addressMist: .addressMistBalance, addressSui: .addressSuiBalance}" && suic_v1 chain-identifier
jq: error: Invalid escape at line 1, column 4 (while parsing '"\."') at <top-level>, line 1, column 68:
    {paths: [paths | map(tostring) | join(".") | select(test("^gasCoins\.0\.|^address"))], nCoins: (.gasCoins | length), balances: [.gasCoins[].mistBalance], addressMist: .addressMistBalance, addressSui: .addressSuiBalance}
                                                                       ^^
jq: error: Invalid escape at line 1, column 4 (while parsing '"\."') at <top-level>, line 1, column 71:
    {paths: [paths | map(tostring) | join(".") | select(test("^gasCoins\.0\.|^address"))], nCoins: (.gasCoins | length), balances: [.gasCoins[].mistBalance], addressMist: .addressMistBalance, addressSui: .addressSuiBalance}
                                                                          ^^
jq: 2 compile errors

thread 'main' (2195231) panicked at /rustc/48a229ceaefd4985c50990b14116b6d856af0985/library/std/src/io/stdio.rs:1166:9:
failed printing to stdout: Broken pipe (os error 32)
note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
2026-12-28T21:47:35.826886Z ERROR telemetry_subscribers: panicked at /rustc/48a229ceaefd4985c50990b14116b6d856af0985/library/std/src/io/stdio.rs:1166:9:
failed printing to stdout: Broken pipe (os error 32) panic.file="/rustc/48a229ceaefd4985c50990b14116b6d856af0985/library/std/src/io/stdio.rs" panic.line=1166 panic.column=9
<SMOKE_DIR>/env.sh: line 40: 2195230 Done                       printf 'n\n'
     2195231 Aborted                    (core dumped) | "$SUI_V1" client "$@"
exit=3
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && smoke_guard_v1 && suic_v1 --json gas > "$SMOKE_DIR/gas.v1.json" && jq -c "keys, (.gasCoins | length), [.gasCoins[].mistBalance], .addressMistBalance, .addressSuiBalance" "$SMOKE_DIR/gas.v1.json" && suic_v1 chain-identifier
["addressMistBalance","addressSuiBalance","gasCoins"]
5
[30000000000000000,30000000000000000,30000000000000000,30000000000000000,30000000000000000]
0
"0.00"
Base58: 8vmfhiCh5x1WJBQiZspN2esVxQWJ9eJYYhLSqyUEHoU1
Hex: 75c818c8
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && smoke_guard_v1 && act_as "$ADMIN" && cd "$SMOKE_DIR/v1/contracts" && test ! -e "$SMOKE_DIR/Pub.v1.dry.toml" && suic_v1 --json test-publish --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.v1.dry.toml" --dry-run > "$SMOKE_DIR/v1-dry.json"; echo_code=$?; test ! -e "$SMOKE_DIR/Pub.v1.toml" && jq -c ".effects.status, .effects.gasUsed" "$SMOKE_DIR/v1-dry.json"
[warning] CLI's protocol version is 140, but the active network's protocol version is 147. 
 Consider installing the latest version of the CLI - https://docs.sui.io/guides/developer/getting-started/sui-install 

 If publishing/upgrading returns a dependency verification error, then install the latest CLI version.
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
{"status":"success"}
{"computationCost":"1041000000","storageCost":"46246000","storageRebate":"0","nonRefundableStorageFee":"0"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && smoke_guard_v1 && act_as "$ADMIN" && cd "$SMOKE_DIR/v1/contracts" && test ! -e "$SMOKE_DIR/Pub.v1.toml" && suic_v1 --json test-publish --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.v1.toml" > "$SMOKE_DIR/v1-publish.json" && test -s "$SMOKE_DIR/Pub.v1.toml" && jq -c "keys" "$SMOKE_DIR/v1-publish.json"
[warning] CLI's protocol version is 140, but the active network's protocol version is 147. 
 Consider installing the latest version of the CLI - https://docs.sui.io/guides/developer/getting-started/sui-install 

 If publishing/upgrading returns a dependency verification error, then install the latest CLI version.
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
["balanceChanges","checkpoint","digest","effects","objectChanges","timestampMs","transaction"]
exit=0
$ bash -c cd <SMOKE_DIR> && jq -c ".digest, .timestampMs, .effects.status, .effects.gasUsed, (.transaction.data.gasData | keys), .transaction.data.gasData.price, .transaction.data.gasData.budget, ([.objectChanges[] | select(.type==\"published\") | {packageId, version, modules}]), ([.objectChanges[] | select(.type==\"created\") | .objectType])" v1-publish.json
"D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14"
"1798494513902"
{"status":"success"}
{"computationCost":"1041000000","storageCost":"46246000","storageRebate":"0","nonRefundableStorageFee":"0"}
["budget","owner","payment","price"]
"1000"
"1088246000"
[{"packageId":"0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c","version":"1","modules":["game","house"]}]
["0x2::package::UpgradeCap","0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c::house::House","0x2::package::Publisher","0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c::house::HouseCap"]
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && cd <repo>/contracts && test ! -e "$SMOKE_DIR/meta.json" && test ! -e deployments/localnet.json && sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs record --network localnet --from "$SMOKE_DIR/v1-publish.json" --chain-id 75c818c8 --source-commit "$(git rev-parse 26f2676)" --sui-cli-version 1.83.0-16d2dc1e05ed --framework-rev 05ad86a3e86c522deea116f80dc2bf2309a53363 && ls deployments && cp deployments/localnet.json "$SMOKE_DIR/base.deployment.json" && jq -c "del(.houseId, .houseCapId, .upgradeCapId, .packageId, .originalPackageId, .publishTxDigest) | del(.typeOrigins)" "$SMOKE_DIR/base.deployment.json" && git status --short | wc -l
Despliegue escrito en <repo>/contracts/deployments/localnet.json:
  schemaVersion: 1
  network: localnet
  chainId: 75c818c8
  packageId: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c
  originalPackageId: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c
  packageVersion: 1
  upgradeCapId: 0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054
  houseId: 0xb54b332b95cd96e235ef6391a04225795f421b94f46c98cb89236307b345723c
  houseCapId: 0xcb9ea5100e4f15f282cd46e10dffc743f5b9e089754011a067c216e235419336
  publishTxDigest: D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14
  publishTimestamp: 2026-12-28T21:48:33.902Z
  sourceCommit: 26f267626d797f3b2b1939c0fec496103b6d135f
  suiCliVersion: 1.83.0-16d2dc1e05ed
  frameworkRev: 05ad86a3e86c522deea116f80dc2bf2309a53363
Siguiente paso obligatorio (#8), no lo ejecuta este script. En la shell donde exportaste tu SUI_CONFIG_DIR
(README → "Uso en testnet", pasos 6-10):
  printf 'n\n' | SUI_CONFIG_DIR="${SUI_CONFIG_DIR:?exporta tu SUI_CONFIG_DIR}" sui client call --package 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c --module house --function update_fee_rate --args 0xb54b332b95cd96e235ef6391a04225795f421b94f46c98cb89236307b345723c 0xcb9ea5100e4f15f282cd46e10dffc743f5b9e089754011a067c216e235419336 <bps>
Verificación:
  printf 'n\n' | SUI_CONFIG_DIR="${SUI_CONFIG_DIR:?exporta tu SUI_CONFIG_DIR}" sui client object 0xb54b332b95cd96e235ef6391a04225795f421b94f46c98cb89236307b345723c --json   # campo content.fee_rate
localnet.json
testnet.json
{"schemaVersion":1,"network":"localnet","chainId":"75c818c8","packageVersion":1,"publishTimestamp":"2026-12-28T21:48:33.902Z","sourceCommit":"26f267626d797f3b2b1939c0fec496103b6d135f","suiCliVersion":"1.83.0-16d2dc1e05ed","frameworkRev":"05ad86a3e86c522deea116f80dc2bf2309a53363"}
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && suic --json object "$HOUSE" > "$SMOKE_DIR/house.v1.json" && jq -c "keys, (.content | keys)" "$SMOKE_DIR/house.v1.json"
["content","digest","objType","objectId","owner","prevTx","storageRebate","version"]
["fee_rate","fees_collected","id","max_bet","min_bet","version"]
exit=0
$ bash -c cd <SMOKE_DIR> && jq -c ".content | {version, fee_rate, fees_collected, min_bet, max_bet}" house.v1.json | tee house.v1.fields.json
{"version":"1","fee_rate":0.0,"fees_collected":"0","min_bet":"1000000","max_bet":"50000000000"}
exit=0
$ bash -c cd <SMOKE_DIR> && jq -c "(.transaction.data.gasData.payment | length)" v1-publish.json tmp/battleship-upgrade-02F5sc/upgrade-output.json addr/upgrade-output.addr.json probe-b.tx.json retry.tx.json merge1.tx.json merge2.tx.json
5
1
0
1
1
1
1
exit=0
$ bash -c cd <SMOKE_DIR> && for s in repo retry fixture probe; do diff Pub.v1.toml Pub.v1.$s.toml | /usr/bin/grep -c "^[<>]"; done; diff Pub.v1.toml Pub.v1.fixture.toml
2
2
2
2
9c9
< source = { local = "<SMOKE_DIR>/v1/contracts" }
---
> source = { local = "<REPO>/contracts" }
exit=1
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance" && cd <repo>/contracts && git status --short | wc -l && sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs upgrade --network localnet --pubfile-path "$SMOKE_DIR/Pub.v1.repo.toml" --out "$SMOKE_DIR/upgraded.A.json" --dry-run
[149999998912754000]
0
0
Dry run ok. Gas estimado: 1146667363 MIST.
Directorio temporal: <SMOKE_DIR>/tmp/battleship-upgrade-nsNRG5 (bórralo cuando termines)
exit=0
$ bash -c cd <SMOKE_DIR>/tmp/battleship-upgrade-nsNRG5 && jq -c ".effects.status, .effects.gasUsed" dry-run-output.json && ls <SMOKE_DIR>/upgraded.A.json 2>&1 | head -1; cd <repo> && git status --short | wc -l
{"status":"success"}
{"computationCost":"1061000000","storageCost":"87301200","storageRebate":"1633837","nonRefundableStorageFee":"163"}
ls: cannot access '<SMOKE_DIR>/upgraded.A.json': No such file or directory
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && suic test-upgrade --help | /usr/bin/grep -n -B1 -A3 "gas-budget\|gas-price\|dry-run\|--gas "
82-
83:      --gas <GAS>...
84-          IDs of gas objects to be used for gas payment. If none are provided, coins are selected
85-          automatically to cover the gas budget
86-
87:      --gas-budget <GAS_BUDGET>
88-          An optional gas budget for this transaction (in MIST). If gas budget is not provided, the
89-          tool will first perform a dry run to estimate the gas cost, and then it will execute the
90-          transaction. Please note that this incurs a small cost in performance due to the
--
92-
93:      --gas-price <GAS_PRICE>
94-          An optional gas price for this transaction (in MIST). If gas price is not provided, the
95-          tool will use the current reference gas price from RPC.
96-          
--
111-
112:      --dry-run
113-          Perform a dry run of the transaction, without executing it
114-
115-      --dev-inspect
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance" && cd <repo>/contracts && suic --json test-upgrade --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.v1.probe.toml" --gas-budget 1060000000 > "$SMOKE_DIR/probe-a.out" 2>&1; ec=$?; /usr/bin/grep -cFf <scratchpad>/direcciones-g1.txt "$SMOKE_DIR/probe-a.out"; wc -l "$SMOKE_DIR/probe-a.out"; suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance"; git status --short | wc -l; test "$ec" -ne 0
[149999998912754000]
0
0
8 <SMOKE_DIR>/probe-a.out
[149999998912754000]
0
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance" && cd <repo>/contracts && suic --json test-upgrade --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.v1.probe.toml" --gas-budget 1100000000 > "$SMOKE_DIR/probe-b.out" 2>&1; ec=$?; /usr/bin/grep -cFf <scratchpad>/direcciones-g1.txt "$SMOKE_DIR/probe-b.out"; wc -l "$SMOKE_DIR/probe-b.out"; suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance"; git status --short | wc -l; test "$ec" -ne 0
[149999998912754000]
0
0
5 <SMOKE_DIR>/probe-b.out
[149999997851753738]
0
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && D=$(/usr/bin/grep -oE "transaction .[1-9A-HJ-NP-Za-km-z]{43,44}." "$SMOKE_DIR/probe-b.out" | /usr/bin/grep -oE "[1-9A-HJ-NP-Za-km-z]{43,44}") && suic --json tx-block "$D" > "$SMOKE_DIR/probe-b.tx.json" && jq -c ".digest, .effects.status, .effects.gasUsed, .transaction.data.gasData.budget, .transaction.data.gasData.price" "$SMOKE_DIR/probe-b.tx.json"
"AK9fHbGELBfimXcfAfoe9trEhE8oJZesxhV8eXmiqj6N"
{"status":"failure","error":"InsufficientGas"}
{"computationCost":"1061000000","storageCost":"2622000","storageRebate":"2621738","nonRefundableStorageFee":"262"}
"1100000000"
"1000"
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance" && cd <repo>/contracts && sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs upgrade --network localnet --pubfile-path "$SMOKE_DIR/Pub.v1.repo.toml" --out "$SMOKE_DIR/upgraded.A.json"
[149999997851753738]
0
Upgrade registrado en <SMOKE_DIR>/upgraded.A.json:
  packageVersion: 1 → 2
  packageId: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c → 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036
  upgrades[0]: version 2, packageId 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036, txDigest 3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E
  typeOrigins: 24 tipos, 11 definidos en un upgrade
  sourceCommit: 61a52250beca76b6e4e94d558a39abcc2842fedd
  suiCliVersion: 1.86.1-a303423c9359
  frameworkRev: 2177079a531428cdd05fc726d1fe539ea82ca34c
Directorio temporal con la salida cruda: <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc (bórralo cuando termines)
Siguiente (no lo ejecuta este script; README → Upgrade, pasos de registro y verificación):
  git diff -- contracts/Published.toml   # solo published-at, version y toolchain-version; si no, STOP
  node scripts/publish.mjs check
  verificación independiente de typeOrigins por gRPC o GraphQL público (no con la CLI que la produjo)
exit=0
$ bash -c cd <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc && jq -c ".digest, .timestampMs, .effects.status, .effects.gasUsed, .transaction.data.gasData.budget, .transaction.data.gasData.price" upgrade-output.json && jq -c "(.transaction.data.transaction.transactions | map(keys[0])), ([.transaction.data.transaction.transactions[] | select(has(\"Upgrade\")) | .Upgrade[0] | length]), (.content.Package | keys), (.content.Package.module_map | keys), (.content.Package.linkage_table | length), (.content.Package.type_origin_table | length), .content.Package.version" upgrade-output.json object-output.json 2>&1 | head -20
"3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E"
"1798494669229"
{"status":"success"}
{"computationCost":"1061000000","storageCost":"87301200","storageRebate":"2621738","nonRefundableStorageFee":"262"}
"1147667363"
"1000"
jq: error (at upgrade-output.json:244): null (null) has no keys
jq: error (at object-output.json:9918): Cannot iterate over null (null)
["MoveCall","Upgrade","MoveCall"]
[2]
exit=0
$ bash -c cd <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc && jq -c "keys, (.content | keys)" object-output.json
["content","digest","objType","objectId","owner","prevTx","storageRebate","version"]
["Package"]
exit=0
$ bash -c cd <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc && jq -c "(.content.Package | keys), (.content.Package.module_map | keys), (.content.Package.linkage_table | length), (.content.Package.type_origin_table | length), .content.Package.version, .version, .objectId, .digest" object-output.json
["id","linkage_table","module_map","type_origin_table","version"]
["coinflip","duel","game","house"]
2
24
2
2
"0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036"
"EHntFAYbZ8VqHW2mHGfCkTARmdcdvXiAptsD41dEVksv"
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && cd "$SMOKE_DIR" && suic --json object "$UPCAP" > upcap.v2.json && jq -c ".content | keys" upcap.v2.json && jq -c ".content | {version, package, policy}" upcap.v2.json && test "$(jq -r .content.package upcap.v2.json)" = "$PKG2" && suic --json object "$HOUSE" > house.v2.json && jq -c ".content | {version, fee_rate, fees_collected, min_bet, max_bet}" house.v2.json > house.v2.fields.json && cmp house.v1.fields.json house.v2.fields.json && jq -c . house.v2.fields.json && cd probe && "$NODE" origins.mjs "$RPC_URL" "$PKG2" | jq -c "sort_by(.module, .name)" > "$SMOKE_DIR/origins.grpc.json" && jq -c "[.typeOrigins[] | {module, name, definingId}] | sort_by(.module, .name)" "$SMOKE_DIR/upgraded.A.json" > "$SMOKE_DIR/origins.json.json" && jq -c "[.content.Package.type_origin_table[] | {module: .module_name, name: .datatype_name, definingId: .package}] | sort_by(.module, .name)" "$SMOKE_DIR/tmp/battleship-upgrade-02F5sc/object-output.json" > "$SMOKE_DIR/origins.cli.json" && cmp "$SMOKE_DIR/origins.grpc.json" "$SMOKE_DIR/origins.json.json" && cmp "$SMOKE_DIR/origins.grpc.json" "$SMOKE_DIR/origins.cli.json" && jq -c "length, (group_by(.definingId) | map(length))" "$SMOKE_DIR/origins.grpc.json" && jq -r "[.[] | .definingId] | map(select(. == \"$PKG2\")) | length" "$SMOKE_DIR/origins.grpc.json"
["id","package","policy","version"]
{"version":"2","package":"0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036","policy":0.0}
{"version":"1","fee_rate":0.0,"fees_collected":"0","min_bet":"1000000","max_bet":"50000000000"}
24
[13,11]
11
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance" && cd <repo> && git status --short | wc -l && git status --short --untracked-files=all | wc -l && cmp contracts/Move.lock <scratchpad>/Move.lock.antes && cmp contracts/Published.toml <scratchpad>/Published.toml.antes && cmp contracts/deployments/testnet.json <scratchpad>/testnet.json.antes && git diff --stat | wc -l && ls contracts/deployments && /usr/bin/grep -c "" "$SMOKE_DIR/Pub.v1.repo.toml" && /usr/bin/grep -E "^(published-at|version|toolchain-version|original-id|upgrade-capability) =" "$SMOKE_DIR/Pub.v1.repo.toml"
[149999996706074276]
0
0
0
0
localnet.json
testnet.json
15
published-at = "0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036"
original-id = "0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c"
version = 2
toolchain-version = "1.86.1"
upgrade-capability = "0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054"
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && DIR="$SMOKE_DIR/tmp/battleship-upgrade-02F5sc" && cd <repo>/contracts && test ! -e "$SMOKE_DIR/upgraded.record.json" && "$NODE" scripts/publish.mjs record --upgrade --network localnet --from "$DIR/upgrade-output.json" --type-origins "$DIR/object-output.json" --meta "$DIR/meta.json" --out "$SMOKE_DIR/upgraded.record.json" && cmp "$SMOKE_DIR/upgraded.A.json" "$SMOKE_DIR/upgraded.record.json" && test ! -e "$SMOKE_DIR/fx" && mkdir "$SMOKE_DIR/fx" && cp "$DIR/upgrade-output.json" "$DIR/object-output.json" "$SMOKE_DIR/fx/" && test ! -e "$SMOKE_DIR/fx/meta.json" && test ! -e "$SMOKE_DIR/upgraded.fixture.json" && "$NODE" scripts/publish.mjs record --upgrade --network localnet --from "$SMOKE_DIR/fx/upgrade-output.json" --type-origins "$SMOKE_DIR/fx/object-output.json" --chain-id 75c818c8 --source-commit "$(git show HEAD:contracts/scripts/fixtures/localnet.upgraded.deployment.json | jq -r .sourceCommit)" --sui-cli-version 1.86.1-a303423c9359 --framework-rev 2177079a531428cdd05fc726d1fe539ea82ca34c --out "$SMOKE_DIR/upgraded.fixture.json"; diff "$SMOKE_DIR/upgraded.A.json" "$SMOKE_DIR/upgraded.fixture.json"; ls "$SMOKE_DIR/fx"
Upgrade registrado en <SMOKE_DIR>/upgraded.record.json:
  packageVersion: 1 → 2
  packageId: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c → 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036
  upgrades[0]: version 2, packageId 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036, txDigest 3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E
  typeOrigins: 24 tipos, 11 definidos en un upgrade
  sourceCommit: 61a52250beca76b6e4e94d558a39abcc2842fedd
  suiCliVersion: 1.86.1-a303423c9359
  frameworkRev: 2177079a531428cdd05fc726d1fe539ea82ca34c
Siguiente (no lo ejecuta este script; README → Upgrade, pasos de registro y verificación):
  git diff -- contracts/Published.toml   # solo published-at, version y toolchain-version; si no, STOP
  node scripts/publish.mjs check
  verificación independiente de typeOrigins por gRPC o GraphQL público (no con la CLI que la produjo)
Upgrade registrado en <SMOKE_DIR>/upgraded.fixture.json:
  packageVersion: 1 → 2
  packageId: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c → 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036
  upgrades[0]: version 2, packageId 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036, txDigest 3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E
  typeOrigins: 24 tipos, 11 definidos en un upgrade
  sourceCommit: ab61256275c31ba3d4050bed1e33c695159ca92a
  suiCliVersion: 1.86.1-a303423c9359
  frameworkRev: 2177079a531428cdd05fc726d1fe539ea82ca34c
Siguiente (no lo ejecuta este script; README → Upgrade, pasos de registro y verificación):
  git diff -- contracts/Published.toml   # solo published-at, version y toolchain-version; si no, STOP
  node scripts/publish.mjs check
  verificación independiente de typeOrigins por gRPC o GraphQL público (no con la CLI que la produjo)
13c13
<   "sourceCommit": "61a52250beca76b6e4e94d558a39abcc2842fedd",
---
>   "sourceCommit": "ab61256275c31ba3d4050bed1e33c695159ca92a",
object-output.json
upgrade-output.json
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && cd <repo>/contracts && cmp deployments/localnet.json "$SMOKE_DIR/base.deployment.json" && cp "$SMOKE_DIR/upgraded.A.json" deployments/localnet.json && "$NODE" scripts/publish.mjs check; ec=$?; test ! -e "$SMOKE_DIR/localnet.g1.json" && mv deployments/localnet.json "$SMOKE_DIR/localnet.g1.json" && ls deployments && cmp "$SMOKE_DIR/localnet.g1.json" "$SMOKE_DIR/upgraded.A.json" && cd .. && git status --short | wc -l && git status --short --untracked-files=all --ignored | /usr/bin/grep -c "deployments/localnet.json"; test "$ec" -eq 0
2 despliegue(s) válidos y coherentes con Published.toml
testnet.json
0
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance" && cd <repo>/contracts && suic --json test-upgrade --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.v1.retry.toml" > "$SMOKE_DIR/retry.out" 2>&1; ec=$?; /usr/bin/grep -cFf <scratchpad>/direcciones-g1.txt "$SMOKE_DIR/retry.out"; wc -l "$SMOKE_DIR/retry.out"; suic --json gas | jq -c "[.gasCoins[].mistBalance], .addressMistBalance"; git status --short | wc -l; test "$ec" -ne 0 -o "$ec" -eq 0
[149999996706074276]
0
0
5 <SMOKE_DIR>/retry.out
[149999995645074014]
0
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && D=$(/usr/bin/grep -oE "transaction .[1-9A-HJ-NP-Za-km-z]{43,44}." "$SMOKE_DIR/retry.out" | /usr/bin/grep -oE "[1-9A-HJ-NP-Za-km-z]{43,44}") && suic --json tx-block "$D" > "$SMOKE_DIR/retry.tx.json" && jq -c ".digest, .effects.status, .effects.gasUsed, .transaction.data.gasData.budget" "$SMOKE_DIR/retry.tx.json" && /usr/bin/grep -c "PackageUpgradeError { upgrade_error: PackageIDDoesNotMatch {" "$SMOKE_DIR/retry.out"
"5mUmAzLut4zxvRibWGAVUGT4qzPuz3oeGSiSRFDA6yNw"
{"status":"failure","error":"PackageUpgradeError { upgrade_error: PackageIDDoesNotMatch { package_id: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c, ticket_id: 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036 } } in command 1"}
{"computationCost":"1061000000","storageCost":"2622000","storageRebate":"2621738","nonRefundableStorageFee":"262"}
"1062988163"
1
exit=0
$ bash -c . <scratchpad>/forma.sh && echo_unused= ; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-upgrade-dry-run.json) <(shapeN <SMOKE_DIR>/dry-run-output.json) | /usr/bin/grep -c '^[<>]'; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-upgrade-dry-run.json) <(shapeN <SMOKE_DIR>/dry-run-output.json); diff <(arrays <repo>/contracts/scripts/fixtures/localnet-upgrade-dry-run.json) <(arrays <SMOKE_DIR>/dry-run-output.json)
2
9,10d8
< effects.created.*.owner.AddressOwner : string
< effects.created.*.owner : object
2c2
< effects.created : 2
---
> effects.created : 1
5,6c5,6
< objectChanges : 4
< objectChanges.2.modules : 3
---
> objectChanges : 3
> objectChanges.1.modules : 4
exit=1
$ bash -c . <scratchpad>/forma.sh && echo_unused= ; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-upgrade.json) <(shapeN <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json) | /usr/bin/grep -c '^[<>]'; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-upgrade.json) <(shapeN <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json); diff <(arrays <repo>/contracts/scripts/fixtures/localnet-upgrade.json) <(arrays <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json)
2
11,12d10
< effects.created.*.owner.AddressOwner : string
< effects.created.*.owner : object
12c12
< effects.created : 2
---
> effects.created : 1
14,15c14,15
< objectChanges : 4
< objectChanges.3.modules : 3
---
> objectChanges : 3
> objectChanges.2.modules : 4
exit=1
$ bash -c . <scratchpad>/forma.sh && echo_unused= ; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json) <(shapeN <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json) | /usr/bin/grep -c '^[<>]'; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json) <(shapeN <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json); diff <(arrays <repo>/contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json) <(arrays <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json)
0
15c15
< objectChanges.1.modules : 4
---
> objectChanges.2.modules : 4
exit=1
$ bash -c . <scratchpad>/forma.sh && echo_unused= ; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-object-package.json) <(shapeN <SMOKE_DIR>/object-nomap.json) | /usr/bin/grep -c '^[<>]'; diff <(shapeN <repo>/contracts/scripts/fixtures/localnet-object-package.json) <(shapeN <SMOKE_DIR>/object-nomap.json); diff <(arrays <repo>/contracts/scripts/fixtures/localnet-object-package.json) <(arrays <SMOKE_DIR>/object-nomap.json)
0
exit=0
$ bash -c diff <(/usr/bin/grep -oE '^[a-z-]+ =' <repo>/contracts/scripts/fixtures/Published.upgrade-before.localnet.toml | sort) <(/usr/bin/grep -oE '^[a-z-]+ =' <SMOKE_DIR>/Pub.v1.toml | sort) | /usr/bin/grep -c '^[<>]'
0
exit=1
$ bash -c diff <(/usr/bin/grep -oE '^[a-z-]+ =' <repo>/contracts/scripts/fixtures/Published.upgrade.localnet.toml | sort) <(/usr/bin/grep -oE '^[a-z-]+ =' <SMOKE_DIR>/Pub.v1.repo.toml | sort) | /usr/bin/grep -c '^[<>]'
0
exit=1
$ bash -c diff <(/usr/bin/grep -oE '^[a-z-]+ =' <repo>/contracts/scripts/fixtures/Published.upgrade-base.localnet.toml | sort) <(/usr/bin/grep -oE '^[a-z-]+ =' <SMOKE_DIR>/Pub.v1.fixture.toml | sort) | /usr/bin/grep -c '^[<>]'
0
exit=1
$ bash -c /usr/bin/grep -c 'PackageUpgradeError { upgrade_error: PackageIDDoesNotMatch {' <repo>/contracts/scripts/fixtures/localnet-upgrade-retry-error.txt <SMOKE_DIR>/retry.out
<repo>/contracts/scripts/fixtures/localnet-upgrade-retry-error.txt:1
<SMOKE_DIR>/retry.out:1
exit=0
$ bash -c /usr/bin/grep -E '^(version|toolchain-version) =' <repo>/contracts/scripts/fixtures/Published.upgrade.localnet.toml <SMOKE_DIR>/Pub.v1.repo.toml
<repo>/contracts/scripts/fixtures/Published.upgrade.localnet.toml:version = 2
<repo>/contracts/scripts/fixtures/Published.upgrade.localnet.toml:toolchain-version = "1.84.0"
<SMOKE_DIR>/Pub.v1.repo.toml:version = 2
<SMOKE_DIR>/Pub.v1.repo.toml:toolchain-version = "1.86.1"
exit=0
$ bash -c jq -c 'length, (.[0] | keys)' <repo>/contracts/scripts/fixtures/localnet-type-origins-upgraded.json; /usr/bin/grep -E '^(version|published-at) =' <SMOKE_DIR>/Pub.v1.retry.toml | wc -l; /usr/bin/grep -E '^version =' <SMOKE_DIR>/Pub.v1.retry.toml
jq: error (at <repo>/contracts/scripts/fixtures/localnet-type-origins-upgraded.json:160): Cannot index object with number
4
2
version = 1
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && suic merge-coin --help; suic ptb --help | /usr/bin/grep -n -A6 -- "--merge-coins\|--gas-coin\|--gas-budget\|--dry-run\|--json\|--summary"
Merge two coin objects into one coin

Usage: sui-v1.86.1 client merge-coin [OPTIONS] --primary-coin <PRIMARY_COIN> --coin-to-merge <COIN_TO_MERGE>

Options:
      --primary-coin <PRIMARY_COIN>
          The address of the coin to merge into

      --coin-to-merge <COIN_TO_MERGE>
          The address of the coin to be merged

      --gas <GAS>...
          IDs of gas objects to be used for gas payment. If none are provided, coins are selected
          automatically to cover the gas budget

      --gas-budget <GAS_BUDGET>
          An optional gas budget for this transaction (in MIST). If gas budget is not provided, the
          tool will first perform a dry run to estimate the gas cost, and then it will execute the
          transaction. Please note that this incurs a small cost in performance due to the
          additional dry run call

      --gas-price <GAS_PRICE>
          An optional gas price for this transaction (in MIST). If gas price is not provided, the
          tool will use the current reference gas price from RPC.
          
          Transactions with a gas price lower than the reference will not be signed by enough
          validators to execute. Transactions accessing congested shared objects are prioritized by
          gas price, so setting a higher gas price higher than the reference can ensure the
          transaction accesses the shared object sooner.

      --gas-sponsor <GAS_SPONSOR>
          An optional field to specify a gas sponsor address. If provided, the gas owner is set to
          this address, rather than the transaction's sender.
          
          Note that if the CLI does not have access to the sponsor's keys, it will not be able to
          sign and execute transactions that have a sponsor set.

      --tx-digest
          Compute the transaction digest and print it out, but do not execute the transaction

      --dry-run
          Perform a dry run of the transaction, without executing it

      --dev-inspect
          Perform a dev inspect

      --serialize-unsigned-transaction
          Instead of executing the transaction, serialize the bcs bytes of the unsigned transaction
          data (TransactionData) using base64 encoding, and print out the string <TX_BYTES>. The
          string can be used to execute transaction with `sui client execute-signed-tx --tx-bytes
          <TX_BYTES>`

      --serialize-signed-transaction
          Instead of executing the transaction, serialize the bcs bytes of the signed transaction
          data (SenderSignedData) using base64 encoding, and print out the string <SIGNED_TX_BYTES>.
          The string can be used to execute transaction with `sui client execute-combined-signed-tx
          --signed-tx-bytes <SIGNED_TX_BYTES>`

      --sender <SENDER>
          Set the transaction sender to this address. When not specified, the sender is inferred by
          finding the owner of the gas payment. Note that when setting this field, the transaction
          will fail to execute if the sender's private key is not in the keystore; similarly, it
          will fail when using this with `--serialize-signed-transaction` flag if the private key
          corresponding to this address is not in keystore

      --skip-signing
          Do not sign the transaction. This is only intended for local forked networks that support
          sender impersonation

  -q, --quiet
          Display less output

      --json
          Return command outputs in json format

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version
19:      --dry-run
20-          Perform a dry run of the PTB instead of executing it.
21-
22-      --dev-inspect
23-          Perform a dev-inspect of the PTB instead of executing it.
24-
25:      --gas-coin <ID>
26-          The object ID of the gas coin to use. If not specified, it will try to use the first gas
27-          coin that it finds that has at least the requested gas-budget balance.
28-
29:      --gas-budget <MIST>
30-          An optional gas budget for this PTB (in MIST). If gas budget is not provided, the tool
31-          will first perform a dry run to estimate the gas cost, and then it will execute the
32-          transaction. Please note that this incurs a small cost in performance due to the
33-          additional dry run call.
34-
35-      --gas-price <MIST>
--
53:      --merge-coins <INTO_COIN> <[COIN OBJECTS]>
54-          Merge N coins into the provided coin.
55-          
56-          Examples:
57:           --merge-coins @coin_object_id [@coin_obj_id1, @coin_obj_id2]
58-
59-      --move-call <PACKAGE::MODULE::FUNCTION> <TYPE_ARGS> <FUNCTION_ARGS>
60-          Make a move call to a function.
61-          
62-          Examples:
63-           --move-call std::option::is_none <u64> none
--
115:      --summary
116-          Show only a short summary (digest, execution status, gas cost). Do not use this flag when
117-          you need all the transaction data and the execution effects.
118-
119-      --warn-shadows
120-          Enable shadow warning when the same variable name is declared multiple times. Off by
121-          default.
--
123:      --json
124-          Return command outputs in json format.
125-
126-  -h, --help
127-          Print help (see a summary with '-h')
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$C" && suic --json gas > "$SMOKE_DIR/c.gas.before.json" && jq -r ".gasCoins[] | .gasCoinId + \" \" + .mistBalance" "$SMOKE_DIR/c.gas.before.json" && jq -c ".addressMistBalance" "$SMOKE_DIR/c.gas.before.json"
jq: error (at <SMOKE_DIR>/c.gas.before.json:31): string ("0x01790952...) and number (30000000000...) cannot be added
exit=5
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && jq -r ".gasCoins[] | .gasCoinId + \" \" + (.mistBalance | tostring)" "$SMOKE_DIR/c.gas.before.json" && jq -c ".addressMistBalance" "$SMOKE_DIR/c.gas.before.json"
0x01790952c0d1f3090594388e3c9b1b0e234e9150011e04ababdd5eb93f06798d 30000000000000000
0x26184af749e5a72939a1f16c4ffab8681b0509a78a741e2bfd94b08ebf9c322e 30000000000000000
0x521115d2e9a52a4dfb17190ec0e31a3b2fb3f8a427d16dac2a39e257347459e4 30000000000000000
0x71bb88e873f047a3c4cfa135e29e0cb35b4a03c0e7df1746fd70ebffc0cd3267 30000000000000000
0x85fdd0d8d517a03a5bfaa215ebf03e8c4b3c7f252b6be6e94f1ad9117c33df4a 30000000000000000
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$C" && P=$(jq -r ".gasCoins[0].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && M=$(jq -r ".gasCoins[1].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && G=$(jq -r ".gasCoins[2].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && suic --json merge-coin --primary-coin "$P" --coin-to-merge "$M" --gas "$G" > "$SMOKE_DIR/merge1.json" && D=$(jq -r .digest "$SMOKE_DIR/merge1.json") && suic --json tx-block "$D" > "$SMOKE_DIR/merge1.tx.json" && jq -c ".digest, .effects.status, .effects.gasUsed" "$SMOKE_DIR/merge1.tx.json" && suic --json gas > "$SMOKE_DIR/c.gas.after1.json" && jq -r ".gasCoins[] | .gasCoinId + \" \" + (.mistBalance | tostring)" "$SMOKE_DIR/c.gas.after1.json"
"9VGttbVNXuAn2bTSkhbvgrpbdnGhxFXRY7vMrYF5EdEn"
{"status":"success"}
{"computationCost":"1000000","storageCost":"1976000","storageRebate":"0","nonRefundableStorageFee":"0"}
0x01790952c0d1f3090594388e3c9b1b0e234e9150011e04ababdd5eb93f06798d 60000000000000000
0x71bb88e873f047a3c4cfa135e29e0cb35b4a03c0e7df1746fd70ebffc0cd3267 30000000000000000
0x85fdd0d8d517a03a5bfaa215ebf03e8c4b3c7f252b6be6e94f1ad9117c33df4a 30000000000000000
0x521115d2e9a52a4dfb17190ec0e31a3b2fb3f8a427d16dac2a39e257347459e4 29999999997024000
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$C" && X=$(jq -r ".gasCoins[3].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && Y=$(jq -r ".gasCoins[4].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && suic --json ptb --merge-coins gas "[@$Y]" --gas-coin "$X" --dry-run > "$SMOKE_DIR/merge2.dry.json" 2>"$SMOKE_DIR/merge2.dry.err"; ec=$?; wc -c "$SMOKE_DIR/merge2.dry.json" "$SMOKE_DIR/merge2.dry.err"; jq -c "keys" "$SMOKE_DIR/merge2.dry.json"
 42 <SMOKE_DIR>/merge2.dry.json
664 <SMOKE_DIR>/merge2.dry.err
706 total
jq: parse error: Invalid numeric literal at line 1, column 6
exit=5
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$C" && X=$(jq -r ".gasCoins[3].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && Y=$(jq -r ".gasCoins[4].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && suic --json ptb --merge-coins gas "[@$Y]" --gas-coin "@$X" --dry-run > "$SMOKE_DIR/merge2.dry.json" 2>"$SMOKE_DIR/merge2.dry.err"; wc -c "$SMOKE_DIR/merge2.dry.json" "$SMOKE_DIR/merge2.dry.err"; jq -c "keys, .effects.status, .effects.gasUsed" "$SMOKE_DIR/merge2.dry.json"
13398 <SMOKE_DIR>/merge2.dry.json
    0 <SMOKE_DIR>/merge2.dry.err
13398 total
jq: parse error: Invalid numeric literal at line 1, column 4
exit=5
$ bash -c sed -n "1p;60,64p;98,99p" <SMOKE_DIR>/merge2.dry.json
Dry run completed, execution status: success
│ Gas Cost Summary:                                                                                 │
│    Storage Cost: 988000 MIST                                                                      │
│    Computation Cost: 1000000 MIST                                                                 │
│    Storage Rebate: 0 MIST                                                                         │
│    Non-refundable Storage Fee: 0 MIST                                                             │
Dry run completed, execution status: success
Estimated gas cost (includes a small buffer): 2988000 MIST
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$C" && X=$(jq -r ".gasCoins[3].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && Y=$(jq -r ".gasCoins[4].gasCoinId" "$SMOKE_DIR/c.gas.before.json") && suic --json ptb --merge-coins gas "[@$Y]" --gas-coin "@$X" --summary > "$SMOKE_DIR/merge2.real.txt" 2>&1; wc -l "$SMOKE_DIR/merge2.real.txt"; /usr/bin/grep -cFf <scratchpad>/direcciones-g1.txt "$SMOKE_DIR/merge2.real.txt"
12 <SMOKE_DIR>/merge2.real.txt
0
exit=1
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$C" && suic --json tx-block CQJ1DYBiBCgwnvSmNYhQNuoESKcbQJsCLTpFoagqS8ks > "$SMOKE_DIR/merge2.tx.json" && jq -c ".digest, .effects.status, .effects.gasUsed" "$SMOKE_DIR/merge2.tx.json" && suic --json gas > "$SMOKE_DIR/c.gas.after2.json" && jq -r ".gasCoins[] | .gasCoinId + \" \" + (.mistBalance | tostring)" "$SMOKE_DIR/c.gas.after2.json" && jq -c ".addressMistBalance" "$SMOKE_DIR/c.gas.after2.json"
"CQJ1DYBiBCgwnvSmNYhQNuoESKcbQJsCLTpFoagqS8ks"
{"status":"success"}
{"computationCost":"1000000","storageCost":"988000","storageRebate":"0","nonRefundableStorageFee":"0"}
0x01790952c0d1f3090594388e3c9b1b0e234e9150011e04ababdd5eb93f06798d 60000000000000000
0x71bb88e873f047a3c4cfa135e29e0cb35b4a03c0e7df1746fd70ebffc0cd3267 59999999998012000
0x521115d2e9a52a4dfb17190ec0e31a3b2fb3f8a427d16dac2a39e257347459e4 29999999997024000
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && suic send-funds --help
Send funds to an address balance using the `sui::coin::send_funds` API. This sends funds to the
recipient's address balance (not as a coin object)

Usage: sui-v1.86.1 client send-funds [OPTIONS] --to <TO>

Options:
      --to <TO>
          The recipient address (or its alias if it's an address in the keystore)

      --amount <AMOUNT>
          The amount to send (in MIST). Required unless --all-coins is specified

      --all-coins
          Send all coins of the specified type to the recipient's address balance. Conflicts with
          --amount and --from-address-balance

      --coin-type <COIN_TYPE>
          The coin type to send (e.g., "0x2::sui::SUI"). Defaults to SUI

      --from-address-balance
          Draw the funds from the sender's address balance rather than from their coins. Without
          this, coins are preferred and the address balance is only used if they cannot cover the
          amount. Either way the recipient is paid into their address balance. Conflicts with
          --all-coins

      --gas-budget <GAS_BUDGET>
          An optional gas budget for this transaction (in MIST). If gas budget is not provided, the
          tool will first perform a dry run to estimate the gas cost, and then it will execute the
          transaction. Please note that this incurs a small cost in performance due to the
          additional dry run call

      --gas-price <GAS_PRICE>
          An optional gas price for this transaction (in MIST). If gas price is not provided, the
          tool will use the current reference gas price from RPC.
          
          Transactions with a gas price lower than the reference will not be signed by enough
          validators to execute. Transactions accessing congested shared objects are prioritized by
          gas price, so setting a higher gas price higher than the reference can ensure the
          transaction accesses the shared object sooner.

      --gas-sponsor <GAS_SPONSOR>
          An optional field to specify a gas sponsor address. If provided, the gas owner is set to
          this address, rather than the transaction's sender.
          
          Note that if the CLI does not have access to the sponsor's keys, it will not be able to
          sign and execute transactions that have a sponsor set.

      --tx-digest
          Compute the transaction digest and print it out, but do not execute the transaction

      --dry-run
          Perform a dry run of the transaction, without executing it

      --dev-inspect
          Perform a dev inspect

      --serialize-unsigned-transaction
          Instead of executing the transaction, serialize the bcs bytes of the unsigned transaction
          data (TransactionData) using base64 encoding, and print out the string <TX_BYTES>. The
          string can be used to execute transaction with `sui client execute-signed-tx --tx-bytes
          <TX_BYTES>`

      --serialize-signed-transaction
          Instead of executing the transaction, serialize the bcs bytes of the signed transaction
          data (SenderSignedData) using base64 encoding, and print out the string <SIGNED_TX_BYTES>.
          The string can be used to execute transaction with `sui client execute-combined-signed-tx
          --signed-tx-bytes <SIGNED_TX_BYTES>`

      --sender <SENDER>
          Set the transaction sender to this address. When not specified, the sender is inferred by
          finding the owner of the gas payment. Note that when setting this field, the transaction
          will fail to execute if the sender's private key is not in the keystore; similarly, it
          will fail when using this with `--serialize-signed-transaction` flag if the private key
          corresponding to this address is not in keystore

      --skip-signing
          Do not sign the transaction. This is only intended for local forked networks that support
          sender impersonation

  -q, --quiet
          Display less output

      --json
          Return command outputs in json format

  -h, --help
          Print help (see a summary with '-h')

  -V, --version
          Print version
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "keys, (.gasCoins | length), [.gasCoins[].mistBalance], .addressMistBalance, .addressSuiBalance" && cd "$SMOKE_DIR/addr/contracts" && test ! -e "$SMOKE_DIR/addr/dry-ctl.json" && suic --json test-upgrade --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.addr.toml" --dry-run > "$SMOKE_DIR/addr/dry-ctl.json" 2>"$SMOKE_DIR/addr/dry-ctl.err"; jq -c ".effects.status, .effects.gasUsed" "$SMOKE_DIR/addr/dry-ctl.json"; cd <repo> && git status --short | wc -l
["addressMistBalance","addressSuiBalance","gasCoins"]
1
[149999995645074014]
0
"0.00"
{"status":"success"}
{"computationCost":"1061000000","storageCost":"87301200","storageRebate":"1633837","nonRefundableStorageFee":"163"}
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json send-funds --to "$C" --all-coins > "$SMOKE_DIR/addr/send-a.json" 2>"$SMOKE_DIR/addr/send-a.err"; ec=$?; wc -c "$SMOKE_DIR/addr/send-a.json" "$SMOKE_DIR/addr/send-a.err"; jq -c ".digest, .effects.status, .effects.gasUsed" "$SMOKE_DIR/addr/send-a.json"; test "$ec" -eq 0
4398 <SMOKE_DIR>/addr/send-a.json
   0 <SMOKE_DIR>/addr/send-a.err
4398 total
"9M18qzJvM6kz9qLbjKihezNSscyZBcTY7VcwNfvfeuiE"
{"status":"success"}
{"computationCost":"1000000","storageCost":"0","storageRebate":"987901","nonRefundableStorageFee":"99"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "(.gasCoins | length), .addressMistBalance, .addressSuiBalance" && act_as "$C" && suic --json send-funds --to "$ADMIN" --amount 5000000000 > "$SMOKE_DIR/addr/send-b.json" 2>"$SMOKE_DIR/addr/send-b.err"; ec=$?; wc -c "$SMOKE_DIR/addr/send-b.json" "$SMOKE_DIR/addr/send-b.err"; jq -c ".digest, .effects.status, .effects.gasUsed" "$SMOKE_DIR/addr/send-b.json"; test "$ec" -eq 0
0
0
"0.00"
6945 <SMOKE_DIR>/addr/send-b.json
   0 <SMOKE_DIR>/addr/send-b.err
6945 total
"GRjrj6XqcoztJbGADTPWwULqvPbs1iEZMkQZy8eahx5c"
{"status":"success"}
{"computationCost":"1000000","storageCost":"0","storageRebate":"2963704","nonRefundableStorageFee":"296"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "(.gasCoins | length), .addressMistBalance, .addressSuiBalance"
0
5000000000
"5.00"
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && cd "$SMOKE_DIR/addr/contracts" && test ! -e "$SMOKE_DIR/addr/dry-addr.json" && suic --json test-upgrade --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.addr.toml" --dry-run > "$SMOKE_DIR/addr/dry-addr.json" 2>"$SMOKE_DIR/addr/dry-addr.err"; ec=$?; wc -c "$SMOKE_DIR/addr/dry-addr.json" "$SMOKE_DIR/addr/dry-addr.err"; jq -c ".effects.status, .effects.gasUsed" "$SMOKE_DIR/addr/dry-addr.json"; test "$ec" -eq 0
6371 <SMOKE_DIR>/addr/dry-addr.json
 281 <SMOKE_DIR>/addr/dry-addr.err
6652 total
{"status":"success"}
{"computationCost":"1061000000","storageCost":"87301200","storageRebate":"1633837","nonRefundableStorageFee":"163"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && act_as "$ADMIN" && suic --json gas | jq -c "(.gasCoins | length), .addressMistBalance" && cd "$SMOKE_DIR/addr/contracts" && test ! -e "$SMOKE_DIR/addr/upgrade-output.addr.json" && suic --json test-upgrade --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.addr.toml" > "$SMOKE_DIR/addr/upgrade-output.addr.json" 2>"$SMOKE_DIR/addr/upgrade-addr.err"; ec=$?; wc -c "$SMOKE_DIR/addr/upgrade-output.addr.json" "$SMOKE_DIR/addr/upgrade-addr.err"; jq -c ".digest, .effects.status, .effects.gasUsed" "$SMOKE_DIR/addr/upgrade-output.addr.json"; cd "$SMOKE_DIR" && suic --json gas | jq -c "(.gasCoins | length), .addressMistBalance"; test "$ec" -eq 0
0
5000000000
6230 <SMOKE_DIR>/addr/upgrade-output.addr.json
 281 <SMOKE_DIR>/addr/upgrade-addr.err
6511 total
"T7kVALmhmyoDhZVxyvx98zsXMfe3FCgrTk7jAJCWNfL"
{"status":"success"}
{"computationCost":"1061000000","storageCost":"86313200","storageRebate":"1633837","nonRefundableStorageFee":"163"}
0
3854320637
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && cd "$SMOKE_DIR/addr" && D=$(jq -r .digest upgrade-output.addr.json) && suic --json tx-block "$D" > upgrade-addr.tx.json && jq -c "keys, (.transaction | keys), (.transaction.data | keys), (.transaction.data.gasData | keys)" upgrade-addr.tx.json
["balanceChanges","checkpoint","digest","effects","objectChanges","timestampMs","transaction"]
["data","txSignatures"]
["gasData","messageVersion","sender","transaction"]
["budget","owner","payment","price"]
exit=0
$ bash -c cd <SMOKE_DIR>/addr && jq -c ".digest, .transaction.data.gasData.payment, (.transaction.data.gasData.payment | length), .transaction.data.gasData.budget, .transaction.data.gasData.price, .effects.status, .effects.gasUsed, (.transaction.data | has(\"expiration\")), (.transaction | has(\"expiration\")), (.effects | keys)" upgrade-addr.tx.json; jq -c ".effects.gasObject | type" upgrade-addr.tx.json
"T7kVALmhmyoDhZVxyvx98zsXMfe3FCgrTk7jAJCWNfL"
[]
0
"1147667363"
"1000"
{"status":"success"}
{"computationCost":"1061000000","storageCost":"86313200","storageRebate":"1633837","nonRefundableStorageFee":"163"}
false
false
["accumulatorEvents","created","executedEpoch","gasObject","gasUsed","messageVersion","modifiedAtVersions","mutated","status","transactionDigest"]
"object"
exit=0
$ bash -c . <scratchpad>/forma.sh && diff <(shapeN <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json) <(shapeN <SMOKE_DIR>/addr/upgrade-output.addr.json); diff <(arrays <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json) <(arrays <SMOKE_DIR>/addr/upgrade-output.addr.json)
8a9,16
> effects.accumulatorEvents.*.accumulatorObj : string
> effects.accumulatorEvents.*.address : string
> effects.accumulatorEvents : array
> effects.accumulatorEvents.* : object
> effects.accumulatorEvents.*.operation : string
> effects.accumulatorEvents.*.ty : string
> effects.accumulatorEvents.*.value.integer : number
> effects.accumulatorEvents.*.value : object
65,68d72
< transaction.data.gasData.payment.*.digest : string
< transaction.data.gasData.payment.* : object
< transaction.data.gasData.payment.*.objectId : string
< transaction.data.gasData.payment.*.version : number
9c9
< transaction.data.gasData.payment : 1
---
> transaction.data.gasData.payment : 0
11c11
< effects.modifiedAtVersions : 2
---
> effects.modifiedAtVersions : 1
13,15c13,16
< effects.mutated : 2
< objectChanges : 3
< objectChanges.2.modules : 4
---
> effects.mutated : 1
> effects.accumulatorEvents : 1
> objectChanges : 2
> objectChanges.1.modules : 4
exit=1
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && for f in "<SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json" "$SMOKE_DIR/addr/upgrade-output.addr.json"; do jq -c '[.objectChanges[] | .type] | group_by(.) | map({t: .[0], n: length})' $f; jq -c --arg cap "$UPCAP" '[.objectChanges[] | select(.type=="mutated" and .objectId==$cap) | {type, version}]' $f; jq -c '[.objectChanges[] | select(.type=="published") | {packageId, version, modules}] | length' $f; done
[{"t":"mutated","n":2},{"t":"published","n":1}]
[{"type":"mutated","version":"4"}]
1
[{"t":"mutated","n":1},{"t":"published","n":1}]
[{"type":"mutated","version":"6"}]
1
exit=0
$ bash -c cd <SMOKE_DIR>/probe && N=<HOME real>/.nvm/versions/node/v26.13.0/bin/node && M=<repo>/contracts/scripts/deployment.mjs && $N parse-upgrade.mjs $M ../tmp/battleship-upgrade-02F5sc/upgrade-output.json && $N parse-upgrade.mjs $M ../addr/upgrade-output.addr.json
{"digest":"3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E","timestampMs":"1798494669229","packageId":"0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036","packageVersion":2,"upgradeCapId":"0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054"}
{"digest":"T7kVALmhmyoDhZVxyvx98zsXMfe3FCgrTk7jAJCWNfL","timestampMs":"1798495005382","packageId":"0x49e4f95fbc35c709b736155444cc7536f9720e1f099e2aa4f96eaca898fe7497","packageVersion":3,"upgradeCapId":"0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && { . "$SMOKE_DIR/ids.env" 2>/dev/null || true; } && smoke_guard && cd "$SMOKE_DIR" && suic --json object "$UPCAP" | jq -c ".content | {version, package, policy}" && suic --json object "$HOUSE" | jq -c ".content | {version, fee_rate, fees_collected, min_bet, max_bet}" | cmp - house.v1.fields.json && jq -n "{E_ctl: (1061000000+87301200-1633837), E_addr: (1061000000+87301200-1633837), R_2_6: (1061000000+87301200-2621738), R_2_8c: (1061000000+86313200-1633837), B_minus_E: (1147667363-1146667363), R_diff: ((1061000000+87301200-2621738) - (1061000000+86313200-1633837)), drop: (5000000000-3854320637)}" && cd <repo> && git status --short | wc -l && cmp contracts/Move.lock <scratchpad>/Move.lock.antes && cmp contracts/Published.toml <scratchpad>/Published.toml.antes
{"version":"3","package":"0x49e4f95fbc35c709b736155444cc7536f9720e1f099e2aa4f96eaca898fe7497","policy":0.0}
{
  "E_ctl": 1146667363,
  "E_addr": 1146667363,
  "R_2_6": 1145679462,
  "R_2_8c": 1145679363,
  "B_minus_E": 1000000,
  "R_diff": 99,
  "drop": 1145679363
}
0
exit=0
$ bash -c for f in localnet-upgrade-base.deployment.json localnet-upgrade-duel-coinflip.json localnet-object-package.json localnet.upgraded.deployment.json; do jq . <repo>/contracts/scripts/fixtures/$f | cmp - <repo>/contracts/scripts/fixtures/$f && tail -c1 <repo>/contracts/scripts/fixtures/$f | xxd -p; done; for f in <SMOKE_DIR>/base.deployment.json <SMOKE_DIR>/tmp/battleship-upgrade-02F5sc/upgrade-output.json <SMOKE_DIR>/object-nomap.json <SMOKE_DIR>/upgraded.fixture.json; do jq . $f | cmp - $f && tail -c1 $f | xxd -p; done; wc -c <repo>/contracts/scripts/fixtures/localnet-upgrade-base.deployment.json <repo>/contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json <repo>/contracts/scripts/fixtures/localnet-object-package.json <repo>/contracts/scripts/fixtures/localnet.upgraded.deployment.json <repo>/contracts/scripts/fixtures/Published.upgrade-base.localnet.toml
0a
0a
0a
0a
0a
0a
0a
0a
  818 <repo>/contracts/scripts/fixtures/localnet-upgrade-base.deployment.json
 7078 <repo>/contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json
 5413 <repo>/contracts/scripts/fixtures/localnet-object-package.json
 4767 <repo>/contracts/scripts/fixtures/localnet.upgraded.deployment.json
  582 <repo>/contracts/scripts/fixtures/Published.upgrade-base.localnet.toml
18658 total
exit=0
$ bash -c . <scratchpad>/forma.sh && cd <repo> && echo_unused=0; diff <(shapeN <(git show HEAD:contracts/scripts/fixtures/localnet-upgrade-base.deployment.json)) <(shapeN contracts/scripts/fixtures/localnet-upgrade-base.deployment.json); diff <(arrays <(git show HEAD:contracts/scripts/fixtures/localnet-upgrade-base.deployment.json)) <(arrays contracts/scripts/fixtures/localnet-upgrade-base.deployment.json)
exit=0
$ bash -c . <scratchpad>/forma.sh && cd <repo> && echo_unused=0; diff <(shapeN <(git show HEAD:contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json)) <(shapeN contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json); diff <(arrays <(git show HEAD:contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json)) <(arrays contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json)
15c15
< objectChanges.1.modules : 4
---
> objectChanges.2.modules : 4
exit=1
$ bash -c . <scratchpad>/forma.sh && cd <repo> && echo_unused=0; diff <(shapeN <(git show HEAD:contracts/scripts/fixtures/localnet-object-package.json)) <(shapeN contracts/scripts/fixtures/localnet-object-package.json); diff <(arrays <(git show HEAD:contracts/scripts/fixtures/localnet-object-package.json)) <(arrays contracts/scripts/fixtures/localnet-object-package.json)
exit=0
$ bash -c . <scratchpad>/forma.sh && cd <repo> && echo_unused=0; diff <(shapeN <(git show HEAD:contracts/scripts/fixtures/localnet.upgraded.deployment.json)) <(shapeN contracts/scripts/fixtures/localnet.upgraded.deployment.json); diff <(arrays <(git show HEAD:contracts/scripts/fixtures/localnet.upgraded.deployment.json)) <(arrays contracts/scripts/fixtures/localnet.upgraded.deployment.json)
exit=0
$ bash -c cd <repo> && diff <(git show HEAD:contracts/scripts/fixtures/Published.upgrade-base.localnet.toml | /usr/bin/grep -oE '^[a-z-]+ =' | sort) <(/usr/bin/grep -oE '^[a-z-]+ =' contracts/scripts/fixtures/Published.upgrade-base.localnet.toml | sort) | /usr/bin/grep -c '^[<>]'
0
exit=1
$ bash -c cd <repo>/contracts/scripts/fixtures && SP=<scratchpad> && while IFS=$(jq -rn "\"\\t\"") read -r f p v; do case "$f" in *.json) n=$(jq -r "$p" "$f");; *.toml) n=$(/usr/bin/grep -E "^$p = " "$f" | sed -E "s/^[a-z-]+ = \"?([^\"]*)\"?\$/\1/");; esac; jq -nr --arg f "$f" --arg p "$p" --arg v "$v" --arg n "$n" "[\$f,\$p,\$v,\$n] | @tsv"; done < $SP/viejo-g1.txt > $SP/nuevo-g1.txt; wc -l $SP/nuevo-g1.txt
39 <scratchpad>/nuevo-g1.txt
exit=0
$ cat <scratchpad>/nuevo-g1.txt   # columnas: fixture, ruta jq (o clave del .toml), valor viejo (viejo-g1.txt), valor nuevo (jq/grep de la fixture nueva)
localnet-upgrade-base.deployment.json	.chainId	29e4faac	75c818c8
localnet-upgrade-base.deployment.json	.packageId	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672	0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c
localnet-upgrade-base.deployment.json	.originalPackageId	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672	0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c
localnet-upgrade-base.deployment.json	.upgradeCapId	0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2	0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054
localnet-upgrade-base.deployment.json	.houseId	0xc59847f9aace34acd8ee0b6e0a8a9eb207a957da4793f3fe3b357249336f97f4	0xb54b332b95cd96e235ef6391a04225795f421b94f46c98cb89236307b345723c
localnet-upgrade-base.deployment.json	.houseCapId	0x99044ff6b8a7867fe851db123d3f878cbfdf9c1cca4783af445ee8743b395487	0xcb9ea5100e4f15f282cd46e10dffc743f5b9e089754011a067c216e235419336
localnet-upgrade-base.deployment.json	.publishTxDigest	BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF	D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14
localnet-upgrade-base.deployment.json	.publishTimestamp	2026-12-14T23:30:14.372Z	2026-12-28T21:48:33.902Z
localnet-upgrade-base.deployment.json	.sourceCommit	26f267626d797f3b2b1939c0fec496103b6d135f	26f267626d797f3b2b1939c0fec496103b6d135f
localnet-upgrade-base.deployment.json	.suiCliVersion	1.83.0-16d2dc1e05ed	1.83.0-16d2dc1e05ed
localnet-upgrade-base.deployment.json	.frameworkRev	05ad86a3e86c522deea116f80dc2bf2309a53363	05ad86a3e86c522deea116f80dc2bf2309a53363
localnet-upgrade-base.deployment.json	.packageVersion	1	1
localnet.upgraded.deployment.json	.chainId	29e4faac	75c818c8
localnet.upgraded.deployment.json	.packageId	0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0	0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036
localnet.upgraded.deployment.json	.originalPackageId	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672	0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c
localnet.upgraded.deployment.json	.upgradeCapId	0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2	0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054
localnet.upgraded.deployment.json	.houseId	0xc59847f9aace34acd8ee0b6e0a8a9eb207a957da4793f3fe3b357249336f97f4	0xb54b332b95cd96e235ef6391a04225795f421b94f46c98cb89236307b345723c
localnet.upgraded.deployment.json	.houseCapId	0x99044ff6b8a7867fe851db123d3f878cbfdf9c1cca4783af445ee8743b395487	0xcb9ea5100e4f15f282cd46e10dffc743f5b9e089754011a067c216e235419336
localnet.upgraded.deployment.json	.publishTxDigest	BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF	D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14
localnet.upgraded.deployment.json	.publishTimestamp	2026-12-14T23:30:14.372Z	2026-12-28T21:48:33.902Z
localnet.upgraded.deployment.json	.sourceCommit	ab61256275c31ba3d4050bed1e33c695159ca92a	ab61256275c31ba3d4050bed1e33c695159ca92a
localnet.upgraded.deployment.json	.suiCliVersion	1.86.0-dea419e6261a	1.86.1-a303423c9359
localnet.upgraded.deployment.json	.frameworkRev	2177079a531428cdd05fc726d1fe539ea82ca34c	2177079a531428cdd05fc726d1fe539ea82ca34c
localnet.upgraded.deployment.json	.packageVersion	2	2
localnet.upgraded.deployment.json	.upgrades[0].version	2	2
localnet.upgraded.deployment.json	.upgrades[0].packageId	0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0	0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036
localnet.upgraded.deployment.json	.upgrades[0].txDigest	PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv	3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E
localnet-upgrade-duel-coinflip.json	.digest	PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv	3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E
localnet-upgrade-duel-coinflip.json	.timestampMs	1797291066337	1798494669229
localnet-object-package.json	.objectId	0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0	0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036
localnet-object-package.json	.digest	BCVrL35mKrCeLdF8cgUbj2HiD27eAW3SkQCiewCEpPy4	EHntFAYbZ8VqHW2mHGfCkTARmdcdvXiAptsD41dEVksv
localnet-object-package.json	.prevTx	PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv	3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E
localnet-object-package.json	.version	2	2
Published.upgrade-base.localnet.toml	chain-id	29e4faac	75c818c8
Published.upgrade-base.localnet.toml	published-at	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672	0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c
Published.upgrade-base.localnet.toml	original-id	0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672	0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c
Published.upgrade-base.localnet.toml	version	1	1
Published.upgrade-base.localnet.toml	toolchain-version	1.83.0	1.83.0
Published.upgrade-base.localnet.toml	upgrade-capability	0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2	0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054
exit=0
$ bash -c cd <repo> && git diff -U0 -- contracts/scripts/deployment.test.mjs contracts/scripts/publish.test.mjs
diff --git a/contracts/scripts/deployment.test.mjs b/contracts/scripts/deployment.test.mjs
index 2689e62..11b4b36 100644
--- a/contracts/scripts/deployment.test.mjs
+++ b/contracts/scripts/deployment.test.mjs
@@ -356 +356 @@ test('normalizeId rellena, pasa a minúsculas y rechaza lo que no es hex', () =>
-// Fuentes reales (localnet aislada y desechable, CLI 1.86.0 sobre un v1 compilado con la 1.83.0; las de TASK-1a, con la 1.84.0):
+// Fuentes reales (localnet aislada y desechable, CLI 1.86.1 sobre un v1 compilado con la 1.83.0; las de TASK-1a, con la 1.84.0):
@@ -371,4 +371,4 @@ const UPGRADED = JSON.parse(UPGRADED_TEXT);
-const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
-const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
-const UPGRADED_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
-const UPGRADED_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
+const ORIGINAL_PKG = '0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c';
+const UPGRADED_PKG = '0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036';
+const UPGRADED_CAP = '0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054';
+const UPGRADED_DIGEST = '3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E';
@@ -377 +377 @@ const UPGRADE_META = Object.freeze({
-  suiCliVersion: '1.86.0-dea419e6261a',
+  suiCliVersion: '1.86.1-a303423c9359',
@@ -407 +407 @@ test('parseUpgradeOutput_with_the_test_upgrade_shape: ID nuevo, versión, digest
-    timestampMs: '1797291066337',
+    timestampMs: '1798494669229',
@@ -568 +568 @@ test('buildUpgradeDeployment: solo cambian los campos de "versión vigente"; la
-  assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF');
+  assert.equal(deployment.publishTxDigest, 'D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14');
@@ -706 +706 @@ test('validateDeployment: upgrades no consecutivo, último packageId ≠ package
-  assert.match(errorsOf(withFields({ packageId: PKG_V3 })), /el último upgrade \(0x5fc4.*\) ≠ packageId/);
+  assert.match(errorsOf(withFields({ packageId: PKG_V3 })), /el último upgrade \(0x8645.*\) ≠ packageId/);
@@ -743 +743 @@ test('checkConsistency_with_the_test_upgrade_shape: Published.toml de un upgrade
-      network: 'localnet', chainId: '29e4faac', publishedAt: ORIGINAL_PKG, originalId: ORIGINAL_PKG,
+      network: 'localnet', chainId: '75c818c8', publishedAt: ORIGINAL_PKG, originalId: ORIGINAL_PKG,
@@ -749 +749 @@ test('checkConsistency_with_the_test_upgrade_shape: Published.toml de un upgrade
-      network: 'localnet', chainId: '29e4faac', publishedAt: UPGRADED_PKG, originalId: ORIGINAL_PKG,
+      network: 'localnet', chainId: '75c818c8', publishedAt: UPGRADED_PKG, originalId: ORIGINAL_PKG,
@@ -792 +792 @@ test('parsePubfile rechaza una entrada incompleta o una línea que no entiende,
-  assert.throws(() => parsePubfile(text.replace('chain-id = "29e4faac"', 'chain-id = 29e4faac')), /chain-id debe ser un texto/);
+  assert.throws(() => parsePubfile(text.replace('chain-id = "75c818c8"', 'chain-id = 75c818c8')), /chain-id debe ser un texto/);
diff --git a/contracts/scripts/publish.test.mjs b/contracts/scripts/publish.test.mjs
index ce43d1d..dbef839 100644
--- a/contracts/scripts/publish.test.mjs
+++ b/contracts/scripts/publish.test.mjs
@@ -1045,6 +1045,6 @@ const UPGRADED = JSON.parse(UPGRADED_TEXT);
-const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
-const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
-const UPGRADE_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
-const UPGRADE_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
-const UPGRADE_LOCALNET_CHAIN_ID = '29e4faac';
-const REAL_SUI_VERSION_OUTPUT = 'sui 1.86.0-dea419e6261a\n';
+const ORIGINAL_PKG = '0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c';
+const UPGRADED_PKG = '0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036';
+const UPGRADE_CAP = '0x4902b369b0ce59656dda797fadb8d7e4a210c4b9d75ab5cdd33cc91bdf55c054';
+const UPGRADE_DIGEST = '3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E';
+const UPGRADE_LOCALNET_CHAIN_ID = '75c818c8';
+const REAL_SUI_VERSION_OUTPUT = 'sui 1.86.1-a303423c9359\n';
@@ -1475 +1475 @@ test('upgrade en localnet, variante A (--out): escribe solo ahí el json de la f
-    suiCliVersion: '1.86.0-dea419e6261a',
+    suiCliVersion: '1.86.1-a303423c9359',
@@ -1564 +1564 @@ test('upgrade: un pubfile ya avanzado (el json no registró el upgrade) o de otr
-  const otherChain = upgradeHarness({ files: { [SMOKE_PUBFILE]: PUBFILE_TEXT.replace('chain-id = "29e4faac"', 'chain-id = "cb1e492c"') } });
+  const otherChain = upgradeHarness({ files: { [SMOKE_PUBFILE]: PUBFILE_TEXT.replace('chain-id = "75c818c8"', 'chain-id = "cb1e492c"') } });
@@ -1849 +1849 @@ const RECORD_FLAGS = {
-  'sui-cli-version': '1.86.0-dea419e6261a',
+  'sui-cli-version': '1.86.1-a303423c9359',
@@ -1887 +1887 @@ test('record --upgrade usa el meta.json que dejó upgrade junto a la salida crud
-    suiCliVersion: '1.86.0-dea419e6261a',
+    suiCliVersion: '1.86.1-a303423c9359',
exit=0
$ bash -c cd <repo> && git grep -nI -F -f <scratchpad>/viejo-g1-patrones.txt -- . ':(exclude)documents' | cut -c1-210
contracts/fixtures/duel-clock.localnet.json:9:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/house-admin.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/deployment.test.mjs:43:const SUI_CLI_VERSION = '1.86.0-dea419e6261a';
contracts/scripts/deployment.test.mjs:371:const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
contracts/scripts/deployment.test.mjs:372:const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
contracts/scripts/deployment.test.mjs:373:const UPGRADED_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
contracts/scripts/deployment.test.mjs:374:const UPGRADED_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
contracts/scripts/deployment.test.mjs:377:  suiCliVersion: '1.86.0-dea419e6261a',
contracts/scripts/deployment.test.mjs:407:    timestampMs: '1797291066337',
contracts/scripts/deployment.test.mjs:568:  assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF');
contracts/scripts/deployment.test.mjs:706:  assert.match(errorsOf(withFields({ packageId: PKG_V3 })), /el último upgrade \(0x5fc4.*\) ≠ packageId/);
contracts/scripts/deployment.test.mjs:743:      network: 'localnet', chainId: '29e4faac', publishedAt: ORIGINAL_PKG, originalId: ORIGINAL_PKG,
contracts/scripts/deployment.test.mjs:749:      network: 'localnet', chainId: '29e4faac', publishedAt: UPGRADED_PKG, originalId: ORIGINAL_PKG,
contracts/scripts/deployment.test.mjs:792:  assert.throws(() => parsePubfile(text.replace('chain-id = "29e4faac"', 'chain-id = 29e4faac')), /chain-id debe ser un texto/);
contracts/scripts/fixtures/localnet.deployment.json:14:  "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/publish.test.mjs:69:  suiCliVersion: '1.86.0-dea419e6261a',
contracts/scripts/publish.test.mjs:1045:const ORIGINAL_PKG = '0xcc0278fc27af41f63b2dc0ccbe0f788116c42ca12e52abafc7ee9a43f4671672';
contracts/scripts/publish.test.mjs:1046:const UPGRADED_PKG = '0x5fc4cc14b2c00baaaa3979299798b66193a49c7c07853d07ee7ad162e56577f0';
contracts/scripts/publish.test.mjs:1047:const UPGRADE_CAP = '0x1a153e21922caa153f5a9ff9d9f617b59d87cbd97e6b1c25f594d8a119a7baf2';
contracts/scripts/publish.test.mjs:1048:const UPGRADE_DIGEST = 'PEmhCs8Rk434VbNbULKW1f4HsqoGgY2pDpc19UXnasv';
contracts/scripts/publish.test.mjs:1049:const UPGRADE_LOCALNET_CHAIN_ID = '29e4faac';
contracts/scripts/publish.test.mjs:1050:const REAL_SUI_VERSION_OUTPUT = 'sui 1.86.0-dea419e6261a\n';
contracts/scripts/publish.test.mjs:1475:    suiCliVersion: '1.86.0-dea419e6261a',
contracts/scripts/publish.test.mjs:1564:  const otherChain = upgradeHarness({ files: { [SMOKE_PUBFILE]: PUBFILE_TEXT.replace('chain-id = "29e4faac"', 'chain-id = "cb1e492c"') } });
contracts/scripts/publish.test.mjs:1849:  'sui-cli-version': '1.86.0-dea419e6261a',
contracts/scripts/publish.test.mjs:1887:    suiCliVersion: '1.86.0-dea419e6261a',
exit=0
$ bash -c cd <repo> && git grep -nI -F -f <scratchpad>/viejo-g1-patrones.txt -- . ':(exclude)documents' | cut -c1-200; git grep -nI -F -f <scratchpad>/viejo-g1-patrones.txt -- documents | cut -d: -f1 | sort | uniq -c
contracts/fixtures/duel-clock.localnet.json:9:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/house-admin.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/deployment.test.mjs:43:const SUI_CLI_VERSION = '1.86.0-dea419e6261a';
contracts/scripts/fixtures/localnet.deployment.json:14:  "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/publish.test.mjs:69:  suiCliVersion: '1.86.0-dea419e6261a',
      6 documents/COMPUERTA_PREUPGRADE_MULTIGAME.md
     10 documents/HANDOFF_MULTIGAME_146.md
      7 documents/HANDOFF_MULTIGAME_147.md
     62 documents/REPORTES_MULTIGAME_146.md
    149 documents/REPORTES_MULTIGAME_147.md
      2 documents/REVISION_HANDOFF_MULTIGAME_146_v1.md
      1 documents/REVISION_HANDOFF_MULTIGAME_147_v1.md
      1 documents/SMOKE_MULTIGAME.md
      7 documents/STATUS.md
exit=0
$ bash -c cd <repo>/contracts/scripts && /usr/bin/grep -nF 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF' deployment.test.mjs publish.test.mjs; /usr/bin/grep -n 'publishTxDigest' deployment.test.mjs publish.test.mjs | cut -c1-200; /usr/bin/grep -nE 'localnet-upgrade-base|localnet.upgraded.deployment|readFixture|loadFixture' deployment.test.mjs publish.test.mjs | cut -c1-200
deployment.test.mjs:568:  assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF');
deployment.test.mjs:186:    publishTxDigest: DIGEST,
deployment.test.mjs:565:  for (const key of ['originalPackageId', 'upgradeCapId', 'houseId', 'houseCapId', 'publishTxDigest', 'publishTimestamp', 'chainId']) {
deployment.test.mjs:568:  assert.equal(deployment.publishTxDigest, 'BJy11MtmERVkawP3EGbyB27Q2W295nkhrFJcHeZ8wiZF');
publish.test.mjs:1504:  for (const key of ['originalPackageId', 'upgradeCapId', 'houseId', 'houseCapId', 'publishTxDigest', 'publishTimestamp', 'chainId']) {
deployment.test.mjs:30:const readFixture = (name) => readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8');
deployment.test.mjs:31:const PUBLISH = JSON.parse(readFixture('localnet-publish.json'));
deployment.test.mjs:32:const DRY_RUN = JSON.parse(readFixture('localnet-publish-dry-run.json'));
deployment.test.mjs:33:const PUBLISHED_TOML = readFixture('Published.localnet.toml');
deployment.test.mjs:358:// - `localnet-upgrade-duel-coinflip.json` + `localnet-object-package.json` + `localnet-upgrade-base.deployment.json`
deployment.test.mjs:360://   `record` del v1; `localnet.upgraded.deployment.json` es el json que arma el script con esas tres.
deployment.test.mjs:363:const UPGRADE_TEST_SHAPE = JSON.parse(readFixture('localnet-upgrade.json'));
deployment.test.mjs:364:const UPGRADE_DRY_RUN_TEST_SHAPE = JSON.parse(readFixture('localnet-upgrade-dry-run.json'));
deployment.test.mjs:365:const UPGRADE_DUEL = JSON.parse(readFixture('localnet-upgrade-duel-coinflip.json'));
deployment.test.mjs:366:const OBJECT_PACKAGE = JSON.parse(readFixture('localnet-object-package.json'));
deployment.test.mjs:367:const UPGRADE_BASE = JSON.parse(readFixture('localnet-upgrade-base.deployment.json'));
deployment.test.mjs:368:const UPGRADED_TEXT = readFixture('localnet.upgraded.deployment.json');
deployment.test.mjs:763:  const before = parsePubfile(readFixture('Published.upgrade-before.localnet.toml'));
deployment.test.mjs:774:  const after = parsePubfile(readFixture('Published.upgrade.localnet.toml'));
deployment.test.mjs:778:  const copy = parsePubfile(readFixture('Published.upgrade-base.localnet.toml'));
deployment.test.mjs:786:  const text = readFixture('Published.upgrade-base.localnet.toml');
publish.test.mjs:1031:// `localnet-upgrade-*`, `localnet-object-package.json`, `localnet.upgraded.deployment.json`): la forma de la salida del
publish.test.mjs:1038:const UPGRADE_BASE_TEXT = readRepoFile('./fixtures/localnet-upgrade-base.deployment.json');
publish.test.mjs:1039:const UPGRADED_TEXT = readRepoFile('./fixtures/localnet.upgraded.deployment.json');
exit=0
$ bash -c cd <scratchpad> && /usr/bin/grep -n "^✔ upgrade en localnet, variante A (--out)\|^✔ upgrade en testnet con TTY\|^✔ upgrade en testnet: la transacción real va siempre\|^✔ upgrade en testnet con --dry-run\|^✔ upgrade en testnet: si Published.toml no cambió\|^✔ upgrade en testnet: un dry run que cambia Move.lock\|^✔ upgrade en testnet: un error del dry run" raw-147-2.9-tests.txt | cut -c1-170; /usr/bin/grep -c "^✖\|^✗" raw-147-2.9-tests.txt
147:✔ upgrade en localnet, variante A (--out): escribe solo ahí el json de la fixture, con los vectores previstos y nada prohibido (3.82622ms)
162:✔ upgrade en testnet con TTY y "testnet": dry run → confirmación → upgrade → lectura de orígenes → json coherente con Published.toml (2.924236ms)
163:✔ upgrade en testnet: la transacción real va siempre después de la confirmación; sin TTY o con otra respuesta no se envía (10.506802ms)
164:✔ upgrade en testnet con --dry-run: no pide confirmación, no envía el upgrade real y no escribe nada (1.228318ms)
167:✔ upgrade en testnet: si Published.toml no cambió como se espera, el json NO se escribe y el mensaje dice STOP, el digest y record --upgrade (6.562308ms)
168:✔ upgrade en testnet: un dry run que cambia Move.lock es error (repin pendiente, H13) y no se envía el upgrade (1.431392ms)
169:✔ upgrade en testnet: un error del dry run (p. ej. compatibilidad) corta antes de la confirmación y del upgrade (2.52846ms)
0
exit=1
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo>/contracts && node --version && node --test scripts/*.test.mjs
v26.13.0
✔ parsePublishOutput extrae IDs, versión, digest y timestamp del fixture real (3.595161ms)
✔ parsePublishOutput no depende de la posición en objectChanges (0.611759ms)
✔ parsePublishOutput rechaza una transacción que no terminó en success (0.684158ms)
✔ parsePublishOutput rechaza una salida sin objeto published (0.404002ms)
✔ parsePublishOutput rechaza dos Houses creadas (0.545528ms)
✔ parsePublishOutput rechaza una salida sin HouseCap (0.420957ms)
✔ parsePublishOutput rechaza una salida sin UpgradeCap (0.403447ms)
✔ parsePublishOutput rechaza una House de otro paquete (0.391778ms)
✔ parsePublishOutput rechaza una House no compartida (0.45208ms)
✔ parseDryRunOutput sobre el fixture real: ok, gas estimado y los cuatro IDs (0.611836ms)
✔ parseDryRunOutput da ok = false si el status no es success o falta un objeto (0.506172ms)
✔ buildDeployment arma los 14 campos en orden y validateDeployment lo acepta (1.713497ms)
✔ SEG-3: ningún valor del json armado es una dirección de cuenta del fixture (0.765696ms)
✔ validateDeployment: falta schemaVersion (0.317175ms)
✔ validateDeployment: falta network (0.182808ms)
✔ validateDeployment: falta chainId (0.20737ms)
✔ validateDeployment: falta packageId (0.179264ms)
✔ validateDeployment: falta originalPackageId (0.167883ms)
✔ validateDeployment: falta packageVersion (0.172673ms)
✔ validateDeployment: falta upgradeCapId (0.185253ms)
✔ validateDeployment: falta houseId (0.161613ms)
✔ validateDeployment: falta houseCapId (0.140296ms)
✔ validateDeployment: falta publishTxDigest (0.14601ms)
✔ validateDeployment: falta publishTimestamp (0.151074ms)
✔ validateDeployment: falta sourceCommit (0.15827ms)
✔ validateDeployment: falta suiCliVersion (0.1317ms)
✔ validateDeployment: falta frameworkRev (0.129497ms)
✔ validateDeployment rechaza: clave desconocida (0.287728ms)
✔ validateDeployment rechaza: ID corto (0.202506ms)
✔ validateDeployment rechaza: ID en mayúsculas (0.182256ms)
✔ validateDeployment rechaza: testnet con chain id ajeno (1.01617ms)
✔ validateDeployment rechaza: localnet con el chain id de testnet (0.180317ms)
✔ validateDeployment rechaza: localnet con el chain id de mainnet (0.155821ms)
✔ validateDeployment rechaza: sourceCommit null en testnet (0.150537ms)
✔ validateDeployment rechaza: network mainnet (0.184556ms)
✔ validateDeployment rechaza: publishTimestamp sin milisegundos (0.170533ms)
✔ validateDeployment rechaza: publishTimestamp sin Z (0.150379ms)
✔ validateDeployment: opcional registrado ausente es válido y con formato malo es error (0.505596ms)
✔ parsePublishedToml lee cada campo del fixture real (0.832341ms)
✔ parsePublishedToml rechaza una línea inesperada con su número (0.325403ms)
✔ parsePublishedToml rechaza: clave desconocida, con su número de línea (0.288058ms)
✔ parsePublishedToml rechaza: clave duplicada, con su número de línea (0.16591ms)
✔ parsePublishedToml rechaza: sección duplicada, con su número de línea (0.166492ms)
✔ parsePublishedToml rechaza: sección incompleta, con su número de línea (0.172467ms)
✔ parsePublishedToml rechaza: build-config que no es tabla en línea, con su número de línea (0.159927ms)
✔ parsePublishedToml rechaza: entero mal formado, con su número de línea (0.143209ms)
✔ parsePublishedToml rechaza: texto sin comillas, con su número de línea (0.129364ms)
✔ checkConsistency: igual ⇒ [] y cada campo distinto ⇒ una diferencia (0.591335ms)
✔ readFrameworkRev lee el rev de [pinned.testnet.Sui] del Move.lock del repo (0.379489ms)
✔ redactAddresses oculta direcciones y deja intactos digests y texto sin hex (0.239852ms)
✔ normalizeId rellena, pasa a minúsculas y rechaza lo que no es hex (0.214007ms)
✔ parseUpgradeOutput_with_the_test_upgrade_shape: ID nuevo, versión, digest, timestamp y UpgradeCap del upgrade real (0.410254ms)
✔ parseUpgradeOutput_with_the_test_upgrade_shape no depende de la posición en objectChanges ni devuelve cuentas (0.541469ms)
✔ parseUpgradeOutput rechaza lo que no es un upgrade registrable (sin success, sin published, dos, sin UpgradeCap mutado) (1.3583ms)
✔ parseUpgradeOutput rechaza la salida de una publicación (versión 1 y sin UpgradeCap mutado) (0.270977ms)
✔ parseUpgradeDryRunOutput_with_the_test_upgrade_shape: ok, gas estimado y los IDs simulados (1.021145ms)
✔ parseTypeOriginsOutput (fixture real de object --json): 24 tipos con IDs a 64 hex, house y game en el original (1.648011ms)
✔ parseTypeOriginsOutput: ordenado por (módulo, nombre) con texto plano y determinista (dos corridas, mismo resultado) (2.436812ms)
✔ parseTypeOriginsOutput: un ID no normalizado (corto, mayúsculas) se normaliza a 0x + 64 hex (0.835175ms)
✔ parseTypeOriginsOutput: tabla vacía, ausente, entrada mal formada, par repetido, paquete o versión ajenos ⇒ mensaje claro (1.840666ms)
✔ parseTypeOriginsOutput: dos tipos del mismo módulo con definingId distintos se conservan (S-2) (0.568768ms)
✔ buildUpgradeDeployment: el upgrade real sobre el despliegue base da exactamente el json de la fixture (1.20818ms)
✔ buildUpgradeDeployment: solo cambian los campos de "versión vigente"; la publicación original no se toca (0.2381ms)
✔ SEG-3: el json del upgrade no trae ninguna dirección de cuenta de la salida de la CLI (1.181138ms)
✔ buildUpgradeDeployment: un segundo upgrade (v2 → v3) suma una entrada y reemplaza typeOrigins (0.577195ms)
✔ buildUpgradeDeployment: versión que no es la siguiente (p. ej. registrar dos veces el mismo upgrade) o UpgradeCap ajeno ⇒ error (0.448735ms)
✔ validateDeployment acepta el testnet.json actual (sin upgrades ni typeOrigins, packageVersion 1) y el json real del upgrade (0.800928ms)
✔ validateDeployment: con packageVersion > 1, upgrades y typeOrigins son obligatorios (0.799399ms)
✔ validateDeployment rechaza upgrades mal formado (2.316307ms)
✔ validateDeployment rechaza typeOrigins mal formado (1.020203ms)
✔ validateDeployment: un par (módulo, nombre) repetido rechaza; dos entradas del mismo módulo con definingId distintos se aceptan (S-2) (0.817707ms)
✔ validateDeployment: un definingId ajeno, o un tipo de house/game con otro ID, rechaza (2.317821ms)
✔ validateDeployment: upgrades no consecutivo, último packageId ≠ packageId o última versión ≠ packageVersion rechazan (1.087854ms)
✔ checkConsistency_with_the_test_upgrade_shape: Published.toml de un upgrade (versión 2) coincide; el viejo no (0.334855ms)
✔ parsePubfile_with_the_test_upgrade_shape: el pubfile efímero antes y después de test-upgrade (0.980008ms)
✔ parsePubfile rechaza una entrada incompleta o una línea que no entiende, con su número (0.815956ms)
✔ runSui invoca sin shell, con n por stdin, maxBuffer de 64 MiB, cwd contracts/ y el SUI_CONFIG_DIR validado (4.972884ms)
✔ runSui invoca cada vector permitido (5.064211ms)
✔ runSui rechaza sin invocar todo vector fuera de la lista blanca (1.712575ms)
✔ allowlist (#73): los vectores de upgrade y object se aceptan; un vector parecido se rechaza (1.655879ms)
✔ upgradeCliArgs: testnet = upgrade, localnet = test-upgrade con el pubfile; con y sin dry run; siempre dentro de la lista blanca (0.418916ms)
✔ runSui no invoca sin un configDir validado (0.296974ms)
✔ publishCliArgs: ambas redes, con y sin dry run, siempre dentro de la lista blanca (0.314501ms)
✔ runGit solo admite status --porcelain y rev-parse HEAD, sin shell y en contracts/ (0.488964ms)
✔ parseCliArgs: subcomandos y opciones válidos (1.461912ms)
✔ parseCliArgs rechaza subcomando inválido, opción desconocida o ajena al subcomando y --yes/--force/-y (1.258306ms)
✔ main: uso inválido ⇒ exit 2; guarda de argumentos ⇒ exit 1 (sin invocar la CLI) (2.010921ms)
✔ main: --out con --network testnet ⇒ exit 1 sin leer la config ni invocar la CLI (0.79707ms)
✔ main: con un Node que no es el de .nvmrc ⇒ exit 1 y el mensaje, antes de los argumentos, la config y la CLI (0.706448ms)
✔ checkNodeVersion: el major de Node debe ser el de .nvmrc (1.314537ms)
✔ checkNodeVersion: el .nvmrc real del repo acepta el Node que corre los tests (la CI usa .nvmrc) (0.263355ms)
✔ isEntryPoint: import.meta.main si es boolean; si no, realpath de argv[1] contra el del módulo (0.407959ms)
✔ checkPublishArgs: red válida y --pubfile-path obligatorio en localnet y prohibido en testnet (0.253868ms)
✔ checkPublishArgs y checkOutArg: --out prohibido en testnet (también vacío) y admitido en localnet (0.27605ms)
✔ checkConfigDirGuard rechaza config ausente, relativa, inexistente, sin client.yaml o dentro de ~/.sui (0.831043ms)
✔ checkConfigDirGuard acepta una config propia y devuelve su realpath (0.183853ms)
✔ checkConfigDirGuard: una excepción de fs ⇒ SUI_CONFIG_DIR inválido con solo su código, sin ruta ni mensaje original (0.695309ms)
✔ checkNetworkGuard: env activo distinto ⇒ error sin consultar el chain id (0.315492ms)
✔ checkNetworkGuard: chain id según la red (0.372463ms)
✔ readCliJson y chainIdFromCli leen la salida --json de active-env y chain-identifier (0.540708ms)
✔ redactConfigDir: realpath y valor original ⇒ <SUI_CONFIG_DIR>, la ruta más larga primero, sin tocar el resto (0.317158ms)
✔ readCliJson, formatCliFailure e interpretCliRun: el stderr de la CLI sale sin la ruta de la config ni direcciones (0.724994ms)
✔ checkCliVersion compara con SUI_VERSION/SUI_COMMIT de ci.yml (0.766338ms)
✔ checkTestnetPreconditions: árbol sucio, json o entrada existentes ⇒ error (1.11972ms)
✔ checkLockUnchanged: testnet distinto ⇒ error; localnet distinto ⇒ aviso; igual ⇒ ok (0.200084ms)
✔ confirmación: solo en testnet sin dry run; sin TTY o sin "testnet" aborta (0.329968ms)
✔ confirmación: ninguna variable de entorno la omite (0.329368ms)
✔ resolveRecordMeta: usa meta.json si existe (0.285081ms)
✔ resolveRecordMeta: sin meta.json exige los flags (0.436032ms)
✔ resolveRecordMeta: red o chain id incoherentes con --network ⇒ error (0.243417ms)
✔ checkDeployments: sin archivos ni Published.toml ⇒ 0 despliegues (0.297902ms)
✔ checkDeployments: localnet válido sin entrada en Published.toml (1.183466ms)
✔ checkDeployments: testnet sin Published.toml ⇒ error (0.947493ms)
✔ checkDeployments: entrada de Published.toml sin json ⇒ error (0.238636ms)
✔ checkDeployments: nombre de archivo distinto de network ⇒ error (0.276418ms)
✔ checkDeployments: json inválido ⇒ error (0.411165ms)
✔ checkDeployments: testnet coherente con su [published.testnet]; una diferencia ⇒ error (0.776521ms)
✔ checkDeployments: json que no es un objeto ⇒ error legible, sin TypeError (H3) (0.28437ms)
✔ checkDeployments: Published.toml con formato inválido ⇒ error con su línea (0.177892ms)
✔ fixtures/localnet.deployment.json = buildDeployment del fixture con los valores fijos (0.220411ms)
✔ formatSummary: los 14 campos y el siguiente paso con el prefijo guardado, sin direcciones de cuentas (1.050018ms)
✔ formatSummary (m-2): en testnet las dos líneas de comando se pegan tal cual (bash -n, sin ejecutar) (12.912646ms)
✔ formatCliFailure: digest de stderr, stderr redactado con y sin 0x y consejo fijo tras publicar (0.436011ms)
✔ formatCliFailure: sin publicación real (dry run, record) no aconseja buscar el digest; sin dir no lo nombra (0.422075ms)
✔ formatCliFailure (H-1): estado ≠ 0 con el digest solo en stdout ⇒ solo la línea del digest y el motivo (0.513923ms)
✔ formatCliFailure (H-1): digests distintos en stderr y stdout ⇒ gana el de stderr (0.329069ms)
✔ formatCliFailure (H-1): estado ≠ 0 sin digest ⇒ sin línea Digest, con la línea del motivo (0.281134ms)
✔ interpretCliRun (H-1): estado 0 con stdout no JSON ⇒ no se mira el stdout (ni digest ni motivo) (0.55135ms)
✔ formatPostPublishFailure: directorio temporal, digest y receta de record, sin direcciones (H2) (0.396573ms)
✔ interpretCliRun: estado ≠ 0, stdout que no parsea o forma inválida ⇒ solo la ruta, nunca el stdout (0.732004ms)
✔ interpretCliRun: salida real ⇒ el resultado del parser (0.43756ms)
✔ parseCliArgs: upgrade, record --upgrade y las combinaciones inválidas (1.384143ms)
✔ checkPublishArgs con command upgrade: mismas reglas de red, --pubfile-path y --out, con el mensaje de la Receta U (0.594465ms)
✔ main (#73): flags solo-localnet en testnet, pubfile ausente en localnet y record --upgrade sin --type-origins ⇒ exit 1; --type-origins sin --upgrade ⇒ exit 2 (4.024685ms)
✔ main (#73): upgrade en testnet, con o sin --dry-run, sin SUI_CONFIG_DIR sale con 1 en la guarda de config, antes de cualquier CLI (0.961632ms)
✔ checkConfirmation: el verbo de la acción cambia el mensaje, no la regla (sin TTY o sin "testnet" aborta) (0.294228ms)
✔ formatCliFailure con retryAdvice propio: el consejo del upgrade reemplaza al de la publicación (0.171105ms)
✔ checkUpgradeBase: sin json base, inválido o de otra red ⇒ error claro (el upgrade no inventa ni publica) (1.368245ms)
✔ checkUpgradePreconditions: testnet exige árbol limpio, [published.testnet] y un json base coherente con él (0.982154ms)
✔ checkPubfileGuard (Receta U): source.local = contracts/ sigue; otra ruta aborta con el mensaje de la receta y sin editar nada (1.674658ms)
✔ checkPubfileGuard: el pubfile tiene que ser el del despliegue base (otra génesis o un upgrade que el json no registró) (0.547033ms)
✔ checkUpgradeChain: el json base y el pubfile son de la cadena del env activo (0.286522ms)
✔ parseUpgradeRaw: el upgrade real se interpreta; un error de la CLI o una salida sin cambio de paquete ("digest inexistente") fallan claro (1.553427ms)
✔ formatUpgradeSummary y formatPostUpgradeFailure: IDs y digests públicos, los pasos que siguen y ninguna dirección de cuenta (0.628545ms)
✔ upgrade en localnet, variante A (--out): escribe solo ahí el json de la fixture, con los vectores previstos y nada prohibido (3.82622ms)
✔ upgrade en localnet, variante B (sin --out): reescribe contracts/deployments/localnet.json con upgrades y typeOrigins (4.493837ms)
✔ upgrade en localnet con árbol sucio: sourceCommit null (como publish); los campos base se conservan y solo cambia la versión vigente (3.503598ms)
✔ upgrade en localnet con --dry-run: dry run ok, sin upgrade real, sin json y sin confirmación (2.338537ms)
✔ upgrade: sin deployments/<red>.json base aborta con el mensaje claro y sin invocar sui (1.405799ms)
✔ upgrade: un json base que no es JSON válido o es inválido aborta sin invocar sui (1.173651ms)
✔ upgrade (Receta U): con un pubfile cuyo source.local apunta a otra ruta aborta con el mensaje de la receta y sin invocar sui (2.71649ms)
✔ upgrade: un pubfile ya avanzado (el json no registró el upgrade) o de otra génesis aborta antes de pagar gas (1.179758ms)
✔ upgrade: el despliegue base de otra cadena, o un env activo que no es --network, aborta antes del dry run y del upgrade (1.947905ms)
✔ upgrade: la guarda de config rechaza una config ausente o dentro de ~/.sui antes de leer nada o invocar la CLI (0.961827ms)
✔ upgrade: una CLI de otra versión que ci.yml es solo un aviso en localnet y error en testnet (3.219322ms)
✔ upgrade: un dry run con otra versión (el json base no es el estado de la cadena) o un error de compatibilidad ⇒ STOP, nunca --skip-verify-compatibility (3.880846ms)
✔ upgrade: una CLI que falla muestra el stderr sin direcciones ni la ruta de la config, con el consejo del upgrade, y no escribe el json (2.298246ms)
✔ upgrade: si falla la lectura de la tabla de orígenes después del upgrade, el mensaje dice que ya se ejecutó y cómo rearmar con record --upgrade (3.991526ms)
✔ upgrade: el UpgradeCap que avanzó la transacción real tiene que ser el del json base (si no, no se registra) (2.337575ms)
✔ upgrade en testnet con TTY y "testnet": dry run → confirmación → upgrade → lectura de orígenes → json coherente con Published.toml (2.924236ms)
✔ upgrade en testnet: la transacción real va siempre después de la confirmación; sin TTY o con otra respuesta no se envía (10.506802ms)
✔ upgrade en testnet con --dry-run: no pide confirmación, no envía el upgrade real y no escribe nada (1.228318ms)
✔ upgrade en testnet: árbol sucio, sin testnet.json, sin [published.testnet] o un json que no coincide con Published.toml abortan sin invocar sui (1.710092ms)
✔ upgrade en testnet: los flags solo-localnet (--out, --pubfile-path) se rechazan antes de cualquier cosa (0.696986ms)
✔ upgrade en testnet: si Published.toml no cambió como se espera, el json NO se escribe y el mensaje dice STOP, el digest y record --upgrade (6.562308ms)
✔ upgrade en testnet: un dry run que cambia Move.lock es error (repin pendiente, H13) y no se envía el upgrade (1.431392ms)
✔ upgrade en testnet: un error del dry run (p. ej. compatibilidad) corta antes de la confirmación y del upgrade (2.52846ms)
✔ record --upgrade rearma offline el mismo json que escribió upgrade, sin invocar sui, git ni la red (1.031439ms)
✔ record --upgrade: el json es idéntico al de upgrade con los mismos datos (variante A y record) (2.140103ms)
✔ record --upgrade usa el meta.json que dejó upgrade junto a la salida cruda (como record), sin los cuatro flags (1.076621ms)
✔ record --upgrade: argumentos faltantes, base ausente, salida de error de la CLI o sin cambio de paquete ("digest inexistente") fallan claro y sin escribir (4.617465ms)
✔ record --upgrade en testnet: solo escribe si el json coincide con el Published.toml ya existente; si no, STOP sin registrar (2.133326ms)
✔ ningún test ni código de upgrade llega a la CLI real: spawn siempre inyectado y SUI_BIN inexistente en los tests de main (1.716929ms)
ℹ tests 173
ℹ suites 0
ℹ pass 173
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 318.858824
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo>/contracts && node scripts/publish.mjs check && test ! -e deployments/localnet.json && ls deployments && cd .. && git status --short && git diff --stat
1 despliegue(s) válidos y coherentes con Published.toml
testnet.json
 M contracts/scripts/deployment.test.mjs
 M contracts/scripts/fixtures/Published.upgrade-base.localnet.toml
 M contracts/scripts/fixtures/localnet-object-package.json
 M contracts/scripts/fixtures/localnet-upgrade-base.deployment.json
 M contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json
 M contracts/scripts/fixtures/localnet.upgraded.deployment.json
 M contracts/scripts/publish.test.mjs
 contracts/scripts/deployment.test.mjs              |  24 ++---
 .../fixtures/Published.upgrade-base.localnet.toml  |   8 +-
 .../scripts/fixtures/localnet-object-package.json  |  56 +++++------
 .../fixtures/localnet-upgrade-base.deployment.json |  16 ++--
 .../fixtures/localnet-upgrade-duel-coinflip.json   | 106 ++++++++++-----------
 .../fixtures/localnet.upgraded.deployment.json     |  70 +++++++-------
 contracts/scripts/publish.test.mjs                 |  20 ++--
 7 files changed, 150 insertions(+), 150 deletions(-)
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm test -w app

> test
> vitest run


 RUN  v5.0.5 <repo>/app


 Test Files  97 passed (97)
      Tests  2138 passed (2138)
   Start at  16:59:40
   Duration  39.20s (environment 60%, tests 16%, import 12%, setup 10%, transform 2%, worker 1%)

Environment  jsdom was created 97 times · 223.65s total, 60% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

exit=0
$ bash -c cd <repo> && wc -l <scratchpad>/direcciones-g1.txt <scratchpad>/direcciones-todas-147-2.txt | cut -c1-20; git diff -- . ':(exclude)contracts/fixtures' ':(exclude)contracts/scripts/fixtures' | /usr/bin/grep -cFf <scratchpad>/direcciones-todas-147-2.txt; git diff -U0 | /usr/bin/grep '^+' | /usr/bin/grep -cFf <scratchpad>/direcciones-g1.txt; for f in localnet-upgrade-base.deployment.json localnet-upgrade-duel-coinflip.json localnet-object-package.json localnet.upgraded.deployment.json Published.upgrade-base.localnet.toml; do /usr/bin/grep -cFf <scratchpad>/direcciones-g1.txt contracts/scripts/fixtures/$f; done
   5 <scratchpad>/direcciones-g1.txt   (el comando cortó la ruta con cut -c1-20; el conteo es la primera columna)
  15 <scratchpad>/direcciones-todas-147-2.txt
  20 total
0
10
0
10
0
0
0
exit=1
$ bash -c D=<SMOKE_DIR>; P=$(cat $D/sui.pid); if kill -0 "$P" 2>/dev/null; then exit 3; fi; ss -ltn | /usr/bin/grep -c ":19000 "; ss -ltn | /usr/bin/grep ":9000 " | diff - <scratchpad>/ss9000-antes-147-2.txt && ss -ltn | /usr/bin/grep -c ":9000 "; ps -eo pid,args | /usr/bin/grep -c "[s]ui-v1.86.1"
0
2
0
exit=1
$ bash -c cd <repo> && test ! -e contracts/deployments/localnet.json && ! compgen -G "contracts/Pub.*.toml" && git status --short && git status --short --untracked-files=all | wc -l && git rev-parse HEAD && du -sk <HOME real>/.move && stat -c "%y %s %n" <HOME real>/.sui/sui_config/client.yaml && ls -la <HOME real>/.sui/sui_config/ | wc -l && sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12 && ls $SP/g1-147/tmp | head -5
 M contracts/scripts/deployment.test.mjs
 M contracts/scripts/fixtures/Published.upgrade-base.localnet.toml
 M contracts/scripts/fixtures/localnet-object-package.json
 M contracts/scripts/fixtures/localnet-upgrade-base.deployment.json
 M contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json
 M contracts/scripts/fixtures/localnet.upgraded.deployment.json
 M contracts/scripts/publish.test.mjs
7
61a52250beca76b6e4e94d558a39abcc2842fedd
229136	<HOME real>/.move
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
4
ef12fd09615f
ls: cannot access '/g1-147/tmp': No such file or directory
exit=0
$ bash -c stat -c "%y %s %n" <HOME real>/.sui/sui_config/client.yaml; ls -la <HOME real>/.sui/sui_config/; sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12; du -sk <HOME real>/.move; ss -ltn | /usr/bin/grep -c ":19000 "; ss -ltn | /usr/bin/grep ":9000 " | diff - <scratchpad>/ss9000-antes-147-2.txt && ss -ltn | /usr/bin/grep -c ":9000 "; git -C <repo> status --short; git -C <repo> status --short --untracked-files=all | wc -l; ps -eo pid,args | /usr/bin/grep -c "[s]ui-v1"
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
total 12
drwx------ 2 <usuario> <usuario> 4096 Oct 30 16:04 .
drwx------ 3 <usuario> <usuario> 4096 Oct 30 16:04 ..
-rw-rw-r-- 1 <usuario> <usuario>  244 Oct 30 17:52 client.yaml
ef12fd09615f
229136	<HOME real>/.move
0
2
 M contracts/scripts/deployment.test.mjs
 M contracts/scripts/fixtures/Published.upgrade-base.localnet.toml
 M contracts/scripts/fixtures/localnet-object-package.json
 M contracts/scripts/fixtures/localnet-upgrade-base.deployment.json
 M contracts/scripts/fixtures/localnet-upgrade-duel-coinflip.json
 M contracts/scripts/fixtures/localnet.upgraded.deployment.json
 M contracts/scripts/publish.test.mjs
7
0
exit=1
$ bash -c /usr/bin/grep -c 'command not found' <scratchpad>/REPORTE_MULTIGAME_147_parte2.txt; /usr/bin/grep -nE 'Cannot run genesis|sui_config|Address already in use' <scratchpad>/REPORTE_MULTIGAME_147_parte2.txt | cut -c1-110
1
187:- Guarda de `~/.sui/sui_config/` (solo `stat`, `ls -la`, 12 hex de `sha256sum`; nunca `cat`): al arrancar 
216:- `~/.sui/sui_config/`: solo `client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd096
223:- Guardas sobre este borrador: `grep -c 'command not found'` y `/usr/bin/grep -nE 'Cannot run genesis|sui_
1529:$ bash -c cd <repo> && test ! -e contracts/deployments/localnet.json && ! compgen -G "contracts/Pub.*.tom
1540:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
exit=0
$ bash -c cd <repo> && for p in '[0-9a-fA-F]{40,64}' '0x[0-9a-fA-F]{8,}' 'suiprivkey|mnemonic|seed phrase|/home/|/Users/|claude-[0-9]+|-home-' '[0-9a-fA-F]{4}(…|\.\.\.)[0-9a-fA-F]{4}'; do git diff -U0 | /usr/bin/grep '^+' | /usr/bin/grep -cE "$p"; done; for f in $(git diff --name-only); do /usr/bin/grep -c '' /dev/null; git diff -U0 -- $f | /usr/bin/grep '^+' | /usr/bin/grep -cE '[0-9a-fA-F]{40,64}|0x[0-9a-fA-F]{8,}'; done
92
92
0
0
0
3
0
3
0
26
0
5
0
22
0
30
0
3
exit=0
$ bash -c cd <scratchpad> && for f in anexo-147-2.*.txt; do /usr/bin/grep -cFf direcciones-todas-147-2.txt $f; done | sort | uniq -c; /usr/bin/grep -cFf direcciones-todas-147-2.txt <scratchpad>/REPORTE_MULTIGAME_147_parte2.txt; /usr/bin/grep -cFf direcciones-g1.txt <scratchpad>/REPORTE_MULTIGAME_147_parte2.txt; ls anexo-147-2.*.txt | wc -l
     28 0
0
0
28
exit=0


---

## Parte 2 — notas del orquestador tras la revisión del MID

El MID revisó la parte 2 (texto completo más abajo, "Parte 2 — revisión del MID"): **PASA CON CAMBIOS** (0 🔴, 1 🟠, 6 🟡, 5 🔵). Ningún hallazgo toca las cifras, las cinco fixtures ni los literales de los tests. El orquestador **no edita el texto del DEV**: lo que sigue lo completa **aquí** (evidencia que faltaba, formato, aclaraciones). Lo hace sin volver a correr nada ni recapturar archivos.

**F-1 🟠 — texto de los errores de 2.5b, del reintento y de 2.8b (que estaba solo en la narrativa).** Copiado de las salidas que dejó el DEV en `<SMOKE_DIR>` (`probe-a.out`, `probe-b.out`, `retry.out`) y, para el primer intento del PTB de 2.8b (cuya salida no se guardó en un archivo del DEV: el redirect `2>` era a `merge2.dry.err`, que quedó vacío), del resultado del comando en la transcripción del DEV. Las líneas con las cuentas no existen en estas salidas: control `grep -cFf` con el conjunto de 5 y el de 15 sobre cada una = 0 (el conteo, no el conjunto). Los IDs que aparecen son de paquetes u objetos moneda de la génesis desechable.

Sonda 2.5b (a), `--gas-budget 1060000000` (`probe-a.out`, 8 líneas; sin digest):

```
[Note]: Dependency sources are no longer verified automatically during publication and upgrade. You can pass the `--verify-deps` option if you would like to verify them as part of publication or upgrade.
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
Gas selection failed

Caused by:
    code: 'Client specified an invalid argument', message: "Error checking transaction input objects: Gas budget: 1060000000 is lower than min: 1061000000"
```

Sonda 2.5b (b), `--gas-budget 1100000000` (`probe-b.out`, 5 líneas):

```
[Note]: Dependency sources are no longer verified automatically during publication and upgrade. You can pass the `--verify-deps` option if you would like to verify them as part of publication or upgrade.
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
Error executing transaction 'AK9fHbGELBfimXcfAfoe9trEhE8oJZesxhV8eXmiqj6N': InsufficientGas
```

Reintento de 2.8 con el pubfile ya usado (`retry.out`, 5 líneas):

```
[Note]: Dependency sources are no longer verified automatically during publication and upgrade. You can pass the `--verify-deps` option if you would like to verify them as part of publication or upgrade.
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
Error executing transaction '5mUmAzLut4zxvRibWGAVUGT4qzPuz3oeGSiSRFDA6yNw': PackageUpgradeError { upgrade_error: PackageIDDoesNotMatch { package_id: 0x1cd8e2d1f33c6faedd2fc603701b0601a0a605d1a1e3750ff7874406de79ea2c, ticket_id: 0x8645f4a5e6fc8f015720fc34581c11b2b3d33ac900960db36a19285c9fae0036 } } in command 1
```

Primer intento de 2.8b con `--gas-coin` sin `@` (error de análisis del PTB, sin transacción ni digest; el resultado del comando en la transcripción del DEV, con la ruta del archivo de salida sustituida):

```
Encountered error when parsing PTB:
  × Error when processing PTB
   ╭─[2:12]
 1 │ --merge-coins gas [@0x85fdd0d8d517a03a5bfaa215ebf03e8c4b3c7f252b6be6e94f1ad9117c33df4a]
 2 │ --gas-coin 0x71bb88e873f047a3c4cfa135e29e0cb35b4a03c0e7df1746fd70ebffc0cd3267
   ·            ─────────────────────────────────┬────────────────────────────────
   ·                                             ╰── Expected an address
 3 │ --dry-run 
   ╰────
  help: Addresses or object IDs require the character '@' in front

Could not build PTB due to previous error
```

(Los dos IDs son monedas de gas de la cuenta `C` de la génesis desechable; son objetos, no cuentas.)

**F-4 🟡 — tabla §8 de la TASK-2 (el DEV no la rellenó; la completa el orquestador a partir del cuerpo del reporte, ya contrastado por el MID).** Filas 1 y 2 están en la parte 1. Las filas 12 a 26 son de la TASK-3 y siguen sin medir.

| # | Génesis | Resultado | Evidencia (en el cuerpo de la parte 2) |
|---|---|---|---|
| 3 | G-1 | **PASA** | guardas en verde; PV **147** por gRPC al abrir (checkpoint 201) y antes de cerrar (checkpoint 3934); 9000 ajeno intacto, 19000 del dueño del PID |
| 4 | G-1 | **PASA** (S-4 no se levanta) | 2.2: la sonda del cliente 1.83.0 contra el nodo 1.86.1 anda (exit 0); la primera pasada dio `exit=3` por un `jq` mal escrito del propio DEV, declarada y repetida |
| 5 | G-1 | **PASA** | v1 publicado; digest `D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14`; cómputo 1 041 000 000, storage 46 246 000, `B_pub` 1 088 246 000: **igual que la PV 146** |
| 6 | G-1 | **PASA** | `Gas estimado: 1146667363 MIST`: `E` **igual** |
| 7 | G-1 | **PASA** (S-5 no se levanta) | (a) rechazada antes de ejecutar, mínimo 1 061 000 000, sin digest, saldo igual; (b) `InsufficientGas`, digest `AK9fHbGE…`, cobro **1 061 000 262**; ninguna tuvo éxito |
| 8 | G-1 | **PASA** | versión 2, mismo `UpgradeCap`, 24 `typeOrigins` (CLI = gRPC = json), `House` intacta, sin delta en el repo; `R` 1 145 679 462, `B` 1 147 667 363, `B − E` 1 000 000, `P` 1 060 000 000, `computationCost − (1 000 000 + P)` = 0 |
| 9 | G-1 | **PASA** | `record --upgrade` reproduce la variante A (`cmp` idénticos, con `1.86.1-a303423c9359`); `check` = `2 despliegue(s) válidos y coherentes con Published.toml` |
| 10 | G-1 | **PASA** | `PackageIDDoesNotMatch` en el comando 1, digest `5mUmAzLu…`, cobro 1 061 000 262; `merge-coin` 2 976 000 y PTB `--merge-coins gas` 1 988 000 (con `@` también en `--gas-coin`); formas de TASK-1a: iguales salvo las 2 rutas de largo de arreglo (no S-8b, igual que en 146) |
| 10b | G-1 | **PASA** (S-14 no se levanta) | upgrade desde el saldo de dirección: éxito, v3, `gasData.payment` = `[]`, `E` = `E_ctl`, `R` = `R`(2.6) − 99, baja del saldo = `R`; medido con `test-upgrade` (ver F-10) |
| 11 | G-1 | **PASA** | `node --test scripts/*.test.mjs`: **173/173** y `check`: `1 despliegue(s) válidos…` (los dos corridos también por el orquestador); `npm test -w app`: 0 fallos (corrida del DEV, anexo 2.11; el orquestador no la repitió) |

**F-7 🟡 — "28 de 28" / "29 de 29".** La cuenta del texto del DEV (28 anexos antes de armar el 2.11 y 29 en la verificación final) es correcta; lo pegado en el anexo corresponde a la primera. El orquestador y el MID corrieron el control sobre los **29** anexos `anexo-147-2.*.txt` y los **28** `raw-147-2*.txt`: **0 aciertos** con el conjunto de 15 en todos (conteos; el conjunto no se imprime).

**Resto de hallazgos (sin cambio en este reporte; quedan como instrucciones para 4.1 (c), 4.4 y el próximo handoff).**

- **F-2** (4.1 (c)): al reescribir `contracts/README.md:1500` decir "**medido con 1 100 000 000**" para el tramo del presupuesto bajo y "**rechazado por el CLI antes de firmar**" para 1 060 000 000; no extender el cobro de 1 061 000 262 a todo el tramo entre el mínimo y el neto, y no escribir "al neto o más: éxito" como una medición del tramo (se infiere del éxito a `B` > `R`).
- **F-3**: la observación del DEV sobre las 5 monedas está mal enmarcada: solo la 1.83.0 mostró selección de varias monedas, y tras ese publish `ADMIN` ya tenía una sola, así que 2.5b, 2.6 y el reintento usan una por fuerza. **La selección de varias monedas de la 1.86.1 no está medida y no se escribe en `contracts/README.md` como comportamiento de la 1.86.1** (relevante para M-13 y el consejo de `merge-coin`).
- **F-5**: queda escrito aquí (y en 146) que las **2 rutas `effects.created.*.owner` por el largo del arreglo no son S-8b**; el próximo handoff lo debe escribir en S-8b/2.8.
- **F-6**: S-4 distingue "falla del cliente" de "falla del propio comando": en el próximo handoff separarlos. En este reporte, la decisión del DEV (error propio, repetido sin el error) se acepta.
- **F-8 y F-9**: guardas de arranque y `kill` sin anexo; dos anexos (`anexo-147-2.9-c7`, `anexo-147-2.9-tabla`) editados a mano por el DEV (marcadores de ruta y un comentario): quedan **declarados** aquí; no cambian ningún dato.
- **F-10** (4.1 (c)): decir "**medido con `test-upgrade` en la localnet; la forma de la salida de `sui client upgrade` pagada desde el saldo de dirección en testnet no está medida**". El upgrade con monedas (2.6) sí se corrió de punta a punta por `publish.mjs upgrade`.
- **F-11**: donde el DEV dice "Contra lo que esperaba el MAYOR" (2.5b) léase "**Comparado con** lo que esperaba el MAYOR": la predicción se cumplió.
- **F-12 y F-13**: (a) el storage 2 622 000 de la transacción fallida no se compara con el del upgrade exitoso (otro tipo de transacción); (b) el comentario `deployment.test.mjs:1` dice "CLI 1.86.0" y se deja (handoff §2); (c) las versiones de objeto de las fixtures (+1) y el checkpoint (661 → 1326) difieren de `HEAD` por el orden obligatorio de 2.5b (la transacción fallida corre antes del upgrade real); sin efecto en los tests.

---

## Parte 2 — revisión del MID (transcrita sin editar)

## Revisión TASK-2 (HANDOFF_MULTIGAME_147, ensayo G-1 sobre la PV 147, parte 2 del reporte del DEV): PASA CON CAMBIOS

Veredicto: **PASA CON CAMBIOS**. Sin 🔴 BLOCKER. Un 🟠 MAJOR (evidencia de la medición 2.5b y de dos mensajes de error que está solo en la narrativa, no pegada en un anexo), seis 🟡 y varias 🔵. Ninguno toca las cifras, las fixtures ni los literales de los tests: esos están bien. Los cambios que pido son de redacción y evidencia del reporte (los hace el orquestador; el DEV no tiene que volver a correr nada y no hay que re-capturar ningún archivo).

Alcance revisado:

- Árbol: `<repo>` (worktree de #73), rama `feature/issue-73-multigame`, HEAD `4f5fc41` (= `61a5225` + el commit de docs de la parte 2), 7 archivos modificados sin commitear.
- Reporte: `documents/REPORTES_MULTIGAME_147.md` líneas 1994 (nota del orquestador) a 3624 (final). El reporte del DEV empieza en la 2014; los anexos, en la 2262.
- Contraste: `HANDOFF_MULTIGAME_147.md` (§0, M-1…M-13, Q-1…Q-10, §1, §2, §3, §4, TASK-2, §8, §9), `REPORTES_MULTIGAME_146.md` líneas 100-150, `git diff` de los 7 archivos, salidas crudas del scratchpad y la transcripción del DEV (solo lectura con `jq`, nada copiado a archivos versionados).

Nota de seguridad sobre MI propio trabajo: una de mis salidas de herramienta (un `grep -n '"owner"'` sobre `localnet-upgrade-duel-coinflip.json`) mostró una línea con la dirección de la cuenta de la génesis desechable de G-1 que ya está en la fixture de HEAD. No la repito ni la escribí en ningún archivo.

---

### (A) STOPs S-1…S-14 y pasos 2.1-2.10

**Ningún STOP debió levantarse y no se levantó.** Lo comprobé uno por uno.

| STOP | Condición | Qué muestra la evidencia | Veredicto |
|---|---|---|---|
| S-1 | PV de la localnet distinta de 147 | PV medida por gRPC dos veces: al abrir (checkpoint 201) y antes de cerrar (checkpoint 3934); la segunda sonda corrió justo antes del `kill` (órdenes 92 y 93 de la transcripción). Reporte 2020 y 2100. | No dispara |
| S-4 | el cliente 1.83.0 no anda contra el nodo 1.86.1 | La sonda 2.2 dio `exit=3` y un core dump: fue un error del propio DEV (un `jq` mal escrito más `Broken pipe`), repetido sin ese error y con `exit=0`. Está declarado (reporte 2100 y Desviaciones, 2204). La publicación v1 con la 1.83.0 salió bien. El texto del handoff dice "un fallo, cualquiera"; leer ese `exit=3` como fallo propio y no del cliente es razonable, y quedó a la vista. | No dispara; ver F-6 |
| S-5 | una sonda de presupuesto bajo tiene éxito, o el estado queda alterado | Ninguna sonda tuvo éxito: (a) rechazada antes de firmar, (b) `InsufficientGas`, reintento `PackageIDDoesNotMatch`. Versión del paquete 2, `House` intacta, 24 `typeOrigins`, `check` = 2 despliegues; `cmp` de `Move.lock`, `Published.toml` y `testnet.json` sin diferencias. | No dispara |
| S-7 / S-10 | `~/.sui` tocado, o el escritorio del owner afectado | `env.sh` aísla `SUI_CONFIG_DIR` y `HOME`; `smoke_guard` exige el entorno `localnet` con RPC exactamente `http://127.0.0.1:19000`; el cierre muestra `~/.sui` con una sola entrada, mismo mtime y mismo hash corto, el 9000 ajeno con las mismas dos líneas de escucha y ningún `sui` vivo (reporte 1999, 3555, 3571). | No dispara |
| S-8 / S-8b | cambio de forma del `--json` que obligue a editar scripts, o de claves | Solo difieren las 2 rutas `effects.created.*.owner` de `localnet-upgrade-dry-run.json` y `localnet-upgrade.json` (el largo del arreglo pasa de 2 a 1). Es la misma excepción que 146 ya declaró. Ver F-5. | No dispara (nota del orquestador, punto (b)) |
| S-9 | un literal de test que no sea un literal | `git diff -U0` de los dos tests, línea por línea: solo literales y un comentario (`deployment.test.mjs:356`, "CLI 1.86.1"); en `publish.test.mjs:1564` cambia el primer argumento de un `.replace`. Ningún matcher, aserción ni fórmula. El cambio de `deployment.test.mjs:568` (publishTxDigest) no estaba en el mapa del handoff §2 ("no cambia") y el orquestador lo declaró como H-A en la parte 1 (omisión del handoff), re-declarado en la parte 2. | No dispara |
| S-12 | rastro de fondos reales / testnet | Ningún comando de la transcripción toca testnet, faucet, `new-address` ni `regenesis`. El saldo de `ADMIN` es de una génesis desechable (150 000 000 000 000 000 MIST al arrancar). | No dispara |
| S-14 | 2.8c: el upgrade pagado desde el saldo de dirección no cumple la regla (7) | Se cumple entera: ver (B). | No dispara |

**Pasos 2.1 a 2.10: todos ejecutados, en el orden del handoff, sin omitir ni cambiar ninguno sin declararlo.**

- 2.5b corrió antes de 2.6 (orden obligatorio); 2.8c corrió después de 2.8b y antes de 2.9.
- Los pubfiles se armaron con `cp` más `Edit` solo de la línea `source` (como dice el reporte): cuatro `Pub.v1.*.toml` y `Pub.addr.toml`.
- La fuente de 2.8c salió de una copia de `git archive HEAD contracts`, nunca del `contracts/` del repo.
- `contracts/deployments/localnet.json` se movió en 2.7 al `<SMOKE_DIR>` (movimiento permitido) y no existe al entregar.
- Sin archivos nuevos en el repo.

Lo que el DEV declaró en "Desviaciones" (reporte 2204) coincide con lo que encontré en la transcripción. No encontré ninguna desviación no declarada. Los faltantes menores de captura (guardas de arranque, salida del `kill`) están declarados y no cambian ninguna conclusión; los anoto como F-8.

---

### (B) Cifras: coinciden con sus anexos (recalculadas a mano)

Todas las cuentas dan exacto.

| Cifra | Cuenta | Reporte | Anexo |
|---|---|---|---|
| `E` (dry run) | 1 061 000 000 + 87 301 200 − 1 633 837 | 1 146 667 363 | ok |
| `R` (upgrade real 2.6) | 1 061 000 000 + 87 301 200 − 2 621 738 | 1 145 679 462 | ok |
| `B` | `E` + 1 000 000 | 1 147 667 363 | ok |
| `B − E` | 1 147 667 363 − 1 146 667 363 | 1 000 000 | ok |
| `P` | 1 000 000 000 + 10 000 000 × (4 módulos + 2 dependencias) | 1 060 000 000 | ok |
| `computationCost − (1 000 000 + P)` | 1 061 000 000 − 1 061 000 000 | 0 | ok |
| Publicación (1.83.0) | cómputo 1 041 000 000, storage 46 246 000, rebate 0, presupuesto 1 088 246 000 | idéntico a PV 146 | ok |
| Sonda 2.5b (b) | 1 061 000 000 + 2 622 000 − 2 621 738 = 1 061 000 262 = `P` + 1 000 000 + 262 | −1 061 000 262 en el saldo | ok |
| Reintento | neto 1 061 000 262; presupuesto 1 062 988 163 = estimación 1 061 988 163 + 1 000 000 | idem | ok |
| 2.8c | storage 86 313 200 (−988 000), rebate 1 633 837, `R` = 1 061 000 000 + 86 313 200 − 1 633 837 = 1 145 679 363 = `R`(2.6) − 99; caída del saldo 5 000 000 000 − 3 854 320 637 = 1 145 679 363 | idem | ok |
| Cadena de saldos de `ADMIN` | 150e15 → −1 087 246 000 → −1 061 000 262 → −1 145 679 462 → −1 061 000 262 | los cuatro saldos del reporte | ok |
| 2.8b | `merge-coin`: 1 000 000 + 1 976 000 = 2 976 000; PTB `--merge-coins gas`: 1 000 000 + 988 000 = 1 988 000; saldos 29 999 999 997 024 000 y 59 999 999 998 012 000 | idem | ok |
| Q-5 (S1 y S2) | máx(`B`, `E`, `R`) = 1 147 667 363 × 1,2 = 1 377 200 835,6, redondeado a 1,40 SUI; S2 = 1,40 + 1,147667363 = 2,547… → 2,55 SUI | 1,40 / 2,55 | ok |

La tabla "PV 146 → PV 147" coincide con `REPORTES_MULTIGAME_146.md:110-111` y con el handoff §1 (publicación, `E`, `R`, `B`, `B − E`, `P`, rebate, precio 1000). El `referenceGasPrice` 1000 y la época 1327 vienen de la parte 1.

**Predicciones del handoff:**

| Predicción | Resultado |
|---|---|
| 2.5b (a): rechazada, sin digest, mínimo 1 061 000 000, saldo idéntico | **Cumplida.** Texto real: `Gas selection failed … Error checking transaction input objects: Gas budget: 1060000000 is lower than min: 1061000000`, confirmado en `probe-a.out` del scratchpad. Saldo antes y después idéntico. |
| 2.5b (b): enviada, `InsufficientGas`, se cobra el cargo y no el presupuesto entero | **Cumplida.** Digest `AK9fHbGE…`, cobra 1 061 000 262. La expectativa del MAYOR ("≈ 1 061 000 000 más el almacenamiento de los objetos mutados, y no 1 100 000 000") se cumple. |
| 2.8c (7): `E` = `E_ctl`, `B` = `E` + 1 000 000, `computationCost` 1 061 000 000, `R` = `R`(2.6) − 99, caída del saldo = `R` | **Todas cumplidas** (1 146 667 363 y 1 147 667 363; `gasData.payment` = `[]`). |

---

### (C) Recaptura de fixtures y literales (Q-10, M-3, M-4′)

**Coherencia entre las 5 fixtures y con el reporte: sí.**

- Chain id corto `75c818c8` en `localnet-upgrade-base.deployment.json`, `localnet.upgraded.deployment.json` y `Published.upgrade-base.localnet.toml`.
- v1 `0x1cd8e2d1…ea2c` (`originalPackageId`), v2 `0x8645f4a5…0036` (`packageId` del upgraded), `UpgradeCap` `0x4902b369…c054`.
- `publishTxDigest` `D5XjTAdH1v1BYuebEyhYc7QK457ep8tytCZy2Y2XeE14`; `publishTimestamp` 2026-12-28T21:48:33.902Z (= 1798494513902).
- Digest del upgrade `3PrSqbLZseKtHN4R7Aji48P8sbkqxfcVLy6cnZEnr68E` (igual en `localnet-upgrade-duel-coinflip.json` `.digest` y en `localnet-object-package.json` `.prevTx`); `timestampMs` 1798494669229 (21:51:09Z).
- `suiCliVersion` `1.86.1-a303423c9359` en el upgraded json (el base queda con la 1.83.0, como en HEAD); `frameworkRev` `2177079a…2ca34c`; `packageVersion` 2; `sourceCommit` fijo, sin cambios.
- 24 `typeOrigins` (13 + 11, con 11 de `definingId` = el paquete nuevo), idénticos a la `type_origin_table` de `localnet-object-package.json` (24 entradas, `linkage` de 2, claves `id, linkage_table, type_origin_table, version`).
- `localnet-upgrade-duel-coinflip.json`: éxito; gas 1 061 000 000 / 87 301 200 / 2 621 738 (`nonRefundable` 262); presupuesto 1 147 667 363; precio 1000; `objectChanges` = [mutated, mutated, published]; `UpgradeCap` mutado una sola vez.
- `Published.upgrade-base.localnet.toml`: `toolchain-version = "1.83.0"` (es la v1 publicada con la 1.83.0) y `chain-id` `75c818c8`.
- La forma del upgraded json es idéntica a la de HEAD (sin strings nuevos): solo cambiaron líneas de ID, digest, timestamp, chain id y `suiCliVersion`.

**Los literales de los tests son exactamente los valores de las fixtures** (verificado con `jq` y `grep -cF`): en `deployment.test.mjs` original = 1, upgraded = 1, cap = 1, digest = 1, chain id = 3, versión = 1, timestamp = 1, `publishTxDigest` = 1; en `publish.test.mjs` original = 1, upgraded = 1, cap = 1, digest = 1, chain id = 2, versión = 6.

**Búsqueda mecánica de valores viejos** (mi propia lista: IDs, digests, chain id, timestamps y `1.86.0-dea419e6261a` / `dea419e6261a` de las fixtures de HEAD, más los prefijos de 6 caracteres; 22 patrones; `git grep -nI -F -f`, excluyendo `documents/`): los únicos restos están donde el mapa de §2 los permite.

- Seis `contracts/fixtures/*.localnet.json` con `suiCliVersion` `1.86.0-dea419e6261a`: las de TASK-3 (`duel-clock`, `duel-reads`, `duel-tx`) y las marcadas N en el mapa (`game-reads`, `game-tx`, `house-admin`).
- `deployment.test.mjs:43`, `publish.test.mjs:69` y `contracts/scripts/fixtures/localnet.deployment.json:14` (TASK-1a, G-2/TASK-3).
- Restos de `1.86.0` y `1.84.0` en los tests (`deployment.test.mjs:1` comentario, `:257`, `:750`; `publish.test.mjs:1090`, `:1786`): son toolchains de `Published.toml` falsos y no están forzados; el handoff los deja. Ver F-12.

En `documents/` los valores viejos aparecen en `STATUS.md`, `SMOKE_MULTIGAME.md` y `COMPUERTA_PREUPGRADE_MULTIGAME.md`: son registros históricos de la corrida con la 1.86.0 y no son material de esta TASK (la TASK-4 actualiza `STATUS.md`).

**Matchers/aserciones/fórmulas:** no cambió ninguno (ver S-9 arriba). En el diff los únicos 64-hex añadidos son 7: paquete v1, v2, `UpgradeCap`, `House`, `HouseCap`, el `objectId` de la moneda de gas de la transacción de upgrade (un objeto, no una cuenta) y una dirección de cuenta de la génesis desechable (solo dentro de `localnet-upgrade-duel-coinflip.json`, como en HEAD; no la imprimo).

Diferencia con HEAD fuera de los IDs: las versiones de objeto suben en 1 (moneda de gas y `UpgradeCap`, de 2 a 3 y de 3 a 4) y el checkpoint pasa de 661 a 1326. Es consecuencia de que la transacción fallida de 2.5b (b) corre antes de 2.6, como manda el handoff. No afecta a ningún test.

---

### (D) Seguridad y reglas (C-3, C-6, C-7, C-13, C-14, M-10)

**Control de direcciones, solo conteos (`grep -cFf` contra `direcciones-g1.txt`; nada impreso):**

| Conjunto | Resultado |
|---|---|
| `direcciones-g1.txt` | 5 entradas; igual (con `cmp`) a `jq -r '.addresses[][1]'` de `g1-147/addresses.json` |
| `direcciones-todas-147-2.txt` | 15 entradas |
| `localnet-upgrade-duel-coinflip.json` | **10 líneas** con la dirección de `ADMIN` (6 `AddressOwner`, 1 `owner` de `gasData`, 3 `sender`), todas de la misma cuenta de la génesis desechable, como en HEAD |
| Las otras 6 fixtures y los 2 tests | 0 |
| `git diff` sin las fixtures | 0 |
| `REPORTES_MULTIGAME_147.md` completo y el tramo de la parte 2 | 0 con ambos conjuntos |
| Los 29 `anexo-147-2.*.txt` y los 28 `raw-147-2*.txt` | 0 |

Los otros greps de §R-6 sobre la parte 2: `suiprivkey|mnemonic|seed phrase|/home/|/Users/|claude-[0-9]+|-home-` da 2 resultados, y los dos son la cita del propio patrón. Hexadecimales abreviados `xxxx…xxxx`: 0. Nombres de persona, usuario del sistema, login o ruta real: 0. Los 11 valores de 64 hex de la parte 2 que no están en el repo son: 5 IDs de objeto-moneda de la cuenta `C`, el paquete v3, el `houseId` y el `houseCapId` viejos (de las fixtures de HEAD) y 3 sha256 de scripts. Ninguno es una dirección de cuenta. Los nombres `battleship-upgrade-*` de directorios temporales son nombres de los propios scripts del proyecto.

**Transcripción del DEV** (182 comandos Bash distintos; 119 de la parte 2):

- Cero: `rm`, `rmdir`, `docker`, heredoc, `sed -i`, `node -e`, `python -c`, `pkill`, faucet, `new-address`, regenesis, `skip-verify`, escrituras de git (`add`, `commit`, `stash`, `checkout`, `reset`…). `suiup` aparece solo como cadena de ruta de binario al calcular hashes (parte 1).
- Un solo `kill` por PID (el de `sui.pid`) más `kill -0`; un `echo $$ > sui.pid` (excepción permitida); un `tee house.v1.fields.json` (declarado); un `awk '{print length}'` sin redirección; un `printf "%s\n" "$ADMIN"` dentro de `<( )` para `cmp` (declarado); un `mv` de `contracts/deployments/localnet.json` (2.7); un `ln -s node_modules` (2.1); un solo `run_in_background` (el `sui start`).
- La parte 2 no usa `curl`, `gh` ni `npm` salvo `npm test -w app`.
- `env.sh` verifica el sha256 del binario dentro de `sui_ok` / `sui_v1_ok` en cada llamada; `suic` hace `printf 'n\n' |`; `smoke_guard` exige el entorno y el RPC.
- Escrituras de archivos: `Edit` ×8 en `deployment.test.mjs` y ×5 en `publish.test.mjs`; los pubfiles solo con `Edit` de `source`; `Write` de `env.sh`, de `probe/{pv,origins,parse-upgrade}.mjs` y de los archivos del reporte. Dos anexos se editaron con `Edit` (marcadores de ruta, un comentario entre paréntesis en `anexo-147-2.9-c7` y un comentario de cabecera en `anexo-147-2.9-tabla`): es edición del propio DEV sobre sus anexos y no cambia ningún dato. Ver F-9.
- Las lecturas con `cat` / `jq` de objetos y de la transacción están acotadas con filtros de campo; no encontré volcados sin filtro de nada que lleve cuentas.

**Resultado de (D): sin hallazgos de seguridad.** C-3, C-6, C-7, C-13, C-14 y M-10 se cumplen.

---

### (E) Coherencia interna y redacción

Lo que el MAYOR debería mirar con atención, de más a menos importante (detalle en la tabla de hallazgos):

1. **README `contracts/README.md:1500`** ("se pierde el presupuesto entero", `:1501` "un upgrade enviado que falla paga igual el cargo entero (≈ 1,06 SUI)", y `:1512` "no medido en #73"). Lo medido corrige la frase de `:1500` solo en la zona del presupuesto bajo: con un presupuesto por debajo del neto pero por encima del mínimo se cobra 1 061 000 262 y no el presupuesto entero. El reporte lo dice bien en su texto (2115 y 2195, tramos (i) a (iii)) y deja la edición para 4.1 (c). Dos cuidados para esa edición (F-2): el tramo (ii) se midió en un solo punto (1 100 000 000), y la frase "al neto o más: éxito" no es una medida del tramo.
2. **Pago de gas con 5 monedas en la publicación con la 1.83.0** (reporte 2031, observación 8): ver F-3. No debe llegar a `contracts/README.md` como comportamiento de la 1.86.1.
3. **Forma de la salida del upgrade pagado desde el saldo de dirección** (reporte 2218 y 2155-2157): se midió `test-upgrade` con `gasData.payment` = `[]` y `effects.accumulatorEvents`; el parser de `parseUpgradeOutput` solo lee `digest`, `timestampMs`, `effects.status` y `objectChanges` (con un `published` y un `UpgradeCap` mutado), y las dos sondas confirman que lee bien esa salida. `publish.mjs upgrade` no se corrió de punta a punta con saldo de dirección y el script no pasa `--gas` ni `--gas-budget`; la receta de testnet usa `sui client upgrade` (no `test-upgrade`) y su forma de salida no se midió. El DEV y el orquestador ya lo dicen; lo dejo anotado como límite (F-10).

---

### Hallazgos

| # | Regla | Archivo:Líneas | Problema | Corrección esperada |
|---|---|---|---|---|
| F-1 🟠 MAJOR | Evidencia en los anexos (§R, C-6) | `documents/REPORTES_MULTIGAME_147.md:2112-2113` (tabla de 2.5b), `:2115`, `:2031`; anexos 2.5b y 2.8b | El texto clave de la sonda 2.5b (a) (`Gas selection failed … Gas budget: 1060000000 is lower than min: 1061000000`, sin digest), el `InsufficientGas` de (b), el `PackageIDDoesNotMatch` del reintento y el `Expected an address … require the character '@'` del primer intento de PTB de 2.8b están solo en la narrativa. Los anexos muestran `wc -l` y saldos, no el texto. Yo los confirmé leyendo `g1-147/probe-a.out` (8 líneas), `probe-b.out` (5), `retry.out` (5) y `merge2.dry.err` (664 bytes) en el scratchpad, y coinciden con la narrativa; pero esa fuente no queda en el reporte versionado, y estas son las primeras mediciones de #73 que sostienen la edición de 4.1 (c). | El orquestador añade, como nota o dentro del anexo, las líneas de error de cada sonda (son texto sin cuentas; el `PackageIDDoesNotMatch` lleva dos IDs de objeto, que se pueden dejar) y las 4 líneas del `[Note]` / `INCLUDING DEPENDENCY` / `BUILDING` de la salida estándar de error. Sin re-correr nada. |
| F-2 🟡 MINOR | Honestidad de la medición | `:2195` (tres tramos), `:2115` | El tramo (ii) ("entre el mínimo y el neto: `InsufficientGas`, cobra 1 061 000 262") se midió en **un** punto (1 100 000 000, 39 000 000 sobre el mínimo). Lo que pasa justo por encima del mínimo (presupuesto menor que cómputo + storage de los objetos mutados) no se midió. El tramo (iii) "al neto o más: éxito" se infiere del éxito a `B` > `R`. Además "rechazo al firmar" en (i) es un rechazo de la simulación del CLI ("Gas selection failed"): la transacción nunca llega a firmarse ni enviarse. | En 4.1 (c) escribir "medido con 1 100 000 000" y "rechazado por el CLI antes de firmar"; no extender el cobro de 1 061 000 262 a todo el tramo (ii). |
| F-3 🟡 MINOR | Evidencia vs. conclusión | `:2031` (observación 8) | Se plantea como dato nuevo que "la publicación con la 1.83.0 usó 5 monedas y dejó una sola; el upgrade de 2.6, la sonda 2.5b … usaron una". Pero tras ese publish `ADMIN` ya tenía una sola moneda (la aritmética de saldos lo confirma), así que 2.5b (b), 2.6 y el reintento usan una moneda por fuerza, y `merge1`/`merge2` fijaron la moneda de gas a mano. No son observaciones independientes de la selección de monedas de la 1.86.1. El único dato sin explicar es por qué la 1.83.0 eligió 5 monedas. | Reformular: solo la 1.83.0 mostró selección de varias monedas; la selección de la 1.86.1 con varias monedas **no está medida**. No escribirlo en `contracts/README.md` (U2.5 / `:1512`) como comportamiento de la 1.86.1; es relevante para la precedencia de M-13 y para el consejo de `merge-coin`. |
| F-4 🟡 MINOR | Formato de §8 / DoD (§9) | `:2262` y siguientes (smoke de TASK-2) | La tabla §8 de G-1 no está rellenada en la parte 2 (la parte 1 sí). Hay narrativa por paso, pero las filas 3-11 y 10b no tienen PASA / FALLA / NO MEDIDO y no se declaró en Desviaciones. Derivado de la narrativa, todas serían PASA (3 publicación, 4 dry run, 5 upgrade real, 5b sondas, 6 formas, 7 literales, 8 gates, 9 saldo, 10 limpieza, 10b 2.8c, 11 hallazgos); la redacción no es mía para definirla, solo señalo el hueco. | El orquestador completa la tabla (o declara que el veredicto por fila vive en el cuerpo) antes de pasar el reporte al MAYOR. |
| F-5 🟡 MINOR | Handoff S-8b | `HANDOFF_MULTIGAME_147.md` §3 (S-8b) y 2.8 (2); `:2204`, `:2213`, nota del orquestador (b) en `:2004-2006` | Las 2 rutas `effects.created.*.owner` de `localnet-upgrade-dry-run.json` y `localnet-upgrade.json` (largo del arreglo 2 → 1) son, a la letra, una diferencia de conjunto de rutas. El DEV siguió el precedente de 146 y pidió confirmación; el orquestador la dio. La excepción es correcta pero sigue sin estar escrita en el handoff. | En el próximo handoff (o en el cierre de este) dejar escrito que esas 2 rutas por largo de arreglo no son S-8b. |
| F-6 🟡 MINOR | Redacción de S-4 | `:2100`, `:2204` | La sonda 2.2 dio `exit=3` y un core dump y el DEV lo declaró como error propio (`jq` mal escrito más `Broken pipe`), repetido luego con `exit=0`. El texto de S-4 dice "un fallo, cualquiera". El juicio es razonable y está a la vista, pero el DEV decidió solo sin consultar. | Sin cambios en este reporte. Para el handoff siguiente: separar "falla del cliente" de "falla del propio comando" en S-4. |
| F-7 🟡 MINOR | Coherencia numérica | `:2236` | El texto dice "cada uno de los anexos `anexo-147-2.*` = 0 (28 de 28 en … 29 de 29 en la verificación final de abajo)" pero la salida pegada de la verificación final muestra "28 de 28". Yo corrí el control sobre los 29 anexos y da 0 en los 29, así que el dato es correcto; falla la cuenta pegada o el texto. | Alinear el texto con la salida pegada (o re-pegar la verificación con 29 de 29). |
| F-8 🟡 MINOR | C-2 / C-13 (captura) | `:2204` (Desviaciones 1-2), `:3555`, `:3571` | Las guardas de arranque (`git status -sb`, `fetch`, `~/.sui`, Node) y la salida del `kill` / código 144 no están en ningún anexo; están declaradas, y los anexos 2.0 y 2.10 repiten lo repetible. Verifiqué el segundo `PV` (checkpoint 3934) justo antes del `kill` (órdenes 92 y 93). | Sin acción. Anotado. |
| F-9 🔵 SUGERENCIA | Trazabilidad de anexos | `anexo-147-2.9-c7`, `anexo-147-2.9-tabla` | El DEV editó dos anexos después de generarlos (marcadores de ruta, un comentario entre paréntesis en `…-c7`, un comentario de cabecera en `…-tabla`). No cambian datos, pero un anexo debería ser salida cruda. | Marcar esas dos ediciones en Desviaciones o mover los comentarios al cuerpo del reporte. |
| F-10 🔵 SUGERENCIA | Alcance de 2.8c | `:2155-2157`, `:2218` | 2.8c midió `test-upgrade`, no `upgrade`; `publish.mjs upgrade` no se corrió con saldo de dirección; `parseUpgradeOutput` solo se probó con la sonda. El orquestador lo aceptó. | Que 4.1 (c) diga "medido con `test-upgrade` en localnet; la forma de `sui client upgrade` en testnet no está medida". |
| F-11 🔵 SUGERENCIA | Redacción | `:2115` | "Contra lo que esperaba el MAYOR" suena a que la predicción falló, pero se cumplió. | "Comparado con lo que esperaba el MAYOR". |
| F-12 🔵 SUGERENCIA | Redacción / resto | `:2018`; `deployment.test.mjs:1` | (a) "Las únicas cifras de storage distintas de esas son las del upgrade pagado desde el saldo de dirección" no menciona el storage 2 622 000 de la transacción fallida (es otro tipo de transacción, no se comparaba). (b) El comentario de `deployment.test.mjs:1` sigue diciendo "CLI 1.86.0" mientras las fixtures de upgrade son de la 1.86.1; el handoff lo deja así. (c) `localnet-type-origins-upgraded.json` es un objeto (`jq length` da error) y se marcó N como en 146. | (a) agregar una frase; (b) y (c) para la TASK-3/TASK-4 si el orquestador quiere uniformar. |
| F-13 🔵 SUGERENCIA | Fixtures | Las 5 fixtures | Las versiones de objeto (+1) y el checkpoint (661 → 1326) difieren de HEAD por el orden obligatorio de 2.5b. Sin efecto en tests. | Una línea en el reporte para quien compare con 146. |

---

### Siguiente paso

1. El orquestador atiende F-1, F-4 y F-7 (son de evidencia / formato del reporte) y, si quiere, F-2, F-3, F-9 a F-12 como notas para 4.1 (c) y la TASK-4. Nada de esto vuelve a tocar las 5 fixtures ni los literales: el commit 1 (los 7 archivos de TASK-2) puede hacerse con el árbol tal cual está.
2. Hacer el commit 1 y seguir con la TASK-3 (G-2, fixtures `duel-clock` / `duel-reads` / `duel-tx` y `localnet.deployment.json`). Revisar antes del commit que el mensaje no lleve palabras de cierre más número (`Closes`, `Fixes`, `Resolves` seguidos de #N); usar `Refs #73`.
3. La parte 3 debe seguir con el mismo control de direcciones por conteo y no pegar nunca el conjunto.

### Mensaje de commit propuesto

```
contracts: recapture the G-1 upgrade fixtures and test literals on PV 147 (#73)

Re-measure G-1 on an isolated localnet at protocol version 147: v1 published
with the 1.83.0 client, upgrade with the 1.86.1 CLI. Recapture the five
group-R fixtures and update only the matching literals in
deployment.test.mjs and publish.test.mjs (ids, digests, chain id, timestamps,
CLI version); no matcher, assertion or formula changes.

Refs #73

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
```

### Snippet para STATUS.md

| Fila | Contenido |
|---|---|
| Re-medición de #73, G-1 @ `feature/issue-73-multigame`, 2026-12-28 | localnet aislada (19000), PV 147 medida por gRPC al abrir y al cerrar; v1 con `1.83.0-16d2dc1e05ed`, upgrade con `1.86.1-a303423c9359`; costos idénticos a la PV 146 (publicar 1 088 246 000; upgrade `E` 1 146 667 363, `R` 1 145 679 462, `B` 1 147 667 363); sondas 2.5b: 1 060 000 000 rechazada antes de ejecutar (mínimo 1 061 000 000, sin cobro), 1 100 000 000 enviada con `InsufficientGas` y cobra 1 061 000 262; upgrade pagado desde el saldo de dirección (`gasData.payment` vacío): éxito y `R` = `R`(2.6) − 99; fixtures del grupo R recapturadas; 173/173 tests de `scripts`, `check` = 1 despliegue; `npm test -w app` 97 archivos / 2138 tests. 🟢 |


---

## Parte 3 — TASK-3 (punto de control 3): nota del orquestador

**Verificaciones del orquestador (2026-12-28; solo lectura sobre el árbol y el scratchpad; el árbol no se tocó).**

1. *Auditoría mecánica de la transcripción del DEV* (`audit_dev.sh`; acumulada de las tres TASK, deduplicada: 335 comandos Bash distintos y 120 Write/Edit; con la parte 2 eran 182 y 61, es decir, la TASK-3 agrega 153 y 59). Heredoc 0, `sed -i` 0, `node -e`/`python3 -c` 0, `rm`/`rmdir`/`shred` 0, `pkill`/`killall` 0, `docker` 0, `suiup` 0, faucet/`new-address`/regenesis 0, `gh` con `-f`/`-F`/`-X` 0, Railway/Chrome/`sudo`/segundo plano (`&`) 0, `cat`/`head`/`tail` de `~/.sui` 0, `sui` sin `printf 'n\n' |` delante 0, `curl` 1 (el `GET` público a `raw.githubusercontent.com` de la TASK-2; ninguno en la TASK-3). **`sui client`/`keytool`: 43 (28 de la parte 2 más 15 de la TASK-3), todas por `suic`/`suic_v1`** (funciones de `env.sh`: `sui_ok` con el sha256 completo del binario en cada llamada, `smoke_guard` con el RPC exactamente `http://127.0.0.1:19000`); ninguna cruda ni contra testnet. Lo que el auditor marca y es excepción o desvío declarado: `echo $$ > "$SMOKE_DIR/sui.pid"` (excepción (i), una vez por génesis); `printf 'n\n' |` y `printf "n\n" |` de `suic` y de `sui move build` (excepción (iii)); `cat <anexo> >> <reporte>` y `cat <crudo> > tmp-anexo-…` hacia archivos nuevos del scratchpad (excepciones (ii) y (iv)); 2 `awk` marcados por error del auditor (`>=` es una comparación: `awk -F: '$1>=655 && $1<=770'` y `awk 'NR>=1'`, sin redirección); git solo de lectura (`status`, `diff`, `show`, `rev-parse`, `log`, `grep`, `archive`, `branch --show-current`, `ls-tree`, `ls-files`, `cat-file`, `stash list` y un `fetch`); **desvíos de C-13 declarados por el DEV, todos a pantalla y sin efecto:** 8 `echo` de inspección más (separadores `echo ---`, `echo "== $f"`, un bucle que imprime conteos, `echo g2-absent`, `echo cf-DA$k-…` dentro de `$(…)` para armar nombres que se imprimen), más los símbolos sin efecto `echo_=` y `echo_code=$?` (asignaciones de variables) y un `echo_dummy`/`printf` que quitó con `Edit` antes de correrlo. Los únicos `Edit` sobre archivos del repo siguen siendo los 13 de la TASK-2 (8 en `deployment.test.mjs`, 5 en `publish.test.mjs`): **la TASK-3 no editó nada del repo**. El `REPORTE_MULTIGAME_147_parte2.txt` conserva el sha256 que leí y guardé (`7afc1160edd46c33…`): el DEV no lo tocó después de la entrega.
2. *Cierre*: ningún proceso `sui`, 19000 libre, el 9000 ajeno con las mismas dos líneas de escucha, `~/.sui` con una sola entrada (`client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`), `~/.move` 229136, sin stash, HEAD `ebeefc1`, `git status` con 0 entradas, `git diff --exit-code` sobre `contracts/fixtures` y `contracts/scripts` en 0, `contracts/deployments/` solo con `testnet.json`; lo único ignorado en el árbol es `app/dist/` y `contracts/build/`.
3. *Verificación independiente de la decisión M-9* (con los archivos `duel-reads.1.json` y `duel-tx.1.json` que dejó el DEV en el `<SMOKE_DIR>` de G-2, contra `git show HEAD:contracts/fixtures/…`): `duel-reads`: 437 caminos de hoja (índices de arreglo normalizados) en las dos, **0 diferencias**; `duel-tx`: 1235 contra 1235, y **0 diferencias una vez normalizadas las claves que son IDs de objeto** (1209 contra 1209; las 100 líneas distintas en crudo son claves que llevan IDs de objeto o digests, como `executed/<tipo>/Transaction/objectTypes/<ID>`; con esos IDs y digests normalizados no queda ninguna); la suma de largos de arreglo es igual en las dos (60 y 64); el `gasUsed` de cada clave de `executed` es **igual** a `HEAD`. **M-9 confirmada: el grupo D no es sustantivo; 3b-min; no hay commit de fixtures; las tres fixtures del grupo D quedaron restauradas (`git status` en 0).**
4. *Aritmética recalculada por el orquestador*: sandbox `E` = 1 071 000 000 + 93 989 200 − 1 633 837 = 1 163 355 363; `R` = 1 071 000 000 + 93 989 200 − 2 621 738 = 1 162 367 462; `B` = `E` + 1 000 000 = 1 164 355 363; `P` = 1 000 000 000 + 10 000 000 × (5 + 2) = 1 070 000 000 = cómputo − 1 000 000; neto del `accept` = 1 000 000 + 6 399 200 − 4 924 308 = 2 474 892; AT-1..AT-3: 1 000 000 + 5 236 400 − 5 235 876 = 1 000 524 cada uno, 3 × 1 000 524 = 3 001 572 = 29 999 999 606 335 322 − 29 999 999 603 333 750; control de 3.3: baja de la moneda 14 462 892 = 10 000 000 (apuesta) + 1 000 000 (sobrante transferido) + 3 462 892 (neto); fee de D300: 20 000 000 × 300 / 10 000 = 600 000 con payout 19 400 000; suma de comisiones 3 000 000 + 22 600 000 + 1 000 000 + 1 000 000 = 27 600 000. Todo coincide con los anexos.
5. *Evidencia pegada* (lección F-1 de la parte 2, aplicada por el DEV): el texto del rechazo del atacante de `Random` (dry run y enviado), de los dos aborts del `duel` (`assert_acceptable` código 4 y `cancel` código 3), de `InsufficientGas` a neto − 1 (con digest), de `InvalidArgumentToPrivateEntryFunction` en el comando 1 de AT-1, AT-2 y AT-3, del dry run prematuro de C4 (`ENotStalled`, código 23) y del rechazo de `ListEvents` de 11 literales están **en los anexos** (3.5, 3.6, 3.8, 3.10, 3.11, 3.13), no solo en la narrativa. La tabla §8, filas 12 a 26, **sí viene rellenada** por el DEV.
6. *§R-6 y control de direcciones sobre el reporte armado*: grep 1: 33 valores distintos de 40 a 64 hex; grep 2: 25 de `0x` + 8 o más; todos son IDs de paquete u objeto de la génesis desechable de G-2 (más el `Clock` `0x6`), el ID del paquete de la génesis anterior que trae el `cliErrorText` de la fixture de `HEAD`, sha256 de los tres scripts, SHAs de commit y revisiones del framework; ninguno es una dirección de cuenta (ver el control de C-7). Grep 3: 2 líneas, las dos citan el patrón (la fila de la tabla de §R-6 y la línea `$` del anexo 3.12 que corre el `sed` con `/home/`). Grep 4: **0**. **C-7, solo conteos: 0 con cada uno de los siete conjuntos** (3, 7, 10, 5 de G-1, 15, 5 de G-2 y 20) sobre el reporte armado, y 0 en cada uno de los 13 anexos `anexo-147-3.*` con el conjunto de 20 (el 14 es el de los greps). Nombres de persona, usuario del sistema o login: 0 (el reporte usa `<usuario>`, `<HOME real>`, `<repo>` y `<scratchpad>`). Palabras de cierre: 0 y 0. No hay diff del repo: el diff sin fixtures es de 0 líneas.

**Decisiones del orquestador sobre lo que pide el DEV (no hay STOP levantado).**

- **(a)** M-9 confirmada (punto 3): 3b-min, sin commit de fixtures; **no hay commit 2**. El árbol y el HEAD (`ebeefc1`) siguen siendo C″ (`git log -1 -- . ':(exclude)documents' ':(exclude,glob)**/*.md'`).
- **(b)** Código de salida de `sui start` (143 contra 144): **se acepta**. Los dos son una terminación por `SIGTERM` del proceso que el DEV arrancó con `exec` y mató por PID; el número lo informa el arnés y varía (G-1 informó 144, G-2 143). La verificación que vale es la del handoff: `kill -0` falla, 19000 libre, 9000 ajeno intacto y ningún `sui` vivo, y las tres se cumplieron. El texto del handoff (C-14 y fila 26) no se edita en esta rama; el próximo handoff debe decir "terminado por señal (143 o 144)" y no exigir un número.
- **(c)** El conteo de las bolsas tras el fallo de `lib.sh` del DEV se acepta: los 19 `create` se ejecutaron y **no se envió ningún `accept`** (cada intento terminó con `Could not build PTB due to previous error`: el texto está en el anexo 3.6); los duelos son abiertos de A, con la misma moneda fija y la misma forma de PTB, y DINV2, DATK y D300 se crearon después de las bolsas. Bolsa A: 4 `accept` (2 y 2, incluido D_ACC1), idénticos en `gasUsed`; bolsa B: 16 partidas, 16 de 16 fallan a neto − 1 y 16 de 16 tienen éxito a neto, con 7 y 9 ganados. Cumplen los topes y mínimos de §3.4 del handoff.
- **(d)** `sourceCommit` del json de G-2 no es `null` (árbol limpio tras el commit 1): el texto del handoff ("`null` con el árbol sucio es lo esperado") era de la 146; no es un hallazgo. Para 4.1: el README no debe prometer `null`.
- **(e)** El rebate distinto del `accept` de GRES (3 480 452 contra 4 468 353; 987 901 de diferencia) es el efecto de la **primera vez** que se toca la moneda de gas de B (una moneda de génesis no trae rebate previo): no es una diferencia de cómputo ni de storage. Se acepta como explicado.
- **(f)** El V-7 final (PV de testnet y manifest del changelog) y las guardas de la TASK-4 no se midieron aquí (9 de la 4.9); la fila 26 queda como "PASA con una diferencia declarada" y se completa en la TASK-4.
- **(g)** Se guarda esta parte y se **autoriza la TASK-4**, **después de la revisión del MID** de esta parte (handoff, "Flujo posterior"). La parte 4 es la última; el MAYOR revisa la evidencia de seguridad de las partes 3 y 4 juntas con la compuerta.
- **(h)** El `<SMOKE_DIR>` de G-2 (`<scratchpad>/g2-147`) y los crudos con direcciones o rutas reales se borran (ruta literal) **solo con la autorización del dueño** y después de la revisión del MID, que lo puede necesitar. El de G-1 y los dos `bc147-*` ya se borraron con la autorización del dueño del 2026-12-28.

---

## Parte 3 — reporte del DEV (transcrito sin editar)

## Task completado: HANDOFF_MULTIGAME_147 — TASK-3 (punto de control 3, parte 3 de 4; con 3b-min). TASK-4: pendiente

**Diferencia de cómputo o `storageCost` respecto de la PV 146: NO; cifras "sin explicar": ninguna.** Segunda medición de `E`/`R`/`B` del upgrade en G-2 y tercera medición de `P` (sandbox v3, 5 módulos) sobre la PV 147: upgrade `E` 1 146 667 363 / `R` 1 145 679 462 / `B` 1 147 667 363 (`B − E` = 1 000 000); sandbox `E` 1 163 355 363 / `R` 1 162 367 462 / `B` 1 164 355 363 (`B − E` = 1 000 000; cómputo 1 071 000 000, storage 93 989 200, rebate 2 621 738); publicar v1 (1.83.0) cómputo 1 041 000 000 / storage 46 246 000 / presupuesto 1 088 246 000. Todo igual, cifra por cifra, a G-1 y a la PV 146. El gasto de cada tipo de transacción de `duel`/`coinflip`/`game`/`house` (cómputo, `storageCost` y rebate) es igual al de las fixtures de `HEAD` en los 12 tipos de `duel-tx`, en `claimTimeoutByThirdParty`, `refundStalledOnePendingAfterGrace` y `activate` de `duel-clock`, y (cómputo y `storageCost`) en los 5 tipos de `game-tx`/`house-admin` que se cruzaron.

> Fecha de la corrida: 2026-12-28. Alcance de esta sesión: solo la TASK-3 (pasos 3.1 a 3.5, rama **3b-min** de 3b, y 3.8; 3.6 y 3.7 **no aplican** porque M-9 no mandó 3b completa); no se abrió la TASK-4. Las salidas de cada comando están en los anexos que siguen a este texto (cada una lleva su línea `$ <comando>` y `exit=<código>`); rutas y usuario sustituidos por `<repo>`, `<HOME real>`, `<scratchpad>`, `<SMOKE_DIR>` (= `<scratchpad>/g2-147`), `<usuario>` y `<login GitHub>`; las cuentas por su rol (`ADMIN`, `A`, `B`, `C`) o por `<cuenta G-2>`. Los anexos se generaron con `mkannex.sh` (`sed` sin `-i` desde el crudo de `capture.sh` a un archivo nuevo; el original de cada anexo es su `raw-147-3.*`; ningún anexo se editó a mano).

### Lo que el orquestador tiene que leer primero

1. **G-2 completo, sin ningún STOP.** Génesis nueva en el 19000 con la CLI 1.86.1 (hash comprobado en cada llamada), **PV de la localnet medida por gRPC = 147** (al abrir, `checkpointHeight` 172; otra vez en la sonda de 3.3 (c), 6713), chain id corto `bfb80972`. v1 con la 1.83.0 (anda contra el nodo 1.86.1, solo el aviso de la PV 140), upgrade variante B con `publish.mjs` (sin `--out`), `check` = `2 despliegue(s) válidos y coherentes con Published.toml`.
2. **Decisión M-9: grupo D no sustantivo ⇒ 3b-min (la rama esperada).** `duel-reads` y `duel-tx` capturadas dos veces cada una: iguales salvo `_meta.capturedAt`; contra `HEAD`: mismas claves, mismas formas y longitudes de arreglos, mismo `@variant`, mismo orden de eventos, mismo `gasUsed` por tipo y mismos textos de error una vez normalizados los IDs de 64 hex; solo cambian valores (IDs de la génesis, `suiCliVersion` 1.86.0 → 1.86.1). Las tres fixtures se **restauraron con `cp`** de las copias `.antes` (`cmp` y `git diff --exit-code -- contracts/fixtures` en 0): **no hay ninguna fixture del grupo D para commitear.**
3. **Reglas del nodo (3.3):** el PTB atacante `[SplitCoins, coinflip::accept, house::fees_collected]` fue **rechazado con la forma predicha**: error de validación de entrada `Client specified an invalid argument … Commands following a command with Random can only be TransferObjects or MergeCoins`, **sin digest, sin efectos y sin cobro** (saldo de la moneda fija idéntico antes y después), tanto con `--dry-run` como enviado con `--gas-budget` explícito (no es S-6(a) ni S-6(a2)); el control `[SplitCoins, accept, TransferObjects]` fue **aceptado**. `ListEvents`: 10 literales responde, **11 → `INVALID_ARGUMENT` "filter contains 11 literals; at most 10 are allowed"**, el prefijo sin parámetros de tipo responde; PV de la época = 147.
4. **SEG-5:** bolsa A (4 `accept` con el presupuesto habitual de la CLI, 2 ganados por el creador y 2 por el aceptante): `gasUsed` idéntico en los 4 (1 000 000 / 6 399 200 / 4 924 308), neto **2 474 892**. Bolsa B (16 partidas, tope 20, mínimo 10): **16 de 16 intentos a neto − 1 (2 474 891) fallan con `InsufficientGas`** y **16 de 16 a neto (2 474 892) tienen éxito** (7 ganados por el creador, 9 por el aceptante, mismo `gasUsed` en todos). `create` y `accept`: bruto 4 397 200 (abierto) / 4 640 400 (invitación) y 7 399 200 / 7 642 400 (8 387 200 el `accept` de 3 comandos): **todos < `CREATE_GAS_RESERVE_MIST` y `ACCEPT_GAS_RESERVE_MIST` (10 000 000)**; no hay S-6(d).
5. **Sandbox v3 y clique caliente (3b.1-3b.4):** `testgame.move` extraído del README con `sha256sum` que empieza con `38fa6bfea70adf27` (sin ajustes), las tres ediciones dan un `diff -u` **idéntico (`cmp`) al del README `:729-762`**, el build da **exactamente 3 avisos** (dos `WC09014` en `testgame.move:31:10` y `:37:66`, uno `WC09011` en `duel.move:70:7`), upgrade a la versión 3 con política 0 y 25 `typeOrigins`; **AT-1, AT-2 y AT-3 dieron `CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1`, 0 eventos, gas cobrado (1 000 000 / 5 236 400 / 5 235 876 los tres), D1 sigue `Active` con `stake` 20 000 000; CT-1 tuvo éxito** (`DuelCancelled` de D2, `DuelResolved` de D1; `fees_collected` + 1 000 000). Regla 2 de "Dependencias del protocolo": **se cumple** (no hay S-6(e)).
6. **C2 y C4 medidos antes de D1/D2** (H-5): C2 `claim_timeout` de un tercero → `TimedOut`, ganó A, pot 20 000 000 / fee 1 000 000 / payout 19 000 000, A **+19 000 000**, C solo su gas (−2 163 324), `gasUsed` 1 000 000 / 6 399 200 / 5 235 876 = `claimTimeoutByThirdParty` de `HEAD`; C4 `refund_stalled` tras plazo + gracia → `Expired`, `refund_each` 10 000 000 (A y B **+10 000 000**), sin comisión, `gasUsed` 1 000 000 / 5 616 400 / 3 708 429 = `refundStalledOnePendingAfterGrace` de `HEAD`; el dry run prematuro de C4 abortó con `duel`/23 (`ENotStalled`). No hay S-13(b).
7. **Una cosa que no coincide con el texto del handoff (cierre):** el `sui start` de G-2 terminó con código **143**, no 144 (G-1 reportó 144; ambos son "terminado por SIGTERM"): ver "Cierre" y "Decisiones". No es un STOP de §3.
8. **Mis errores de proceso, declarados en "Desviaciones":** un fallo de mi `lib.sh` (extracción del digest) dejó 19 duelos abiertos creados y sin aceptar en el primer intento de la bolsa A; los reutilicé (3 para la bolsa A y 16 para la bolsa B), sin transacciones perdidas; y varios `echo` de inspección y símbolos `echo_*` sin efecto que el auditor va a marcar.

### Branch (con SHA corto del HEAD) y árbol de partida

- Rama `feature/issue-73-multigame` (worktree `<repo>`), **HEAD `ebeefc1`** (`ebeefc126abc1ca4c82e01c2c459e79e92cf904e`, commit 1 de la TASK-2), `git status` **limpio (0 entradas)** al empezar y **al terminar** (anexos 3.1 y 3.12). `git diff --stat 61a5225 ebeefc1` = los 7 archivos de la TASK-2 más `documents/REPORTES_MULTIGAME_147.md` (anexo 3.1). Node v26.13.0 (`.nvmrc` 26). Los tres scripts (`capture.sh`, `forma.sh`, `audit_dev.sh`) verificados por `sha256sum` contra los del mensaje del orquestador: coinciden (S-10 no).

### Archivos modificados/creados

- **En el repo: ninguno.** `git status --porcelain --untracked-files=all` = 0 entradas; `git diff --exit-code -- contracts/fixtures contracts/sources contracts/tests contracts/Move.lock contracts/Published.toml contracts/deployments/testnet.json` = 0; `contracts/deployments/localnet.json` (ignorado por git) movido a `<SMOKE_DIR>/localnet.g2.json`; `! compgen -G 'contracts/Pub.*.toml'` OK. Las dos fixtures del grupo D que `capture-duel-reads.mjs` y `capture-duel-tx.mjs` reescribieron (`git status` mostró ` M` en ambas) se restauraron con `cp` de las copias `.antes` (y `cmp` con `git show HEAD:<ruta>`: sin diferencias); `duel-clock` no se tocó.
- **Fuera del repo (scratchpad):** `<SMOKE_DIR>` (`<scratchpad>/g2-147`), los `raw-147-3.*` y `anexo-147-3.*`, las sondas `<SMOKE_DIR>/probe/{literals,waitfor,origins,pv,parse-upgrade}.mjs`, las copias `*.antes`, `mkannex.sh`, `mk-annexes-147-3.sh` y las listas `direcciones-g2.txt` y `direcciones-todas-147-3.txt`.

### Qué se implementó (3 líneas máx)

Se re-midió sobre la PV 147 todo lo que #73 midió en la PV 146 con una génesis nueva (G-2): upgrade variante B y partidas viejas, reglas del nodo, SEG-5 (bolsas A y B, reservas), capturas de producción con decisión M-9 (no sustantivo), y 3b-min (sandbox v3, C2, C4 y clique caliente). No se editó ningún archivo del repo.

### Tests y gates

- **No aplica en esta TASK** (los gates de `app` y de scripts son de las TASK-1/2/4; 3.6 y 3.7 solo corren con 3b completa, que M-9 no mandó): **NO MEDIDO**, por M-9.
- Lo que sí se corrió de contratos: `sui move build -e testnet` de la **copia del sandbox** en `<SMOKE_DIR>/v3/contracts` (anexo 3.9): exit 0, 3 avisos exactos. El build del repo y los 309 tests de la TASK-1/2 no se repitieron (el repo no cambió: `git diff --exit-code` sobre `contracts/sources` y `contracts/tests` en 0).
- Al cierre: `git status --porcelain --untracked-files=all` = 0; `du -sk <HOME real>/.move` = 229136 (igual que al empezar; anexos 3.1 y 3.12); `git stash list` no se usó.

### Verificación manual / smoke 🧪 (G-2, pasos 3.1 a 3.8 y 3b-min)

**3.1 G-2, v1 y partidas viejas (anexos 3.1, 3.2 y 3.3).** Génesis con `printf 'n\n' | "$SUI" genesis --working-dir "$SUI_CONFIG_DIR"` (receta P: exit 0, 7 archivos en `net/`, `genesis.log` vacío); `sui start` por `exec` con PID en `<SMOKE_DIR>/sui.pid`; **dueño del 19000 por PID**: `kill -0` OK, `ss -ltnp 'sport = :19000'` con `pid=<PID>` (1 acierto), `ps -o pid,comm` = `sui-v1.86.1`, `sui-start.log` vacío; el 9000 de un servicio de otro proyecto del host tiene 2 líneas de escucha, igual (`diff`) al empezar y al terminar. `addresses.json`: **5 entradas** (4 roles + 1 sobrante); cada rol con 5 monedas de 30 000 000 000 000 000 y `addressMistBalance` 0. v1 publicado con la **1.83.0** (`test-publish --build-env testnet --pubfile-path Pub.v1.toml`): digest `Azbbrfkb11MX16wa1DDe3yskm6dGQ3ciBCK4t3fRub5u`, paquete `0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b` (módulos `game`, `house`), `UpgradeCap` `0x1cb05960767f18f544a1a62143e9eb1e68c14761d92f02c97836416ecc77df03`, `House` `0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985`; cómputo 1 041 000 000 / storage 46 246 000 / rebate 0 / presupuesto 1 088 246 000 (= G-1 y PV 146); el cliente 1.83.0 mostró el aviso "CLI's protocol version is 140, but the active network's protocol version is 147" (declarado). `record` sin `--out` (con `test ! -e meta.json` antes) escribió `contracts/deployments/localnet.json`. `House` antes: `version "1"`, `fee_rate` 0.0, `fees_collected` "0". `update_fee_rate 500u16` por ADMIN: digest `EghByq2ryp7Pa17ZcAQr2whVmrbPsAJ4QygfT4KZhtox`, gasUsed 1 000 000 / 3 807 600 / 3 807 219 (= `house-admin` `updateFeeRate`). Partidas viejas (A crea, bet 10 000 000, fee_rate 500, monedas fijas): GO1, GO2, GO3 (abiertas), GINV (invitación a B), GCAN (cancelada por A) y GRES (aceptada por B: `GameResolved` pot 20 000 000, fee 1 000 000, payout 19 000 000); antes del upgrade GO1/GO2/GO3/GINV `Pending` (**4 ≥ 3**), GCAN `Cancelled`, GRES `Resolved`; `House` `fees_collected` 1 000 000.

**3.2 Upgrade variante B y partidas viejas después (anexo 3.4).** Pubfile copia (`Pub.v1.repo.toml`, solo `source` cambiado a `<repo>/contracts`; `diff` con `Pub.v1.toml` solo en esa línea). Dry run por `publish.mjs`: **`Dry run ok. Gas estimado: 1146667363 MIST.`** (`E`); real: paquete v2 `0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd`, digest `G5iG8YF82eoMwh4uVPP7VZAjyz4c3Qe4eLSbFQMFyQsw`, `packageVersion` 1 → 2, **24 `typeOrigins`** (13 con el ID original + 11 del upgrade) iguales a los de la cadena por `SuiGrpcClient` y a los de `object-output.json` de la CLI, `UpgradeCap` `version` 2 / `policy` 0 / `package` = el v2, `House` intacta (`version "1"`, `fee_rate` 500, `fees_collected` 1 000 000, `objver` 445), `cmp` de `Move.lock`, `Published.toml` y `testnet.json` con las copias `.antes` sin diferencias, `git diff --exit-code` sobre esos tres, `contracts/sources` y `contracts/tests` en 0, `git status` 0, `check` = `2 despliegue(s) válidos y coherentes con Published.toml`. **`sourceCommit` del json = `ebeefc126abc1ca4c82e01c2c459e79e92cf904e` (no `null`)**: el árbol estaba limpio tras el commit 1; el texto del handoff ("null con árbol sucio es lo esperado") era de la 146 (declarado). `suiCliVersion` del json `1.86.1-a303423c9359`. Después del upgrade: GO1 aceptada por B **desde el ID original** (digest `4HxdhgeJTvp4dRNrVtogih8NvKTeGnUXaT1WTAmNhYid`, `MoveCall` con el paquete v1), GO2 aceptada **desde el ID del upgrade** (`8zhdwRKJoZ6Q3rDkeBZSyLMiPnoeckemArKSJUA4qJqQ`, paquete v2), GO3 cancelada por A **desde el ID del upgrade** (`Hy3jF1iQbVzyhMLtkFm48eWdsqKqrtaHTznBMDR6NZFy`); estados `Resolved`/`Resolved`/`Cancelled` con `stake` 0 (refund 10 000 000 = stake; `pot == payout + fee`), **GINV sigue `Pending`**; `fees_collected` 1 000 000 → **3 000 000** (+ 2 × 1 000 000). `gasUsed` de las tres = los `legacy*` de `HEAD` (tabla de abajo).

**3.3 Reglas del nodo (anexo 3.5; `suic ptb --help` completo en el anexo 3.3).** DATK (abierto de A, creado **después** de las bolsas) y B con su moneda fija `GASB`: (a) **atacante** `[SplitCoins, coinflip::accept, house::fees_collected]` — con `--dry-run`: `Dry run failed … code: 'Client specified an invalid argument', message: "Error checking transaction input objects: Commands following a command with Random can only be TransferObjects or MergeCoins"`; **enviado** con `--gas-budget 50000000` (la CLI no hace dry run previo): el mismo mensaje, `RpcError(Status { code: InvalidArgument … })`, **sin digest**; saldo de `GASB` antes y después **29999999680618225 = 29999999680618225** (sin cobro); DATK sigue `Pending` con `stake` 10 000 000 (forma: validación de entrada, **no** `FailedTransaction`). **Control** `[SplitCoins [pago, sobrante], accept, TransferObjects [sobrante → B]]`: **aceptado** (digest `H4JfhJnkbFSgVYMKauUDbGHqEJXg4QzJkb5Gfi34i3U6`, 3 comandos; cómputo 1 000 000 / storage 7 387 200 / rebate 4 924 308; `DuelActivated` y `DuelResolved`, ganó A; DATK `Resolved`). (c) **`ListEvents`** (sonda `<SMOKE_DIR>/probe/literals.mjs`, modelada en `rawPage` de `capture-duel-reads.mjs`): 1 literal `DuelCreated<Coinflip>` → 26 eventos; **10 literales → responde (50 eventos, `limit` 50)**; **11 literales → `INVALID_ARGUMENT`, "filter contains 11 literals; at most 10 are allowed"**; prefijo `<PK2>::duel::DuelCreated` → responde; `protocolVersion` **147**. No hay S-6(a), S-6(a2) ni S-6(c).

**3.4 SEG-5 (anexos 3.6, 3.7 y 3.13; los digests y `gasUsed` de cada transacción de las bolsas están en 3.13).** Moneda de gas **fija por rol** a mano (`GASA`, `GASB`, `GASC`, `GASADMIN` = la moneda de índice 0 de cada cuenta; la de ADMIN, la única que le quedó tras publicar con la 1.83.0), PTB de 2 comandos, presupuesto de la CLI salvo donde se indica.
- Receta de recaptura: D_CANCEL (creada y cancelada por A), D_REJ (invitación de A a B rechazada por B), D_ACC1 (abierta aceptada por B: ganó B), la **`accept` fallida de C** (presupuesto 50 000 000, `duel`/4: `MoveAbort … assert_acceptable … code 4`, gasUsed 1 000 000 / 5 411 200 / 4 422 758 / 442; la moneda de C no se había tocado antes), D_OPEN con el **`cancel` fallido de B** (presupuesto 50 000 000, `duel`/3: `MoveAbort … cancel … code 3`; gasUsed 1 000 000 / 3 397 200 / 3 396 860 / 340), D_INV (invitación `Pending`). `prevTx` de D_ACC1 y de D_OPEN = esos digests fallidos (anexo 3.6).
- **Bolsa A (cuenta incluyendo D_ACC1; tope 20):** 4 transacciones — D_ACC1 (ganó el aceptante), DA2 (creador), DA3 (aceptante), DA4 (creador) — **2 y 2**; `gasUsed` **idéntico en las 4: 1 000 000 / 6 399 200 / 4 924308** (rebate 4 924 308; `nonRefundableStorageFee` 492), neto **2 474 892**. Presupuesto de la CLI (dry run previo): 4 462 794 (anexo 3.13).
- **Bolsa B (16 partidas, DA5 a DA20; mínimo 10, tope 20):** por cada una, `accept` de B con presupuesto **2 474 891** → `FailedTransaction` `InsufficientGas` (16 de 16; `gasUsed` 1 000 000 / 4 924 800 / 4 924 308 / 492; la partida quedó `Pending`) y con **2 474 892** → éxito (16 de 16, `gasUsed` 1 000 000 / 6 399 200 / 4 924 308 / 492 idéntico al de la bolsa A). Ganadores de los 16: creador DA5, DA7, DA11, DA12, DA14, DA16, DA18 (**7**) y aceptante DA6, DA8, DA9, DA10, DA13, DA15, DA17, DA19, DA20 (**9**). **Ningún éxito a neto − 1** (no hay S-6(b)); bolsa A no agotó el tope (no hay S-6(f)). El umbral es el costo neto 2 474 892 para los dos resultados.
- `create` abierto (D_CANCEL): 1 000 000 / 3 397 200 / 987 901; invitación (D_REJ): 1 000 000 / 3 640 400 / 987 901; `storageCost` de `create` = el de `HEAD` (3 397 200 y 3 640 400).
- **Reservas (bruto = cómputo + storage; neto = bruto − rebate):** `create` abierto bruto **4 397 200** / neto 3 409 299; `create` invitación bruto 4 640 400 / neto 3 652 499; `accept` bruto **7 399 200** / neto 2 474 892; `accept` de invitación 7 642 400 / 2 474 917; `accept` de 3 comandos (control de 3.3) 8 387 200 / 3 462 892. Contra `CREATE_GAS_RESERVE_MIST` y `ACCEPT_GAS_RESERVE_MIST` (**10 000 000** en `app/src/sui/createGame.ts:8` y `acceptGame.ts:13`): el **bruto** es menor en todos (la cota conservadora es la bruta); **no hay S-6(d)**.
- **`fee_rate` copiado al crear (D300):** ADMIN pone 300 (digest `3s7j4DoNDanTKrFrCGqPj5TR5KuxvGLbHg646avJHNgn`), A crea D300 (el objeto trae `fee_rate` 300.0), ADMIN vuelve a 500 (`7K8xF1Gg3JQUherhrD2Piv2Qsd4ba3eYMCxkeWZS656F`), B acepta: `DuelResolved` **fee 600 000, payout 19 400 000** (pot 20 000 000); `fees_collected` 25 000 000 → 25 600 000.
- **Invitación aceptada (DINV2):** `gasUsed` 1 000 000 / 6 642 400 / 5 167 483 / 517 (= `acceptInvite` de `HEAD`).
- **Conservación y sumas (anexos 3.7, tras 3.4; y recuento final tras el sandbox):** sobre las **28** `DuelResolved`/`DuelTimedOut`/`GameResolved` de la génesis (24 `DuelResolved` + 1 `DuelTimedOut` + 3 `GameResolved`): **`pot == payout + fee` en las 28 (0 fallan)**; suma de comisiones **27 600 000 = `fees_collected` de la `House`** (viejas 3 000 000 + coinflip 22 600 000 + C2 1 000 000 + D1 1 000 000); `fee_rate` 500, `version` "1". Antes del sandbox: 26 eventos, suma 25 600 000 = `fees_collected`.
- **Eventos de la génesis (conteo por tipo, anexo 3.7):** `DuelCreated` 31 (27 de coinflip + 4 del sandbox), `DuelActivated` 26, `DuelCancelled` 3, `DuelResolved` 24, `DuelTimedOut` 1, `DuelExpired` 1, `GameCreated` 6, `GameCancelled` 2, `GameResolved` 3, `FeeRateUpdated` 3.

**Gas por tipo contra `HEAD` (anexo 3.7; cómputo / storage / rebate; "=" = igual al de la fixture):**

| Tipo (`duel-tx` de `HEAD`) | Transacción de G-2 | Cómputo / storage / rebate | Contra `HEAD` |
|---|---|---|---|
| `createOpen` | D_CANCEL create | 1 000 000 / 3 397 200 / 987 901 | = |
| `createInvite` | D_REJ create | 1 000 000 / 3 640 400 / 987 901 | = |
| `cancel` | D_CANCEL cancel | 1 000 000 / 4 385 200 / 3 396 860 | = |
| `reject` | D_REJ reject | 1 000 000 / 4 628 400 / 3 640 036 | = |
| `cancelNotCreatorExecuted` | B falla en D_OPEN | 1 000 000 / 3 397 200 / 3 396 860 | = |
| `acceptCreatorWins` | DA2 accept | 1 000 000 / 6 399 200 / 4 924 308 | = |
| `acceptAcceptorWins` | D_ACC1 accept | 1 000 000 / 6 399 200 / 4 924 308 | = |
| `acceptInvite` | DINV2 accept | 1 000 000 / 6 642 400 / 5 167 483 | = |
| `acceptNotPendingExecuted` | C falla en D_ACC1 | 1 000 000 / 5 411 200 / 4 422 758 | = |
| `legacyAcceptViaOriginalPackage` (**legacy**, ID original) | GO1 accept | 1 000 000 / 5 943 200 / 4 468 353 | = |
| `legacyAcceptViaUpgradedPackage` (**legacy**, ID del upgrade) | GO2 accept | 1 000 000 / 5 943 200 / 4 468 353 | = |
| `legacyCancelViaUpgradedPackage` (**legacy**, ID del upgrade) | GO3 cancel | 1 000 000 / 3 929 200 / 2 940 906 | = |

**Control cruzado por tipo (fila 18; H-7: sin transacciones nuevas; solo cómputo y `storageCost`; el rebate es informativo):**

| `game-tx` / `house-admin` de `HEAD` | Transacción vieja de 3.1/3.2 | Cómputo / storage | Rebate nuevo / `HEAD` |
|---|---|---|---|
| `createOpen` | GO1 create | 1 000 000 / 2 941 200 (= `HEAD`) | 0 / 0 |
| `createInvite` | GINV create | 1 000 000 / 3 184 400 (=) | 987 901 / 987 901 |
| `cancel` | GCAN cancel | 1 000 000 / 3 929 200 (=) | 2 940 906 / 2 940 906 |
| `acceptAcceptorWins` | GRES accept (ganó B) | 1 000 000 / 5 943 200 (=) | **3 480 452 / 4 468 353** |
| `updateFeeRate` (`house-admin`) | `update_fee_rate` 500 | 1 000 000 / 3 807 600 (=) | 3 807 219 / 3 807 219 |

El único rebate distinto (GRES accept, 3 480 452 contra 4 468 353; diferencia 987 901) es el efecto de primera vez de la moneda de gas de B (su moneda de génesis aún no tocada; el rebate de 987 901 es el de un `create` de moneda tocada por primera vez): no es una diferencia de cómputo ni de `storageCost`, y el cruce es por cómputo y `storageCost`. **Sin cifras "sin explicar".**

**3.5 Capturas de producción y decisión M-9 (anexo 3.8).** `node app/scripts/capture-duel-reads.mjs --url "$RPC_URL"` y `capture-duel-tx.mjs --url "$RPC_URL"`, **cada una dos veces**, desde `<repo>`: `cmp` de las dos corridas sin `_meta.capturedAt` = **iguales** en las dos fixtures; `_meta.suiCliVersion` = **`1.86.1-a303423c9359`** (no hay S-9); `grep -n 'CLI 1.86' app/scripts/capture-duel-tx.mjs` = 2 líneas (`:373` y `:395`; el script no se editó). Eventos al capturar: 27 `DuelCreated`, 23 `DuelActivated`, 2 `DuelCancelled`, 23 `DuelResolved`; `simulationErrors` 11 casos; `executed` 12 transacciones. **Texto del abort:** `failedDigest` = `B4TovsJGBg89RXtL1TUqEcHCphenoiQPgfzKE21WWpG1` (el `cancel` fallido de B sobre D_OPEN, `duel`/3; también `prevTx` de D_OPEN); `jq -r '.effects.status.error'` de `suic --json tx-block` y `jq -r .cliErrorText` de la fixture nueva son **idénticos (`cmp`)**:
`MoveAbort(MoveLocation { module: ModuleId { address: dbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd, name: Identifier("duel") }, function: 1, instruction: 16, function_name: Some("cancel") }, 3) in command 0`
y el de `HEAD` difiere **solo en el ID del paquete** de su génesis (`6489853a…`, texto completo en el anexo 3.8). **Comparación mecánica del grupo D contra `HEAD`** (`<SMOKE_DIR>/m9.jq`; anexo 3.8; M-4 ampliada no hizo falta: ninguna diferencia vino de la moneda aleatoria): claves de `_meta` iguales (`capturedAt`, `method`, `network`, `note`, `sdkVersion`, `suiCliVersion`); claves de primer nivel iguales; **tipos/caminos con índices normalizados: 437 en `duel-reads` y 1 254 en `duel-tx`, 0 solo en `HEAD`, 0 solo en la nueva**; **longitudes de arreglo: 0 diferencias**; `@variant` iguales (por objeto); **orden de eventos igual** por transacción y por evento con nombre; **`gasUsed` por tipo igual en los 12 `executed`**; textos de error iguales con los IDs normalizados (0 distintos).

**Grupo D sustantivo: no, porque las dos fixtures nuevas (dos corridas iguales entre sí) tienen las mismas claves, formas, longitudes, `@variant`, orden de eventos, `gasUsed` por tipo y textos de error (con IDs normalizados) que las de `HEAD`; solo difieren valores propios de la génesis y `suiCliVersion` 1.86.0 → 1.86.1 ⇒ 3b-min; las tres fixtures se restauraron con `cp` (`cmp` y `git diff --exit-code -- contracts/fixtures` en 0).**

**3b-min (anexos 3.9, 3.10 y 3.11).**
- **3b.1** (`<SMOKE_DIR>/v3` nuevo, con `test ! -e`; `git archive HEAD contracts | tar -x`): vallas del README `:662` (```` ```move ````), `:723` (cierre), `:728` (```` ```diff ````) y `:763` (cierre); `sed -n '663,722p'` → `testgame.move` (60 líneas), **`sha256sum` empieza con `38fa6bfea70adf27`** (no hay S-13(a)). Tres `Edit` a la **copia** de `duel.move` guiados por `:729-762`; `diff -u --label a/contracts/sources/duel.move --label b/contracts/sources/duel.move` de la copia contra el de `HEAD` → `duel.diff` (34 líneas) y `sed -n '729,762p'` del README → `readme.diff` (34 líneas): **`cmp` sin diferencias**. `sui move build -e testnet` desde `<SMOKE_DIR>/v3/contracts`: **exit 0 y exactamente 3 avisos**: `WC09014` `testgame.move:31:10`, `WC09014` `testgame.move:37:66`, `WC09011` `duel.move:70:7` (la constante `CLAIM_GRACE_MS` sin uso); sin ajustes a la fuente. Tabla de contrato: `create`, `accept`, `play` y `settle` son `entry` sin `public`; `collect_part` y `pay_part` son `public`; `Testgame has drop`.
- **3b.2** (Receta U): `cp localnet.json <SMOKE_DIR>/localnet.antes.json`; `Pub.v3.toml` = copia del pubfile avanzado por 3.2 (`published-at` = v2, `version = 2`, `toolchain-version = "1.86.1"`; `grep -c` = 1 cada uno) con `Edit` solo de la línea `source` → `<SMOKE_DIR>/v3/contracts`; ADMIN firma (`act_as`); `suic --json test-upgrade --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.v3.toml" --dry-run` → `success`, cómputo 1 071 000 000 / storage 93 989 200 / rebate 1 633 837; real (sin `--dry-run`, nunca `--skip-verify-compatibility`) → digest `BHN429M5sE9skZcBA5Gg3bu2Rns7iNMShzBiUjd5dpxy`, paquete **`PK3` = `0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f`**, versión **3**, módulos `coinflip`, `duel`, `game`, `house`, `testgame`; `UpgradeCap` `version` 3, `policy` **0**, `package` = `PK3`; `Pub.v3.toml` reescrito (`published-at` = `PK3`, `version = 3`, `toolchain-version = "1.86.1"`, `original-id` = el v1); **25 `typeOrigins`** por gRPC (`origins.mjs`: 13 + 11 + 1; el único con `PK3` es `testgame::Testgame`; los 24 del json están todos); `House` intacta (`version "1"`, `fee_rate` 500, `fees_collected` 25 600 000, `objver` 2918); `cmp localnet.antes.json localnet.json` **sin diferencias**; `Move.lock`/`Published.toml`/`testnet.json` con `cmp` sin diferencias; `git status` 0. **Tercera medición de `P`:** cómputo real 1 071 000 000; `R` 1 162 367 462; `B` 1 164 355 363; `E` (dry run) 1 163 355 363; `B − E` = 1 000 000; el paquete tiene **5 módulos** y el comando `Upgrade` lista **2 dependencias**: `P` = 1 000 000 000 + 10 000 000 × (5 + 2) = **1 070 000 000**; `computationCost − 1 000 000 − P` = **0**. Con "solo los módulos nuevos o modificados" (2) habría sido 1 040 000 000 y no coincide: **cuentan todos los módulos del paquete**, como en G-1 (4 módulos). Se declara; no es STOP.
- **C2 `timedOut` (control 8, plazo 15 s):** A crea (digest `2fChuEGwG1dHXwV8wae5pKYuP61zyffarC1pUEsv8YE3`), B acepta con `first_to_move` 2 (`7ahx3TXHibezzeJTCBzxN1DFfEtn9wHZ1GipRiDTRat5`; `deadline_ms` **1798499590699**, `turn_ms` 15 000); se esperó con el reloj de la **cadena** (`probe/waitfor.mjs`: último checkpoint 1798499590776 ≥ plazo, +77 ms); C reclama (`GQCnWx6KbxNzWBAPqFwuNH9FLedfjK1WFdxCAsXmYiq7`, `claim_timeout<PK3::testgame::Testgame>`), marca del checkpoint del reclamo **1798499595592 (plazo + 4 893 ms)**: **`TimedOut`, ganó A**; `DuelTimedOut` pot 20 000 000 / fee 1 000 000 / payout 19 000 000 (`claimed_by` C); balances: **A +19 000 000, C −2 163 324 (solo gas)**; `fees_collected` 25 600 000 → **26 600 000**; `gasUsed` **1 000 000 / 6 399 200 / 5 235 876 / 524 = `claimTimeoutByThirdParty` de `duel-clock` de `HEAD`** (rebate igual también). Sin reclamos prematuros.
- **C4 `expiredOnePending` (control 8, gracia 15 s):** A crea (`F6NGEZogpT3UXG9KCjpvuJ7gA6CcQMcM8VUbh2VKHCXi`), B acepta con `first_to_move` 1 (`QjVwuTRpQBLGWKdMiS3yN67wU1pygyr2qTjMirmctmB`; `deadline_ms` **1798499628193**, desde cuando se vale `plazo + gracia` = **1798499643193**); **dry run prematuro** de `refund_stalled` por C con el reloj de la cadena en 1798499629457 (plazo + 1 264 ms, 13 736 ms antes de `plazo + gracia`): `MoveAbort(… function_name: Some("refund_stalled") }, 23) in command 0` (**`duel`/23, `ENotStalled`**); otra lectura de la marca de la cadena 1798499633323 (todavía antes); después `waitfor` hasta 1798499643238 (≥ 1798499643193, +45 ms) y el refund real por C (`54nexw6tZpy8v685U12Uy4QPz3qLSZCmjzUCq8qqTmiE`), marca del checkpoint **1798499647556 (+4 363 ms sobre `plazo + gracia`)**: **`Expired`**, `refund_each` 10 000 000; balances **A +10 000 000, B +10 000 000, C −2 907 971 (gas)**; `fees_collected` **sin cambio** (26 600 000; sin comisión); `gasUsed` **1 000 000 / 5 616 400 / 3 708 429 / 371 = `refundStalledOnePendingAfterGrace` de `HEAD`**.
- **3b.4, siempre después de C2 y C4** (entre ellos y D1/D2 no se creó ningún otro duelo; digests de creación en el anexo 3.11): D1 = control 7, `create` de A y `accept` de B (`first_to_move` 1) ⇒ `Active`, `stake` **20 000 000**, `deadline_ms` 1799104512182 (7 días); D2 = `create` de B (control 7), `Pending`. **AT-1** (`claim_timeout<…Testgame>(D1, House)` entre `collect_part` y `pay_part`, digest `FfVQD7dX96kSvdoiJ8YfuY6bEXXDdG87A5jKRD5N7jKF`), **AT-2** (`refund_stalled`, `8isGcHZuBsLFzqy8iBvgPS42pHmYbd2peUvwqW7XSmhS`) y **AT-3** (`cancel`, `98cEYjnVuFtZ5NsHJjrparo3LaUSJ6QmxUYxyo4HhBnu`), los tres firmados por B con `GASB` y `--gas-budget 50000000`, ejecutados de verdad: **`FailedTransaction` con `CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1`**, comandos `MoveCall`×3, **0 eventos**, `gasUsed` 1 000 000 / 5 236 400 / 5 235 876 / 524 **(los tres iguales)**, D1 **sigue `Active` con `stake` 20 000 000** después de cada uno (leído del objeto); saldo de `GASB` antes de AT-1 29999999606335322 y después de AT-3 29999999603333750 (**−3 001 572 = 3 × 1 000 524**). AT-3 también con `--dry-run` (informativo): `Dry run completed, execution status: failure due to CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1` (mismo `kind` e índice). **CT-1** (`cancel` sobre D2 entre `collect_part(D1)` y `pay_part(D1)`, `J82SVMUz4tWf6WyBrxNsPwAWogjojTTPk6zpXfTFkGgw`): **éxito**; `DuelCancelled` (D2, refund 10 000 000) y `DuelResolved` (D1: pot 20 000 000 / fee 1 000 000 / payout 19 000 000, ganó A); D1 `Resolved`, D2 `Cancelled`; `fees_collected` 26 600 000 → **27 600 000**. **Veredicto: la regla 2 se cumple.** (e1)/(e2): no.
- **3b.7 anti-leak (anexo 3.11 y de nuevo al cierre, anexo 3.12):** `git diff -U0 -- contracts/sources contracts/tests | grep '^+' | grep -c 'SANDBOX\|testgame'` = **0**; `git ls-files --others --exclude-standard -- contracts/sources contracts/tests | wc -l` = **0**; `git diff --exit-code -- contracts/sources contracts/tests` = **0**; en `app/src`: `git diff -U0 -- app/src | grep '^+' | grep -c 'SANDBOX\|testgame'` = **0**.
- **Lo que NO se re-midió, dicho en palabras (M-9, 3b-min):** **C1, C3, C5, C6, C7, C8 y `capture-duel-clock.mjs` no se re-midieron en esta corrida**; C2 y C4 **sí**. Justificación (i)-(iv) del handoff: (i) la PV 147 solo cambia cargos de gas (§0), no el `Clock` ni los códigos de aborto; (ii) el bytecode de los 4 módulos es idéntico (1.2b de la TASK-1) y los 309 tests pasan sobre la VM 147 (TASK-1/2); (iii) el diff 1.86.0..1.86.1 de `sui-core` toca `checkpoint_seq` del `ExecutionEnv`, no el `Clock`; (iv) C1-C8 dieron lo mismo en las PV 142 y 146 (`REPORTES_MULTIGAME_146.md:239-253`). Lo medido hoy lo respalda: el `gasUsed` de `activate`, `claim_timeout` y `refund_stalled` del sandbox es el de `duel-clock` de `HEAD` y los dos resultados por reloj de C2/C4 son los de la 146; la predicción de M-9 (gas igual al de la PV 146 en las transacciones de `duel`) se cumplió. 3.6 (forma de las fixtures del grupo D) y 3.7 (tests de `app` con el trío) **no corren** (solo 3b completa).

**3.8 Cierre de G-2 (anexo 3.12).** Ver "Cierre (C-14)".

### Tabla de §8, filas 12 a 26 (veredicto con evidencia por fila)

| Fila | Veredicto | Evidencia |
|---|---|---|
| 12 (G-2: guardas, v1, PV 147, partidas viejas ≥ 3 `Pending`) | **PASA** | anexos 3.1 y 3.2: PV 147, chain `bfb80972`; guardas verdes; 4 `Pending` + `Cancelled` + `Resolved` |
| 13 (`publish.mjs upgrade` variante B + `check`; 2.ª medición `E`/`R`/`B`) | **PASA** | anexo 3.4: `2 despliegue(s) válidos…`; `E` 1 146 667 363, `R` 1 145 679 462, `B` 1 147 667 363: igual a G-1/PV 146 |
| 14 (viejas aceptadas desde el ID original y el del upgrade; cancelada del upgrade) | **PASA** | anexo 3.4: GO1 (v1), GO2 (v2), GO3 cancelada (v2); `pot == payout + fee`; refund = stake; `fees_collected` → 3 000 000 |
| 15 (coinflip nuevo: crear, cancelar, rechazar, aceptar con ambos ganadores, invitación aceptada) | **PASA** | anexos 3.6 y 3.7: 28 eventos con comisión, `pot == payout + fee` en los 28; `fees_collected` 27 600 000 = suma de viejas y nuevas |
| 16 (gasto por resultado ≥ 2 y ≥ 2; bolsa A; moneda fija) | **PASA** | anexo 3.6/3.13: 4 `accept` (2 y 2), `gasUsed` idéntico 1 000 000 / 6 399 200 / 4 924 308 |
| 17 (barrido del presupuesto mínimo; bolsa B ≥ 10) | **PASA** | anexo 3.6/3.13: 16 partidas; 16/16 a 2 474 891 → `InsufficientGas`; 16/16 a 2 474 892 → éxito; 7 y 9 ganados; umbral idéntico |
| 18 (atacante `[accept, fees_collected]`, control, forma del rechazo y saldo de la moneda fija) | **PASA** | anexo 3.5: rechazo de validación (`InvalidArgument`, sin digest), saldo igual antes/después; control aceptado (3 comandos) |
| 19 (`ListEvents` 10 / 11 / prefijo y PV de la época) | **PASA** | anexo 3.5: 10 responde; 11 `INVALID_ARGUMENT`; prefijo responde; PV 147 |
| 20 (`create` y `accept`: bruto y neto contra las reservas) | **PASA** | anexo 3.7: bruto 4 397 200 / 4 640 400 y 7 399 200 / 7 642 400 / 8 387 200, todos < 10 000 000; netos rotulados |
| 21 (sandbox v3: README, hash `38fa6bfea70adf27…`, 3 ediciones, 3 avisos, upgrade, `P` con 5 módulos) | **PASA** | anexo 3.9: hash con ese prefijo; `cmp` del diff; 3 avisos; versión 3, política 0, 25 `typeOrigins`, repo sin cambios; `P` 1 070 000 000 |
| 22 (clique caliente: AT-1, AT-2, AT-3, CT-1) | **PASA** | anexo 3.11: `InvalidArgumentToPrivateEntryFunction` en el comando 1, 0 eventos, D1 `Active` ×3; CT-1 éxito |
| 23 (capturas ×2, formas, gas por tipo, control cruzado, M-9) | **PASA** | anexos 3.7 y 3.8: dos corridas iguales; 12 tipos iguales; cruce `game-tx`/`house-admin` igual en cómputo y storage; línea M-9 arriba |
| 24 (3b-min: C2, C4 antes de D1/D2 y justificación de lo no re-medido) | **PASA** | anexo 3.10: C2 `TimedOut`, C4 `Expired`, `gasUsed` = `HEAD`; justificación (i)-(iv) arriba; C1, C3, C5-C8 y `duel-clock`: **NO MEDIDOS** por M-9 (dicho en palabras) |
| 25 (anti-fuga del sandbox) | **PASA** | anexos 3.11 y 3.12: 0, 0, exit 0 (y `app/src` 0) |
| 26 (V-7 final y cierre: `sui start` 144, 19000 libre, 9000 igual, `~/.sui` idéntico, `localnet.json` movido, nada en segundo plano, ningún `rm`) | **PASA con una diferencia declarada** | anexo 3.12: `kill -0` falla; 19000 libre; 9000 igual; `~/.sui` idéntico; `localnet.json` movido; **`sui start` salió con 143, no 144**; el **V-7 final (PV de testnet y manifest) es de la 4.9**: **NO MEDIDO** aquí |

### Costos y saldo (datos para 4.1 (c), 4.4 y Q-5; `S1`/`S2` son de la TASK-4)

| Operación | Cómputo | Storage | Rebate | `E` | `R` (neto) | `B` | `B − E` | `P` |
|---|---|---|---|---|---|---|---|---|
| Publicar v1 (1.83.0, G-2) | 1 041 000 000 | 46 246 000 | 0 | — | 1 087 246 000 | 1 088 246 000 | — | — |
| Upgrade v1→v2 (G-2; 2.ª medición) | 1 061 000 000 | 87 301 200 | 2 621 738 | 1 146 667 363 | 1 145 679 462 | 1 147 667 363 | 1 000 000 | 1 060 000 000 (4 módulos + 2 deps) |
| Upgrade del sandbox v2→v3 (3.ª medición) | 1 071 000 000 | 93 989 200 | 2 621 738 | 1 163 355 363 | 1 162 367 462 | 1 164 355 363 | 1 000 000 | 1 070 000 000 (5 módulos + 2 deps) |

Contra la PV 146 y G-1 (anexo 3.4 y 3.9): **iguales cifra por cifra** (`computationCost − (1 000 000 + P)` = 0 en las tres). El dry run del upgrade de G-2 (cómputo 1 061 000 000 / storage 87 301 200 / rebate 1 633 837) y el del sandbox (1 071 000 000 / 93 989 200 / 1 633 837) dieron `E` 1 146 667 363 y 1 163 355 363 (el `E` del dry run es neto con el rebate del dry run). El upgrade de 3.2 en G-2 **no** midió el saldo de dirección ni el reintento ni las sondas de presupuesto (eso es de G-1, 2.5b/2.8/2.8c); ningún presupuesto de upgrade se probó en G-2 salvo el de cada upgrade real (B = E + 1 000 000).

### Control de direcciones de cuenta, solo conteos, y guardas

- `addresses.json` de G-2: **5** entradas (`jq '.addresses | length'` = 5; anexo 3.1); `direcciones-g2.txt`: tamaño **5**; `direcciones-todas-147-3.txt`: tamaño **20** (los 15 de `direcciones-todas-147-2.txt` más los 5 de G-2). Los conjuntos no se imprimen. Conteos de `grep -cFf` sobre este reporte, cada anexo y el diff: ver §R-6 abajo.
- En el repo no hay diff ni archivos nuevos: el diff sin fixtures tiene **0** líneas y las fixtures no cambian (restauradas), así que no se agregó ninguna dirección de la génesis de G-2 a nada commiteable; las únicas direcciones de G-2 que existen están en `<SMOKE_DIR>` (se borra) y en los `raw-147-3.*` y listas del scratchpad (no se anexan).
- Guarda de `~/.sui/sui_config/` (solo `stat`, `ls`, 12 hex de `sha256sum`; nunca `cat`): al empezar (anexo 3.1), **tras la génesis**, tras cada borrador y al cerrar (anexo 3.12): `client.yaml` 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`, único archivo: **idéntica en todas**. `du -sk <HOME real>/.move` = **229136** al empezar y al terminar (el `sui move build` del sandbox no cambió el caché).

### Desviaciones del handoff

- **Qué cambió:**
  1. **`lib.sh` (mío) falló al extraer el digest** de `txr` (el patrón buscaba `Digest: <d>` pegado, pero el resumen lo pone en una caja con espacios): los 19 `create` de DA2..DA20 del primer intento de la bolsa A se **ejecutaron bien** pero sin guardar su ID; los `accept` posteriores no se armaron (`Could not build PTB due to previous error`: **nada se envió**). Arreglé `txr` (dos ediciones de `lib.sh`: aceptar también `Error executing transaction '<d>'` y `Digest:[[:space:]]+`), recuperé los IDs desde los `tx-block` por digest y **reutilicé esos 19 duelos**: DA2, DA3 y DA4 para la bolsa A (con D_ACC1: 4 transacciones, 2 y 2) y DA5..DA20 para la bolsa B (16 partidas). Equivalencia: son duelos abiertos creados por A con la misma moneda fija y la misma forma; no se creó otro duelo en medio de D_OPEN/D_INV y las bolsas que cambie qué fixture elegiría el script (`D_OPEN` = el primero `Pending` abierto es DOPEN, anterior a todos); DINV2, DATK y D300 se crearon **después** de las bolsas. Las tres corridas están en el anexo 3.6 (la primera con sus errores de `jq` por archivos inexistentes).
  2. **Bolsas con presupuesto "habitual":** en la bolsa A la CLI hizo el dry run previo y fijó el presupuesto en 4 462 794 (cualquiera que sea, `gasUsed` es el cobrado); en la B el presupuesto fue explícito (neto − 1 y neto).
  3. **El primer intento de la comparación M-9** (`jq` con caminos posicionales) dio ruido de orden (el orden de `changedObjects` y de los frames depende de los IDs de la génesis): lo reemplacé por la formulación con **índices normalizados** y longitudes por camino (la del anexo 3.8). El crudo del primer intento (`raw-147-3.25.txt`) **no se anexa** (superado; está en el scratchpad).
  4. **`sui start` salió con 143**, no 144 (ver "Cierre").
  5. **`sourceCommit` no es `null`** en `localnet.json` (árbol limpio tras el commit 1); el handoff decía lo contrario (era de la 146).
  6. **v1 con la 1.83.0 usó 5 monedas de pago** (a ADMIN le quedó 1): comportamiento del cliente 1.83.0 en esta génesis; **no** se presenta como comportamiento de la 1.86.1; con la 1.86.1 la moneda de gas se fijó a mano en cada transacción.
  7. **Cuatro cosas de proceso:** (a) un `jq` mal escrito en el recuento del comando `Upgrade` (anexo 3.9, `Cannot index array with string "modules"`), rehecho en la llamada siguiente; (b) la primera comparación del 9000 al cerrar usó una normalización de espacios que no tenía la línea base y dio "differ"; rehecha con `diff` directo (sin diferencias; el crudo siguiente trae `exit=1` porque el último `grep -c` dio 0); (c) `raw-147-3.11` (lectura del costo y verificaciones del upgrade) y `raw-147-3.14` (los tres intentos de la bolsa A) agrupan más de una corrida (se anexan enteros); (d) `raw-147-3.30` (el build del sandbox) tenía secuencias ANSI del compilador y se anexó una copia sin ANSI (`raw-147-3.30.noansi.txt`, `sed` a un archivo nuevo).
- **Por qué (motivo técnico):** (1) un patrón mío demasiado literal; (2)-(7) comportamiento de la CLI/el nodo o corrección sin efecto sobre la cadena.
- **Verificación extra realizada:** `typeOrigins` por `SuiGrpcClient` en G-2 (24 y 25); `prevTx` de D_ACC1 y D_OPEN; digests de cada transacción de las bolsas (anexo 3.13); PV de la localnet en tres puntos; chequeo de que ningún `accept` de la corrida fallida llegó a la cadena (`Could not build PTB`); el rebate del `accept` de GRES explicado por la primera vez de la moneda.
- **Lo que el auditor mecánico va a marcar y por qué (no afirmo ningún recuento):** (a) **escribí `echo` de verdad en varias llamadas de inspección** (separadores `echo ---` y `echo "== $f"`, un bucle que imprimió `echo "$f: set20=… g2=… g3=… g4=… cnf=…"` para contar sobre los anexos, y `echo cf-DA$k-…` dentro de `$(…)` para generar nombres en el crudo 3.48): **no son excepciones** de C-13; (b) **símbolos sin efecto que tecleé de más**: `echo_=` (dentro de un `for` de inspección de los dos fallidos) y `echo_code=$?` (en el `update_fee_rate` de 3.1), y un `echo_dummy=` más un `printf '%s\n' "$QUEUE" | wc -w` que **escribí en `steps-3.4d.sh` y quité con `Edit` antes de correrlo** (no se ejecutaron nunca); (c) `echo GUARD-FAIL` dentro de `env.sh`/`smoke_guard` (solo en ramas de fallo; no se ejecutó) y los `printf 'n\n' |` de `suic` y de `sui move build` (excepción (iii)); (d) `echo $$ > "$SMOKE_DIR/sui.pid"` (excepción (i)) y `exec` en vez de `printf 'n\n' |` para `sui start` (la CLI no lee la entrada ahí); (e) los `cat <anexo> >> <reporte>` y los `cat` de armado de anexos en `mk-annexes-147-3.sh` (excepción (iv)) y los `sed` sin `-i` de `mkannex.sh` (excepción (ii)); (f) `jq -nc '{…}' >> ids.env` por `idset` (excepción (iv)).

### Riesgos / pendientes

- **TASK-4 pendiente** (4.1-4.9, incluido el texto de P-1, `STATUS.md`, V-7 final y la compuerta). En esta TASK **no se tocó ningún documento** (P-1 se aprueba en la TASK-4).
- **No se commitea nada de la TASK-3** (3b-min: ninguna fixture del grupo D; el repo está igual que en `ebeefc1`). El commit 2 condicional (trío `duel-*`) **no corresponde**.
- El **código de salida de `sui start` (143 contra el 144 del handoff y de G-1)** queda a decisión del orquestador (abajo); la verificación real (`kill -0` falla, 19000 libre) sí se cumplió.
- La forma del rechazo del atacante es de **validación de entrada** (sin `FailedTransaction`): coincide con la predicción del handoff y con la 146; los textos de `contracts/README.md:866-867` y de `ESTANDARES.md:32` ("`FailedTransaction` con gas cobrado") hablan del **clique caliente** (AT-1..3, que sí son `FailedTransaction` con gas cobrado) y no del atacante de `Random`; no se editaron.
- Las **monedas aleatorias** (`Random`) no aparecieron en el análisis M-4 ampliada: no hizo falta invocarla (ninguna diferencia de forma entre `HEAD` y G-2).

### STOPs levantados y decisiones que pide al orquestador

- STOPs levantados: **ninguno** (revisados sin disparo: S-1 (PV de G-2 = 147), S-6 (a)/(a2) (atacante rechazado con la forma predicha; control aceptado), (b) (ningún éxito a neto − 1; 16/16 fallan), (c) (10 / 11 / prefijo), (d) (bruto < reserva), (e1)/(e2) (AT-1..3 y CT-1 como se esperaba), (f) (la bolsa A cubrió 2 y 2 con 4 transacciones), S-7 (`~/.sui` idéntico), S-9 (`suiCliVersion` 1.86.1; sin rojos de literales), S-10 (hashes de scripts y binarios; dueño del puerto por PID), S-13 (a) (hash del `testgame.move` con el prefijo), (b) (C2 y C4 como `HEAD`), (c) (anti-fuga en 0)).
- Decisiones: (a) **tomar nota de la decisión M-9** (grupo D no sustantivo, 3b-min) y de que **no hay commit de fixtures**; (b) **qué hacer con el 143 de `sui start`** (G-1 dio 144): si ambos son SIGTERM y el 144 del handoff era una expectativa de ese arnés, corregir el texto de C-14 y de la fila 26 (decisión tuya; no lo toqué); (c) aceptar la forma en que se contaron las bolsas tras mi error de `lib.sh` (bolsa A = 4 transacciones con D_ACC1, bolsa B = 16 partidas; ambas dentro de los topes y mínimos); (d) guardar esta parte (con los anexos 3.1 a 3.13) en `documents/REPORTES_MULTIGAME_147.md` y autorizar la TASK-4; (e) que el orquestador borre `<SMOKE_DIR>` de G-2 y lo demás de la lista de "Cierre" (M-10: yo no borro).

### §R-6: los 4 greps sobre este reporte y sus anexos, y control de direcciones

Corridos con `/usr/bin/grep -nE` sobre el **reporte armado** (texto y anexos 3.1 a 3.13) con `r6-147-3.sh` (anexo 3.14: los comandos y las salidas) y sobre `git diff -U0` (líneas `+`). **No hay diff ni archivos nuevos en el repo** (lo nuevo está en el scratchpad: anexos, sondas, copias).

| Grep | Sobre el reporte armado | Sobre el diff (`+`) | Clasificación |
|---|---|---|---|
| 1. `[0-9a-fA-F]{40,64}` | 129 líneas, 33 valores distintos | 0 | **Todos públicos**: (a) IDs de paquete de G-2 (v1, v2 y v3), `UpgradeCap`, `House`, `HouseCap`, y IDs de **objetos** (duelos, partidas viejas, monedas de gas, el `Clock` `0x6` completo); no son direcciones de cuenta (los conteos de abajo = 0); (b) el ID de paquete de la génesis anterior que trae el `cliErrorText` de la fixture de `HEAD` (texto del anexo 3.8); (c) sha256 de `capture.sh`, `forma.sh` y `audit_dev.sh`; (d) SHAs de commit (`ebeefc1…`, el `sourceCommit` `26f2676…` de la base) y revisiones del framework (`2177079a531428cdd05fc726d1fe539ea82ca34c`, `05ad86a3e86c522deea116f80dc2bf2309a53363`) |
| 2. `0x[0-9a-fA-F]{8,}` | 107 líneas, 25 valores distintos | 0 | los 25 son IDs de objeto/paquete completos (66 caracteres) de (a) y (b); también salen en el grep 1 |
| 3. `suiprivkey\|mnemonic\|seed phrase\|/home/\|/Users/\|claude-[0-9]+\|-home-` | 1 línea (anexo 3.12) | 0 | solo **cita del patrón**: la línea `$` del anexo 3.12 que corre `sed -E 's#/home/[^/]+/#<HOME real>/#'` para sustituir la ruta; las demás citas son esta fila y su encabezado; rutas, usuario y login ya sustituidos en los anexos |
| 4. `[0-9a-fA-F]{4}(…\|\.\.\.)[0-9a-fA-F]{4}` | **vacío (0)** | 0 | ninguna abreviatura de hash o ID dentro de un valor: los IDs van completos (las abreviaturas con `…` de este texto, como `ebeefc1…`, no tienen cuatro hex antes de los puntos y cuatro después) |

- **Control de direcciones de cuenta (C-7), solo conteos; los conjuntos no se imprimen:** `addresses.json` de G-2 con **5** entradas (anexo 3.1); `direcciones-g2.txt` de tamaño **5**; `direcciones-todas-147-3.txt` de tamaño **20** (los 15 de G-1 y `HEAD` más los 5 de G-2). `grep -cFf` sobre (i) **el diff sin fixtures** = **0** (el diff completo tiene 0 líneas); (ii) **este reporte armado** = **0** (con el conjunto de 20 y con el de 5); (iii) **cada uno de los anexos `anexo-147-3.*`** = **0** (13 de 13). No hay líneas `+` con direcciones de la génesis de G-2 en nada commiteable; el recuento de fixtures con direcciones de G-2 es **0** (las fixtures no cambian). `git status --porcelain --untracked-files=all` = 0 y `git ls-files --others --exclude-standard` = 0.
- **Rastros de ejecución accidental sobre este borrador (anexo 3.14):** `grep -c 'command not found'` sobre el reporte armado = 1 línea, **la cita del propio patrón** en "Auditoría de C-13" (más las de esta sección); ninguna salida de shell con ese error. `Cannot run genesis|sui_config|Address already in use` acierta solo por la ruta `~/.sui/sui_config/` de las guardas (`stat`, `ls`, `sha256sum` de `client.yaml`: "Control de direcciones y guardas", "Cierre" y los anexos 3.1 y 3.14) y por citas del patrón; **ninguno por una ejecución accidental de `sui`**. Guarda de `~/.sui` tras escribir este borrador (anexo 3.14): `client.yaml` 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`, único archivo; `~/.move` 229136 KB; 19000 libre; 9000 ajeno igual; `git status` limpio.

### Cierre (C-14), guardas y lo que el orquestador debe borrar

- **Lanzado en segundo plano:** un solo proceso, `sui start` (CLI 1.86.1) de la localnet de G-2, con `exec`, PID guardado en `<SMOKE_DIR>/sui.pid` (verificado por `/proc/<PID>/exe` = el binario 1.86.1 del `suiup`). **Cierre:** `kill <PID de sui.pid>` (por PID, nunca por patrón; anexo 3.12); en otra llamada, `kill -0 <PID>` **falla** (exit 1); el comando en segundo plano terminó con **código 143** (`Terminated`; el arnés lo marcó como fallido; G-1 había dado 144); `ss -ltn | grep -c ':19000 '` = **0** (19000 libre); el 9000 ajeno **igual que al empezar** (`diff` de `ss -ltn | grep ':9000 '` contra la línea base guardada: sin diferencias; 2 líneas de escucha); `ps` de procesos `sui-v1.86*` y `sui-v1.83*` = 0. No quedan monitores ni procesos propios.
- `~/.sui/sui_config/`: solo `client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`: **idéntico**. `du -sk <HOME real>/.move` = 229136.
- `contracts/deployments/localnet.json`: **inexistente** (`test ! -e`; se movió con `test ! -e <SMOKE_DIR>/localnet.g2.json && mv …`; `ls contracts/deployments` = `testnet.json`); `! compgen -G 'contracts/Pub.*.toml'` OK; `git status --porcelain --untracked-files=all` = 0; `git diff --exit-code` sobre `contracts/{fixtures,sources,tests}`, `Move.lock`, `Published.toml` y `testnet.json` = 0.
- **El DEV no borró nada** (ni `rm`, ni `rmdir`, ni `docker`). Para el orquestador, con ruta literal en mi respuesta (no aquí, porque el reporte va a un archivo versionado): el `<SMOKE_DIR>` de G-2 (`<scratchpad>/g2-147`, con la génesis y sus claves desechables, `v1/`, `v3/`, `tmp/`, `probe/` con el enlace a `node_modules`), el de G-1 (`<scratchpad>/g1-147`, si aún no lo borró) y, de la parte 1, `<scratchpad>/bc147-1861` y `<scratchpad>/bc147-1860`; además los crudos con direcciones o rutas reales (`raw-147-3.*`, los `tmp-anexo-147-3.*`, `raw-147-3.30.noansi.txt`, `direcciones-g2.txt`, `direcciones-todas-147-3.txt`) cuando haya guardado esta parte. Se **conservan** para la TASK-4: `capture.sh`, `forma.sh`, `audit_dev.sh`, las copias `*.antes`, `mkannex.sh` y los `anexo-147-*`.

### Auditoría de C-13

- Ningún `echo` ni `printf` a pantalla fuera de las excepciones (i), (iii) y las de armado (ii)/(iv): **no lo afirmo**; **el recuento lo da el orquestador con `audit_dev.sh`**. Los desvíos que conozco están en "Desviaciones" (varios `echo` de inspección, los símbolos `echo_*`, el `echo_dummy`/`printf` quitado antes de correr, y `echo GUARD-FAIL` de `env.sh` en ramas de fallo).
- Guardas sobre este borrador: `grep -c 'command not found'` y `/usr/bin/grep -nE 'Cannot run genesis|sui_config|Address already in use'` (resultado en §R-6).

### Documentación

- READMEs / `agents.md` / `contracts/README.md` / `STATUS.md` actualizados: **no aplica** en la TASK-3 (las ediciones de documentos son de la TASK-4: 4.1, 4.2, 4.8; `STATUS.md:203` es del orquestador por M-12). P-1: no se editó (texto aprobado = TASK-4).
- **Snippet para `documents/STATUS.md` (parcial; lo completa la TASK-4):** fila de G-2: CLI `1.86.1-a303423c9359` (PV 147 medida), v1 con `1.83.0-16d2dc1e05ed`, 2026-12-28; upgrade variante B: estimado **1 146 667 363**, real **1 145 679 462**, presupuesto **1 147 667 363** MIST (publicar 1 087 246 000); sandbox v3: **1 162 367 462** neto / presupuesto **1 164 355 363** (`P` 1 070 000 000 con 5 módulos); reglas del nodo con la PV 147: atacante de `Random` rechazado en la validación (sin cobro), control aceptado, `ListEvents` 10 sí / 11 `INVALID_ARGUMENT`; SEG-5: bolsa A 2 y 2 con `gasUsed` igual, bolsa B 16/16 a neto − 1 fallan y 16/16 a neto 2 474 892 tienen éxito, bruto de `create` 4 397 200 y de `accept` 7 399 200 contra reservas de 10 000 000; clique caliente: AT-1/2/3 `InvalidArgumentToPrivateEntryFunction` en el comando 1 y CT-1 éxito; C2 `TimedOut` y C4 `Expired` iguales a `HEAD`; grupo D no sustantivo (3b-min), fixtures del grupo D no commiteadas; puerto 19000, 9000 ajeno intacto; cierre limpio (`sui start` terminó con 143).

### Datos para la compuerta que ya existen (M-11; el resto lo completa la TASK-4)

Upgrade de G-2 (variante B) sobre la PV 147: versión 2, paquete `0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd`, `typeOrigins` 24 (13 + 11) iguales a la cadena (CLI y gRPC), `House` intacta, `UpgradeCap` mismo (`version` 2, `policy` 0), pubfile con `toolchain-version = "1.86.1"`, `check` = `2 despliegue(s)…`, sin delta en el repo; sandbox v3: versión 3, 25 `typeOrigins`, política 0. Identidad de lo medido: CLI de la red y del upgrade `1.86.1-a303423c9359`, v1 con `1.83.0-16d2dc1e05ed`, `frameworkRev` `2177079a531428cdd05fc726d1fe539ea82ca34c` en el json de G-2. Costos y reglas del nodo: arriba. Pendiente para la TASK-4: `S1`/`S2` definitivos, V-7 final, P-1, STATUS y la compuerta.

---

## Anexos (salidas completas, en el orden de los pasos)

Índice: **3.1** pre-vuelo, génesis, dueño del puerto, guardas y PV (3.1) · **3.2** v1 con la 1.83.0, `record`, monedas fijas, `update_fee_rate`, sintaxis y partidas viejas (3.1) · **3.3** `suic ptb --help` completo · **3.4** upgrade variante B: dry run, real, costo, verificaciones y partidas viejas después (3.2) · **3.5** reglas del nodo (3.3): atacante, control, `ListEvents` y los textos de rechazo · **3.6** SEG-5 (3.4): receta de recaptura, bolsas A y B, D300 · **3.7** gas por tipo contra `HEAD`, conservación y reservas · **3.8** capturas de `app` (3.5), M-9 y restauración de las fixtures · **3.9** sandbox 3b.1-3b.2 (README, hash, diff, build, upgrade, `P`) · **3.10** C2 y C4 · **3.11** AT-1..AT-3, CT-1 y anti-fuga · **3.12** cierre de G-2 (3.8) · **3.13** digests y gas de cada transacción de las bolsas A y B · **3.14** los 4 greps de §R-6, el control de direcciones y las guardas sobre el reporte armado (corridos antes de anexar 3.14).

$ bash -c sha256sum <scratchpad>/capture.sh <scratchpad>/forma.sh <scratchpad>/audit_dev.sh; git -C <repo> rev-parse HEAD; git -C <repo> log --oneline -5; git -C <repo> branch --show-current; git -C <repo> status -sb; git -C <repo> diff --stat 61a5225 ebeefc1 | tail -n 9; git -C <repo> status --porcelain --untracked-files=all | wc -l; export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && node --version; cat <repo>/.nvmrc; ss -ltn | /usr/bin/grep -c ':19000 '; ss -ltn | /usr/bin/grep -c ':9000 '; stat -c '%y %s %n' <HOME real>/.sui/sui_config/client.yaml; ls -la <HOME real>/.sui/sui_config/; sha256sum <HOME real>/.sui/sui_config/client.yaml | cut -c1-12; du -sk <HOME real>/.move
a60728ef3ca450ef67fdbab7b3c9723c0bae65a22f16192efe43467bbb23e396  <scratchpad>/capture.sh
1f367e0b8341964ecea9163e37985e6d000ff0c410dce5952738d9c4612a7e7d  <scratchpad>/forma.sh
dff8ab1afa2d028547da1e06ca14ff5c8fcf302dc8a804919cc18e9e1f83697c  <scratchpad>/audit_dev.sh
ebeefc126abc1ca4c82e01c2c459e79e92cf904e
ebeefc1 contracts: recapture the G-1 upgrade fixtures and test literals on PV 147 (#73)
f5386ae docs: add the MID review of the #73 PV 147 DEV report, part 2 (#73)
4f5fc41 docs: add the #73 PV 147 DEV report, part 2 (#73)
61a5225 docs: add the #73 PV 147 DEV report, part 1 (#73)
dd0628a docs: record the 2026-12-28 owner decisions: P-1 text approved and PR #98 order (#73)
feature/issue-73-multigame
## feature/issue-73-multigame
 contracts/scripts/deployment.test.mjs              |   24 +-
 .../fixtures/Published.upgrade-base.localnet.toml  |    8 +-
 .../scripts/fixtures/localnet-object-package.json  |   56 +-
 .../fixtures/localnet-upgrade-base.deployment.json |   16 +-
 .../fixtures/localnet-upgrade-duel-coinflip.json   |  106 +-
 .../fixtures/localnet.upgraded.deployment.json     |   70 +-
 contracts/scripts/publish.test.mjs                 |   20 +-
 documents/REPORTES_MULTIGAME_147.md                | 1918 ++++++++++++++++++++
 8 files changed, 2068 insertions(+), 150 deletions(-)
0
v26.13.0
26
0
2
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
total 12
drwx------ 2 <usuario> <usuario> 4096 Oct 30 16:04 .
drwx------ 3 <usuario> <usuario> 4096 Oct 30 16:04 ..
-rw-rw-r-- 1 <usuario> <usuario>  244 Oct 30 17:52 client.yaml
ef12fd09615f
229136	<HOME real>/.move
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && [ ! -e "$SUI_CONFIG_DIR/client.yaml" ] && sui_ok && printf "n\n" | "$SUI" genesis --working-dir "$SUI_CONFIG_DIR" > "$SMOKE_DIR/genesis.log" 2>&1; ls "$SUI_CONFIG_DIR" | wc -l; wc -l < "$SMOKE_DIR/genesis.log"
7
0
exit=0
$ bash -c D=<SMOKE_DIR>; P=$(cat $D/sui.pid); kill -0 "$P" && ss -ltnp 'sport = :19000' | /usr/bin/grep -c "pid=$P,"; ss -ltn | /usr/bin/grep -c ':19000 '; ss -ltn | /usr/bin/grep ':9000 ' | diff - <scratchpad>/ss9000-antes-147-3.txt && ss -ltn | /usr/bin/grep -c ':9000 '; ps -o pid,comm -p "$P"; wc -l < $D/sui-start.log
1
1
2
    PID COMMAND
2322529 sui-v1.86.1
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && smoke_guard_v1 && suic active-env && suic chain-identifier && suic --json envs | jq -c '[.[0][] | {alias, rpc}], .[1]' && suic addresses --json > "$SMOKE_DIR/addresses.json" && jq '.addresses | length' "$SMOKE_DIR/addresses.json" && jq -r '.addresses | "export ADMIN=" + .[0][1] + "\nexport A=" + .[1][1] + "\nexport B=" + .[2][1] + "\nexport C=" + .[3][1]' "$SMOKE_DIR/addresses.json" > "$SMOKE_DIR/ids.env" && wc -l < "$SMOKE_DIR/ids.env" && jq -r '.addresses[][1]' "$SMOKE_DIR/addresses.json" | sort -u > <scratchpad>/direcciones-g2.txt && wc -l < <scratchpad>/direcciones-g2.txt && cat <scratchpad>/direcciones-todas-147-2.txt <scratchpad>/direcciones-g2.txt | sort -u > <scratchpad>/direcciones-todas-147-3.txt && wc -l < <scratchpad>/direcciones-todas-147-3.txt && suic --version | cut -c1-60; suic_v1 --version | cut -c1-60
localnet
Base58: DuPdjuDqtFFNTxh2kBBW3HJKdNk25wVtoFGMr26mQLEF
Hex: bfb80972
[{"alias":"localnet","rpc":"http://127.0.0.1:19000"},{"alias":"devnet","rpc":"https://fullnode.devnet.sui.io:443"}]
"localnet"
5
4
5
20
sui-client 1.86.1-a303423c9359
sui-client 1.83.0-16d2dc1e05ed
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && sui_ok && printf 'n\n' | "$SUI" --version && cd "$SMOKE_DIR/probe" && "$NODE" pv.mjs "$RPC_URL" && cd "$SMOKE_DIR" && . ./ids.env && for R in ADMIN A B C; do act_as "${!R}" && suic --json gas | jq -c --arg r $R '{role:$r, coins:(.gasCoins|length), addressMistBalance, first:.gasCoins[0].mistBalance}'; done
sui 1.86.1-a303423c9359
{"chainId":"bfb80972","epoch":"0","checkpointHeight":"172","server":"sui-node/unknown","protocolVersion":"147"}
{"role":"ADMIN","coins":5,"addressMistBalance":0,"first":30000000000000000}
{"role":"A","coins":5,"addressMistBalance":0,"first":30000000000000000}
{"role":"B","coins":5,"addressMistBalance":0,"first":30000000000000000}
{"role":"C","coins":5,"addressMistBalance":0,"first":30000000000000000}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && smoke_guard_v1 && act_as "$ADMIN" && cd "$SMOKE_DIR/v1/contracts" && test ! -e "$SMOKE_DIR/Pub.v1.toml" && suic_v1 --json test-publish --build-env testnet --pubfile-path "$SMOKE_DIR/Pub.v1.toml" > "$SMOKE_DIR/v1-publish.json" && test -s "$SMOKE_DIR/Pub.v1.toml" && jq -c 'keys' "$SMOKE_DIR/v1-publish.json" && cd "$SMOKE_DIR" && jq -c '.digest, .timestampMs, .effects.status, .effects.gasUsed, (.transaction.data.gasData | keys), (.transaction.data.gasData.payment | length), .transaction.data.gasData.price, .transaction.data.gasData.budget, ([.objectChanges[] | select(.type=="published") | {packageId, version, modules}]), ([.objectChanges[] | select(.type=="created") | .objectType])' v1-publish.json
[warning] CLI's protocol version is 140, but the active network's protocol version is 147. 
 Consider installing the latest version of the CLI - https://docs.sui.io/guides/developer/getting-started/sui-install 

 If publishing/upgrading returns a dependency verification error, then install the latest CLI version.
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
["balanceChanges","checkpoint","digest","effects","objectChanges","timestampMs","transaction"]
"Azbbrfkb11MX16wa1DDe3yskm6dGQ3ciBCK4t3fRub5u"
"1798497596108"
{"status":"success"}
{"computationCost":"1041000000","storageCost":"46246000","storageRebate":"0","nonRefundableStorageFee":"0"}
["budget","owner","payment","price"]
5
"1000"
"1088246000"
[{"packageId":"0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b","version":"1","modules":["game","house"]}]
["0x2::package::UpgradeCap","0x2::package::Publisher","0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b::house::House","0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b::house::HouseCap"]
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && cd <repo>/contracts && test ! -e "$SMOKE_DIR/meta.json" && test ! -e deployments/localnet.json && sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs record --network localnet --from "$SMOKE_DIR/v1-publish.json" --chain-id bfb80972 --source-commit "$(git rev-parse 26f2676)" --sui-cli-version 1.83.0-16d2dc1e05ed --framework-rev 05ad86a3e86c522deea116f80dc2bf2309a53363 | head -n 16 && ls deployments && cp deployments/localnet.json "$SMOKE_DIR/base.deployment.json" && cd "$SMOKE_DIR" && jq -r '"export PKG=" + .packageId + "\nexport HOUSE=" + .houseId + "\nexport HOUSECAP=" + .houseCapId + "\nexport UPCAP=" + .upgradeCapId' base.deployment.json >> ids.env && wc -l < ids.env && git -C <repo> status --short | wc -l
Despliegue escrito en <repo>/contracts/deployments/localnet.json:
  schemaVersion: 1
  network: localnet
  chainId: bfb80972
  packageId: 0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b
  originalPackageId: 0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b
  packageVersion: 1
  upgradeCapId: 0x1cb05960767f18f544a1a62143e9eb1e68c14761d92f02c97836416ecc77df03
  houseId: 0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985
  houseCapId: 0xdf8e8dc1a598dd8a2359938476e300d625eff97671a6bf1260e0cef83945e3f4
  publishTxDigest: Azbbrfkb11MX16wa1DDe3yskm6dGQ3ciBCK4t3fRub5u
  publishTimestamp: 2026-12-28T22:39:56.108Z
  sourceCommit: 26f267626d797f3b2b1939c0fec496103b6d135f
  suiCliVersion: 1.83.0-16d2dc1e05ed
  frameworkRev: 05ad86a3e86c522deea116f80dc2bf2309a53363
Siguiente paso obligatorio (#8), no lo ejecuta este script. En la shell donde exportaste tu SUI_CONFIG_DIR
localnet.json
testnet.json
8
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && cd "$SMOKE_DIR" && for R in ADMIN A B C; do act_as "${!R}" && suic --json gas > gas.$R.json && jq -r --arg r GAS$R '(.gasCoins | map(.mistBalance) | max) as $m | "export " + $r + "=" + (first(.gasCoins[] | select(.mistBalance == $m)) | .gasCoinId)' gas.$R.json >> ids.env; done; . ./ids.env; jq -c --arg r ADMIN '{role:$r, coins:(.gasCoins|length), pick:(.gasCoins | map(.gasCoinId) | index("'$GASADMIN'"))}' gas.ADMIN.json; jq -c '{role:"A", coins:(.gasCoins|length), pick:(.gasCoins | map(.gasCoinId) | index("'$GASA'"))}' gas.A.json; jq -c '{role:"B", pick:(.gasCoins | map(.gasCoinId) | index("'$GASB'"))}' gas.B.json; jq -c '{role:"C", pick:(.gasCoins | map(.gasCoinId) | index("'$GASC'"))}' gas.C.json; wc -l < ids.env
{"role":"ADMIN","coins":1,"pick":0}
{"role":"A","coins":5,"pick":0}
{"role":"B","pick":0}
{"role":"C","pick":0}
12
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && jq -c '{fee_rate: .content.fee_rate, fees_collected: .content.fees_collected, version: .content.version, objver: .version}' <(suic --json object "$HOUSE") && txr feerate "$ADMIN" "$GASADMIN" - --move-call "$PKG::house::update_fee_rate" "@$HOUSE" "@$HOUSECAP" 500u16; echo_code=$?; cat "$SMOKE_DIR/tx/feerate.sum.txt"; wc -c "$SMOKE_DIR/tx/feerate.err.txt"; txs feerate; jq -c 'keys, (.events|length), (.events[0]|keys)' "$SMOKE_DIR/tx/feerate.json"
{"fee_rate":0.0,"fees_collected":"0","version":"1","objver":2}
╭──────────────────────────────────────────────────────╮
│ PTB Execution Summary                                │
├──────────────────────────────────────────────────────┤
│ Digest: EghByq2ryp7Pa17ZcAQr2whVmrbPsAJ4QygfT4KZhtox │
│ Status: success                                      │
│ Gas Cost Summary:                                    │
│    Storage Cost: 3807600                             │
│    Computation Cost: 1000000                         │
│    Storage Rebate: 3807219                           │
│    Non-refundable Storage Fee: 381                   │
╰──────────────────────────────────────────────────────╯
0 <SMOKE_DIR>/tx/feerate.err.txt
{"n":"feerate","digest":"EghByq2ryp7Pa17ZcAQr2whVmrbPsAJ4QygfT4KZhtox","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3807600","storageRebate":"3807219","nonRefundableStorageFee":"381"},"events":["house::FeeRateUpdated"],"ts":"1798497668486","cp":"647"}
["balanceChanges","checkpoint","digest","effects","events","objectChanges","timestampMs","transaction"]
1
["bcs","bcsEncoding","id","packageId","parsedJson","sender","timestampMs","transactionModule","type"]
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && act_as "$A" && suic ptb --split-coins gas '[10000000]' --assign s --move-call "$PKG::game::create_game" "@$HOUSE" s none --gas-coin "@$GASA" --dry-run > "$SMOKE_DIR/dry.open.txt" 2>&1; sed -n '1p' "$SMOKE_DIR/dry.open.txt"; /usr/bin/grep -nE 'Estimated|Error|error|Invalid' "$SMOKE_DIR/dry.open.txt" | cut -c1-200 | head -5; suic ptb --split-coins gas '[10000000]' --assign s --move-call "$PKG::game::create_game" "@$HOUSE" s.0 none --gas-coin "@$GASA" --dry-run > "$SMOKE_DIR/dry.open2.txt" 2>&1; sed -n '1p' "$SMOKE_DIR/dry.open2.txt"; /usr/bin/grep -nE 'Estimated|Error|error|Invalid' "$SMOKE_DIR/dry.open2.txt" | cut -c1-200 | head -5; suic ptb --split-coins gas '[10000000]' --assign s --move-call "$PKG::game::create_game" "@$HOUSE" s.0 "some(@$B)" --gas-coin "@$GASA" --dry-run > "$SMOKE_DIR/dry.inv.txt" 2>&1; sed -n '1p' "$SMOKE_DIR/dry.inv.txt"; /usr/bin/grep -nE 'Estimated|Error|error|Invalid' "$SMOKE_DIR/dry.inv.txt" | cut -c1-200 | head -5
Dry run completed, execution status: success
141:Estimated gas cost (includes a small buffer): 4941200 MIST
Dry run completed, execution status: success
141:Estimated gas cost (includes a small buffer): 4941200 MIST
Dry run completed, execution status: success
141:Estimated gas cost (includes a small buffer): 5184400 MIST
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && for n in GO1 GO2 GO3; do oldnew $n none && txs old-$n; done && oldnew GINV "some(@$B)" && txs old-GINV && oldnew GCAN none && txs old-GCAN && oldnew GRES none && txs old-GRES && . "$SMOKE_DIR/ids.env" && txr old-GCAN-cancel "$A" "$GASA" - --move-call "$PKG::game::cancel_game" "@$GCAN" && txs old-GCAN-cancel && txr old-GRES-accept "$B" "$GASB" - --split-coins gas '[10000000]' --assign s --move-call "$PKG::game::accept_game" "@$GRES" "@$HOUSE" s.0 @0x8 && txs old-GRES-accept
{"n":"old-GO1","digest":"t9MpbtRmoPaGWX6i3AHUEoACMEnV2kPW6SgQPg7KPjh","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"2941200","storageRebate":"0","nonRefundableStorageFee":"0"},"events":["game::GameCreated"],"ts":"1798497713730","cp":"858"}
{"n":"old-GO2","digest":"BSKGqHRLMB1XZiZ1rCFud17u9s8GPvKeMWdpXMj73An2","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"2941200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["game::GameCreated"],"ts":"1798497719526","cp":"885"}
{"n":"old-GO3","digest":"4LqHwd45uhA27C2YsgTGPZ9bvBj5TUwvcSsh2rSUinmh","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"2941200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["game::GameCreated"],"ts":"1798497725517","cp":"913"}
{"n":"old-GINV","digest":"7ye1yYqTtxmEY3g9RumvWaXWkFA6pHwFSTfzMPBnGmQG","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3184400","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["game::GameCreated"],"ts":"1798497731566","cp":"941"}
{"n":"old-GCAN","digest":"6viwwuaLWRkcv33b7X6LqUfo9HCUkfkUvnLgrKZ4CGFG","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"2941200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["game::GameCreated"],"ts":"1798497737581","cp":"969"}
{"n":"old-GRES","digest":"BfZAW5wcvCnZvb345Bp3aE36VAuCYeaFLN9bkG28Gjq4","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"2941200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["game::GameCreated"],"ts":"1798497743406","cp":"996"}
{"n":"old-GCAN-cancel","digest":"FMfyRkkhToCzW1MfLYi246wHBUrfLsgLd2MeHfGdS5Ne","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3929200","storageRebate":"2940906","nonRefundableStorageFee":"294"},"events":["game::GameCancelled"],"ts":"1798497750825","cp":"1028"}
{"n":"old-GRES-accept","digest":"3SdxtqapuXaaLTG218KaKAco72RoyEsVynDtzH7YcSGy","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"3480452","nonRefundableStorageFee":"348"},"events":["game::GameResolved"],"ts":"1798497764303","cp":"1075"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && for n in GO1 GO2 GO3 GINV GCAN GRES; do oldstate "${!n}" | jq -c --arg n $n '{game: $n} + .'; done; suic --json object "$HOUSE" | jq -c '{objver: .version, version: .content.version, fee_rate: .content.fee_rate, fees_collected: .content.fees_collected, min_bet: .content.min_bet, max_bet: .content.max_bet}'; txs old-GRES-accept | jq -c --arg A "$A" '.'; jq -c --arg A "$A" --arg B "$B" '.events[] | {type: (.type | sub("^0x[0-9a-f]{64}::"; "")), pj: .parsedJson}' "$SMOKE_DIR/tx/old-GRES-accept.json" | sed -e "s/$A/A/g" -e "s/$B/B/g"
{"game":"GO1","id":"0x6dd2d2e95f94a1e2b37982e233fa7975f26ef9a4941b763861a4fd2751d2ad1a","state":{"@variant":"Pending"},"stake":"10000000","bet":"10000000","fee_rate":500.0,"ver":4}
{"game":"GO2","id":"0x263987651f12b666bbd7d6c76a8d924c85afff17a79b014f2f4aed5884b5a0f4","state":{"@variant":"Pending"},"stake":"10000000","bet":"10000000","fee_rate":500.0,"ver":5}
{"game":"GO3","id":"0x3f5f0d746a701cc1b9bbd8732596be375467de040814d9279369f1defd1a89ac","state":{"@variant":"Pending"},"stake":"10000000","bet":"10000000","fee_rate":500.0,"ver":6}
{"game":"GINV","id":"0x3ce8c28ae597ad9456ab454ce1730cd49db933d31d34102fe0f3e662ea43fe31","state":{"@variant":"Pending"},"stake":"10000000","bet":"10000000","fee_rate":500.0,"ver":7}
{"game":"GCAN","id":"0x1bff21cc7f7d912e40bc8ccb6f64b9317f6e6dac64f5c37bf143d2807368ec0f","state":{"@variant":"Cancelled"},"stake":"0","bet":"10000000","fee_rate":500.0,"ver":10}
{"game":"GRES","id":"0x148dd78d57c06dc367a4b8cda232c8fec5c3691391d50510eecbf26c0f968d86","state":{"@variant":"Resolved","acceptor":"B","winner":"B"},"stake":"0","bet":"10000000","fee_rate":500.0,"ver":445}
{"objver":445,"version":"1","fee_rate":500.0,"fees_collected":"1000000","min_bet":"1000000","max_bet":"50000000000"}
{"n":"old-GRES-accept","digest":"3SdxtqapuXaaLTG218KaKAco72RoyEsVynDtzH7YcSGy","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"3480452","nonRefundableStorageFee":"348"},"events":["game::GameResolved"],"ts":"1798497764303","cp":"1075"}
{"type":"game::GameResolved","pj":{"acceptor":"B","creator":"A","fee":"1000000","game_id":"0x148dd78d57c06dc367a4b8cda232c8fec5c3691391d50510eecbf26c0f968d86","payout":"19000000","pot":"20000000","winner":"B"}}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && smoke_guard && suic ptb --help
Build, preview, and execute programmable transaction blocks. Depending on your shell, you might have
to use quotes around arrays or other passed values. Use --help to see examples for how to use the
core functionality of this command.

Usage: sui client ptb [OPTIONS]

Options:
      --assign <NAME> <VALUE>
          Assign a value to a variable name to use later in the PTB. 
           If only a name is supplied, the result of the last transaction is bound to that name.
           If a name and value are supplied, then the name is bound to that value. 
          
          Examples: 
           --assign MYVAR 100 
           --assign X [100,5000] 
           --split-coins gas [1000, 5000, 75000] 
           --assign new_coins # bound new_coins to the result of previous transaction

      --dry-run
          Perform a dry run of the PTB instead of executing it.

      --dev-inspect
          Perform a dev-inspect of the PTB instead of executing it.

      --gas-coin <ID>
          The object ID of the gas coin to use. If not specified, it will try to use the first gas
          coin that it finds that has at least the requested gas-budget balance.

      --gas-budget <MIST>
          An optional gas budget for this PTB (in MIST). If gas budget is not provided, the tool
          will first perform a dry run to estimate the gas cost, and then it will execute the
          transaction. Please note that this incurs a small cost in performance due to the
          additional dry run call.

      --gas-price <MIST>
          An optional gas price for this PTB (in MIST). If not specified, the reference gas price is
          fetched from RPC.

      --gas-sponsor <ADDRESS>
          An optional gas sponsor for this PTB. If not specified, the sender is used as the gas
          sponsor.

      --make-move-vec <TYPE> <[VALUES]>
          Given n-values of the same type, it constructs a vector. For non objects or an empty
          vector, the type tag must be specified.
          
          Examples:
           --make-move-vec <u64> []
           --make-move-vec <u64> [1, 2, 3, 4]
           --make-move-vec <std::option::Option<u64>> [none,none]
           --make-move-vec <sui::coin::Coin<sui::sui::SUI>> [gas]

      --merge-coins <INTO_COIN> <[COIN OBJECTS]>
          Merge N coins into the provided coin.
          
          Examples:
           --merge-coins @coin_object_id [@coin_obj_id1, @coin_obj_id2]

      --move-call <PACKAGE::MODULE::FUNCTION> <TYPE_ARGS> <FUNCTION_ARGS>
          Make a move call to a function.
          
          Examples:
           --move-call std::option::is_none <u64> none
           --assign a none
           --move-call std::option::is_none <u64> a

      --split-coins <COIN> <[AMOUNT]>
          Split the coin into N coins as per the given array of amounts.
          
          Examples:
           --split-coins gas [1000, 5000, 75000]
           --assign new_coins # bounds the result of split-coins command to variable new_coins
           --split-coins @coin_object_id [100]

      --transfer-objects <[OBJECTS]> <TO>
          Transfer objects to the specified address.
          
          Examples:
           --transfer-objects [obj1, obj2, obj3] @address
                      
           --split-coins gas [1000, 5000, 75000]
           --assign new_coins # bound new_coins to result of split-coins to use next
           --transfer-objects [new_coins.0, new_coins.1, new_coins.2] @to_address

      --publish <MOVE_PACKAGE_PATH>
          Publish the Move package. It takes as input the folder where the package exists.
          
          Examples:
           --move-call sui::tx_context::sender
           --assign sender
           --publish "."
           --assign upgrade_cap
           --transfer-objects "[upgrade_cap]" sender

      --upgrade <MOVE_PACKAGE_PATH>
          Upgrade the Move package. It takes as input the folder where the package exists.

      --preview
          Instead of executing the transaction, preview its PTB commands.

      --tx-digest
          Instead of executing the transaction, print its digest.

      --sender <SENDER>
          Set the sender to this address instead of the active address.

      --serialize-unsigned-transaction
          Instead of executing the transaction, serialize the bcs bytes of the unsigned transaction
          data using base64 encoding.

      --serialize-signed-transaction
          Instead of executing the transaction, serialize the bcs bytes of the signed transaction
          data using base64 encoding.

      --summary
          Show only a short summary (digest, execution status, gas cost). Do not use this flag when
          you need all the transaction data and the execution effects.

      --warn-shadows
          Enable shadow warning when the same variable name is declared multiple times. Off by
          default.

      --json
          Return command outputs in json format.

  -h, --help
          Print help (see a summary with '-h')
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && diff <(sed -E 's#^source = .*#SRC#' "$SMOKE_DIR/Pub.v1.toml") <(sed -E 's#^source = .*#SRC#' "$SMOKE_DIR/Pub.v1.repo.toml") && /usr/bin/grep -c '^source = { local = "<repo>/contracts" }' "$SMOKE_DIR/Pub.v1.repo.toml" && git -C <repo> status --short | wc -l && act_as "$ADMIN" && cd <repo>/contracts && sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs upgrade --network localnet --pubfile-path "$SMOKE_DIR/Pub.v1.repo.toml" --dry-run && git -C <repo> status --short | wc -l
1
0
Dry run ok. Gas estimado: 1146667363 MIST.
Directorio temporal: <SMOKE_DIR>/tmp/battleship-upgrade-DAK09L (bórralo cuando termines)
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && cd "$SMOKE_DIR/tmp/battleship-upgrade-DAK09L" && ls && jq -c '.effects.status, .effects.gasUsed' dry-run-output.json && act_as "$ADMIN" && cd <repo>/contracts && sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs upgrade --network localnet --pubfile-path "$SMOKE_DIR/Pub.v1.repo.toml" && git -C <repo> status --short | wc -l && node_ok=$("$NODE" --version) && sui_ok && SUI_BIN="$SUI" "$NODE" scripts/publish.mjs check
dry-run-output.json
dry-run-stderr.txt
meta.json
{"status":"success"}
{"computationCost":"1061000000","storageCost":"87301200","storageRebate":"1633837","nonRefundableStorageFee":"163"}
Upgrade registrado en <repo>/contracts/deployments/localnet.json:
  packageVersion: 1 → 2
  packageId: 0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b → 0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd
  upgrades[0]: version 2, packageId 0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd, txDigest G5iG8YF82eoMwh4uVPP7VZAjyz4c3Qe4eLSbFQMFyQsw
  typeOrigins: 24 tipos, 11 definidos en un upgrade
  sourceCommit: ebeefc126abc1ca4c82e01c2c459e79e92cf904e
  suiCliVersion: 1.86.1-a303423c9359
  frameworkRev: 2177079a531428cdd05fc726d1fe539ea82ca34c
Directorio temporal con la salida cruda: <SMOKE_DIR>/tmp/battleship-upgrade-zSLupa (bórralo cuando termines)
Siguiente (no lo ejecuta este script; README → Upgrade, pasos de registro y verificación):
  git diff -- contracts/Published.toml   # solo published-at, version y toolchain-version; si no, STOP
  node scripts/publish.mjs check
  verificación independiente de typeOrigins por gRPC o GraphQL público (no con la CLI que la produjo)
0
2 despliegue(s) válidos y coherentes con Published.toml
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && cd "$SMOKE_DIR/tmp/battleship-upgrade-zSLupa" && ls && jq -c '.digest, .timestampMs, .effects.status, .effects.gasUsed, .transaction.data.gasData.price, .transaction.data.gasData.budget, (.transaction.data.gasData.payment | length), ([.objectChanges[] | select(.type=="published") | {packageId, version, modules}]), ([.transaction.data.transaction.transactions[] | keys[0]]), ([.transaction.data.transaction.transactions[] | select(.Upgrade) | .Upgrade[0] | length])' upgrade-output.json && jq -c '{version, modules: (.content.Package.module_map | keys), linkage: (.content.Package.linkage_table | length), origins: (.content.Package.type_origin_table | length)}' object-output.json 2>/dev/null; jq -c 'keys' object-output.json | cut -c1-200
meta.json
object-output.json
object-stderr.txt
upgrade-output.json
upgrade-stderr.txt
"G5iG8YF82eoMwh4uVPP7VZAjyz4c3Qe4eLSbFQMFyQsw"
"1798497870215"
{"status":"success"}
{"computationCost":"1061000000","storageCost":"87301200","storageRebate":"2621738","nonRefundableStorageFee":"262"}
"1000"
"1147667363"
1
[{"packageId":"0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd","version":"2","modules":["coinflip","duel","game","house"]}]
["MoveCall","Upgrade","MoveCall"]
[2]
{"version":2,"modules":["coinflip","duel","game","house"],"linkage":2,"origins":24}
["content","digest","objType","objectId","owner","prevTx","storageRebate","version"]
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && idset PKG2 "$(jq -r .packageId <repo>/contracts/deployments/localnet.json)" && . "$SMOKE_DIR/ids.env" && cd "$SMOKE_DIR" && suic --json object "$UPCAP" > upcap.v2.json && jq -c '.content | {version, package, policy}' upcap.v2.json && test "$(jq -r .content.package upcap.v2.json)" = "$PKG2" && suic --json object "$HOUSE" > house.v2.json && jq -c '{objver: .version} + (.content | {version, fee_rate, fees_collected, min_bet, max_bet})' house.v2.json && cd probe && "$NODE" origins.mjs "$RPC_URL" "$PKG2" | jq -c 'sort_by(.module, .name)' > "$SMOKE_DIR/origins.grpc.json" && jq -c '[.typeOrigins[] | {module, name, definingId}] | sort_by(.module, .name)' <repo>/contracts/deployments/localnet.json > "$SMOKE_DIR/origins.json.json" && jq -c '[.content.Package.type_origin_table[] | {module: .module_name, name: .datatype_name, definingId: .package}] | sort_by(.module, .name)' "$SMOKE_DIR/tmp/battleship-upgrade-zSLupa/object-output.json" > "$SMOKE_DIR/origins.cli.json" && cmp "$SMOKE_DIR/origins.grpc.json" "$SMOKE_DIR/origins.json.json" && cmp "$SMOKE_DIR/origins.grpc.json" "$SMOKE_DIR/origins.cli.json" && jq -c 'length, (group_by(.definingId) | map(length))' "$SMOKE_DIR/origins.grpc.json" && jq -r --arg p "$PKG2" '[.[] | .definingId] | map(select(. == $p)) | length' "$SMOKE_DIR/origins.grpc.json" && cd <repo> && git status --short | wc -l && git status --short --untracked-files=all | wc -l && cmp contracts/Move.lock <scratchpad>/Move.lock.antes && cmp contracts/Published.toml <scratchpad>/Published.toml.antes && cmp contracts/deployments/testnet.json <scratchpad>/testnet.json.antes && git diff --exit-code -- contracts/Move.lock contracts/Published.toml contracts/deployments/testnet.json contracts/sources contracts/tests && ls contracts/deployments && jq -c '{schemaVersion, chainId, packageVersion, upgrades: (.upgrades | map({version, txDigest})), sourceCommit, suiCliVersion, frameworkRev, tOrigins: (.typeOrigins | length)}' contracts/deployments/localnet.json
{"version":"2","package":"0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd","policy":0.0}
{"objver":445,"version":"1","fee_rate":500.0,"fees_collected":"1000000","min_bet":"1000000","max_bet":"50000000000"}
24
[13,11]
11
0
0
localnet.json
testnet.json
{"schemaVersion":1,"chainId":"bfb80972","packageVersion":2,"upgrades":[{"version":2,"txDigest":"G5iG8YF82eoMwh4uVPP7VZAjyz4c3Qe4eLSbFQMFyQsw"}],"sourceCommit":"ebeefc126abc1ca4c82e01c2c459e79e92cf904e","suiCliVersion":"1.86.1-a303423c9359","frameworkRev":"2177079a531428cdd05fc726d1fe539ea82ca34c","tOrigins":24}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && txr post-GO1-accept "$B" "$GASB" - --split-coins gas '[10000000]' --assign s --move-call "$PKG::game::accept_game" "@$GO1" "@$HOUSE" s.0 @0x8 && txs post-GO1-accept && evs post-GO1-accept && txr post-GO2-accept "$B" "$GASB" - --split-coins gas '[10000000]' --assign s --move-call "$PKG2::game::accept_game" "@$GO2" "@$HOUSE" s.0 @0x8 && txs post-GO2-accept && evs post-GO2-accept && txr post-GO3-cancel "$A" "$GASA" - --move-call "$PKG2::game::cancel_game" "@$GO3" && txs post-GO3-cancel && evs post-GO3-cancel; for t in post-GO1-accept post-GO2-accept post-GO3-cancel; do jq -c --arg t $t '{tx: $t, packages_called: [.transaction.data.transaction.transactions[] | select(.MoveCall) | .MoveCall.package]}' "$SMOKE_DIR/tx/$t.json"; done; for n in GO1 GO2 GO3 GINV; do oldstate "${!n}" | jq -c --arg n $n '{game: $n, state: .state["@variant"], stake}'; done; suic --json object "$HOUSE" | jq -c '{objver: .version, fee_rate: .content.fee_rate, fees_collected: .content.fees_collected}'
{"n":"post-GO1-accept","digest":"4HxdhgeJTvp4dRNrVtogih8NvKTeGnUXaT1WTAmNhYid","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"4468353","nonRefundableStorageFee":"447"},"events":["game::GameResolved"],"ts":"1798497916474","cp":"1775"}
{"type":"game::GameResolved","pj":{"acceptor":"B","creator":"A","fee":"1000000","game_id":"0x6dd2d2e95f94a1e2b37982e233fa7975f26ef9a4941b763861a4fd2751d2ad1a","payout":"19000000","pot":"20000000","winner":"A"}}
{"n":"post-GO2-accept","digest":"8zhdwRKJoZ6Q3rDkeBZSyLMiPnoeckemArKSJUA4qJqQ","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"4468353","nonRefundableStorageFee":"447"},"events":["game::GameResolved"],"ts":"1798497922276","cp":"1802"}
{"type":"game::GameResolved","pj":{"acceptor":"B","creator":"A","fee":"1000000","game_id":"0x263987651f12b666bbd7d6c76a8d924c85afff17a79b014f2f4aed5884b5a0f4","payout":"19000000","pot":"20000000","winner":"B"}}
{"n":"post-GO3-cancel","digest":"Hy3jF1iQbVzyhMLtkFm48eWdsqKqrtaHTznBMDR6NZFy","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3929200","storageRebate":"2940906","nonRefundableStorageFee":"294"},"events":["game::GameCancelled"],"ts":"1798497928079","cp":"1829"}
{"type":"game::GameCancelled","pj":{"cancelled_by":"A","creator":"A","game_id":"0x3f5f0d746a701cc1b9bbd8732596be375467de040814d9279369f1defd1a89ac","refund":"10000000"}}
{"tx":"post-GO1-accept","packages_called":["0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b"]}
{"tx":"post-GO2-accept","packages_called":["0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd"]}
{"tx":"post-GO3-cancel","packages_called":["0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd"]}
{"game":"GO1","state":"Resolved","stake":"0"}
{"game":"GO2","state":"Resolved","stake":"0"}
{"game":"GO3","state":"Cancelled","stake":"0"}
{"game":"GINV","state":"Pending","stake":"10000000"}
{"objver":740,"fee_rate":500.0,"fees_collected":"3000000"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && act_as "$B" && suic --json gas | jq -c '[.gasCoins[] | keys], (.gasCoins | length), [.gasCoins[] | .mistBalance]' | cut -c1-300
[["gasCoinId","mistBalance","suiBalance"],["gasCoinId","mistBalance","suiBalance"],["gasCoinId","mistBalance","suiBalance"],["gasCoinId","mistBalance","suiBalance"],["gasCoinId","mistBalance","suiBalance"],["gasCoinId","mistBalance","suiBalance"],["gasCoinId","mistBalance","suiBalance"],["gasCoinId"
18
[30000000000000000,30000000000000000,30000000000000000,30000000000000000,29999999693093142,19000000,19000000,19000000,19000000,19000000,19000000,19000000,19000000,19000000,19000000,19000000,19000000,19000000]
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.3.sh"
{"n":"cf-DINV2-create","digest":"7eFQNAdwZyFyVqoX7kraL6B93458NFUYnPUSELsRNowH","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3640400","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498920443","cp":"6349"}
{"n":"cf-DINV2-accept","digest":"4v83WrfDGQSDSuRQPcFi1wyom3syTj4DbRhtpfQb8vAz","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"6642400","storageRebate":"5167483","nonRefundableStorageFee":"517"},"events":["duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498927604","cp":"6382"}
{"type":"duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","bet":"10000000","creator":"A","deadline_ms":"0","duel_id":"0x69d77df5c085fc076921311e7877d9996765cc89a5dc814edaef101cffcff112","to_move":0.0,"turn_ms":"0"}}
{"type":"duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","creator":"A","duel_id":"0x69d77df5c085fc076921311e7877d9996765cc89a5dc814edaef101cffcff112","fee":"1000000","payout":"19000000","pot":"20000000","winner":"B"}}
{"n":"cf-DATK-create","digest":"9m47Aj2nUcL3nFcR3jGod7QDsBCECJgDoy9oTAba7dUP","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498935052","cp":"6416"}
{"duel":"DATK","state":{"@variant":"Pending"},"stake":"10000000"}
{"moneda":"GASB","saldo_antes":"29999999680618225"}
{"atacante_dry_run_exit":1}
{"atacante_enviado_exit":1}
{"saldo_antes":"29999999680618225","saldo_despues":"29999999680618225","sin_cobro":true}
{"duel":"DATK","state":{"@variant":"Pending"},"stake":"10000000","ver":2623}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.3b.sh"
{"control_exit":0}
{"n":"cf-DATK-control","digest":"H4JfhJnkbFSgVYMKauUDbGHqEJXg4QzJkb5Gfi34i3U6","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"7387200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"events":["duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498976944","cp":"6603"}
{"type":"duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","bet":"10000000","creator":"A","deadline_ms":"0","duel_id":"0x3a332a3251335b8d4f0c0a2b9135c9e51edb9b6769cea0cbd53ec5beb7a2787a","to_move":0.0,"turn_ms":"0"}}
{"type":"duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","creator":"A","duel_id":"0x3a332a3251335b8d4f0c0a2b9135c9e51edb9b6769cea0cbd53ec5beb7a2787a","fee":"1000000","payout":"19000000","pot":"20000000","winner":"A"}}
{"comandos":["SplitCoins","MoveCall","TransferObjects"],"budget":"5450794"}
{"saldo_antes":"29999999680618225","saldo_despues":"29999999666155333","diferencia":-14462892}
{"duel":"DATK","state":{"@variant":"Resolved","acceptor":"B","winner":"A"},"stake":"0"}
╭──────────────────────────────────────────────────────╮
│ PTB Execution Summary                                │
├──────────────────────────────────────────────────────┤
│ Digest: H4JfhJnkbFSgVYMKauUDbGHqEJXg4QzJkb5Gfi34i3U6 │
│ Status: success                                      │
│ Gas Cost Summary:                                    │
│    Storage Cost: 7387200                             │
│    Computation Cost: 1000000                         │
│    Storage Rebate: 4924308                           │
│    Non-refundable Storage Fee: 492                   │
╰──────────────────────────────────────────────────────╯
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && cd "$SMOKE_DIR/probe" && "$NODE" pv.mjs "$RPC_URL" && "$NODE" literals.mjs "$RPC_URL" <repo>/contracts/deployments/localnet.json
{"chainId":"bfb80972","epoch":"0","checkpointHeight":"6713","server":"sui-node/unknown","protocolVersion":"147"}
{
 "results": [
  {
   "case": "1 literal (DuelCreated<Coinflip>)",
   "literals": 1,
   "ok": true,
   "frames": 27,
   "events": 26
  },
  {
   "case": "10 literales",
   "literals": 10,
   "ok": true,
   "frames": 50,
   "events": 50
  },
  {
   "case": "11 literales",
   "literals": 11,
   "ok": false,
   "code": "INVALID_ARGUMENT",
   "message": "filter contains 11 literals; at most 10 are allowed"
  },
  {
   "case": "prefijo sin parametros de tipo",
   "literals": 1,
   "ok": true,
   "frames": 27,
   "events": 26
  }
 ],
 "protocolVersion": "147",
 "checkpointHeight": "6717"
}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && cd "$SMOKE_DIR/tx" && for f in atk-dry.out.txt atk-dry.err.txt atk-sent.out.txt atk-sent.err.txt cf-DACC1-cfail.sum.txt cf-DACC1-cfail.err.txt cf-DOPEN-bfail.sum.txt cf-DOPEN-bfail.err.txt cf-DA5-lo.sum.txt cf-DA5-lo.err.txt cf-DA20-lo.sum.txt cf-DA20-lo.err.txt at1.sum.txt at1.err.txt at3.err.txt; do jq -nc --arg f $f '{archivo: $f}'; sed -e "s/$ADMIN/ADMIN/g" -e "s/$A/A/g" -e "s/$B/B/g" -e "s/$C/C/g" $f; done
{"archivo":"atk-dry.out.txt"}
Dry run failed

Caused by:
    code: 'Client specified an invalid argument', message: "Error checking transaction input objects: Commands following a command with Random can only be TransferObjects or MergeCoins"
{"archivo":"atk-dry.err.txt"}
{"archivo":"atk-sent.out.txt"}
code: 'Client specified an invalid argument', message: "Error checking transaction input objects: Commands following a command with Random can only be TransferObjects or MergeCoins", source: RpcError(Status { code: InvalidArgument, message: "Error checking transaction input objects: Commands following a command with Random can only be TransferObjects or MergeCoins", details: b"\x08\x03\x12|Error checking transaction input objects: Commands following a command with Random can only be TransferObjects or MergeCoins", metadata: MetadataMap { headers: {"content-type": "application/grpc", "date": "Mon, 28 Dec 2026 23:02:30 GMT", "server-timing": "finish_request;dur=1", "access-control-expose-headers": "*", "x-sui-chain-id": "DuPdjuDqtFFNTxh2kBBW3HJKdNk25wVtoFGMr26mQLEF", "x-sui-chain": "unknown", "x-sui-epoch": "0", "x-sui-checkpoint-height": "6480", "x-sui-timestamp-ms": "1798498949735", "x-sui-timestamp": "2026-12-28T23:02:29.735Z", "x-sui-lowest-available-checkpoint": "0", "x-sui-lowest-available-checkpoint-objects": "0", "server": "sui-node/unknown", "vary": "origin, access-control-request-method, access-control-request-headers", "access-control-allow-origin": "*"} }, source: None })

Caused by:
    0: RPC error: code: 'Client specified an invalid argument', message: "Error checking transaction input objects: Commands following a command with Random can only be TransferObjects or MergeCoins"
    1: code: 'Client specified an invalid argument', message: "Error checking transaction input objects: Commands following a command with Random can only be TransferObjects or MergeCoins"
{"archivo":"atk-sent.err.txt"}
{"archivo":"cf-DACC1-cfail.sum.txt"}
Error executing transaction '2f3yybHVRhVR4vySQ8f6B1hGHrqTAdQYigVPVZ5A7ppP': 2nd command aborted within function '0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::duel::assert_acceptable' at instruction 78 with code 4
{"archivo":"cf-DACC1-cfail.err.txt"}
{"archivo":"cf-DOPEN-bfail.sum.txt"}
Error executing transaction 'B4TovsJGBg89RXtL1TUqEcHCphenoiQPgfzKE21WWpG1': 1st command aborted within function '0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::duel::cancel' at instruction 16 with code 3
{"archivo":"cf-DOPEN-bfail.err.txt"}
{"archivo":"cf-DA5-lo.sum.txt"}
Error executing transaction 'CHBm5gVM6UxRDhD8tKfkWNyoPYsVA2PjAFoNybsAfPus': InsufficientGas
{"archivo":"cf-DA5-lo.err.txt"}
{"archivo":"cf-DA20-lo.sum.txt"}
Error executing transaction 'Duf7VG67zhLN6MDJLfj7agYqLV5MFXptmo9tdiQvgFs1': InsufficientGas
{"archivo":"cf-DA20-lo.err.txt"}
{"archivo":"at1.sum.txt"}
Error executing transaction 'FfVQD7dX96kSvdoiJ8YfuY6bEXXDdG87A5jKRD5N7jKF': CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1
{"archivo":"at1.err.txt"}
{"archivo":"at3.err.txt"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.4a.sh"
{"n":"cf-DCANCEL-create","digest":"3CU46FHMaRY8HWTW2TwC2FdtBE6DMqF4dciq4ZKEDWe2","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498013174","cp":"2205"}
{"n":"cf-DCANCEL-cancel","digest":"6iFZ4wxspiQ8tQnqKapof3qJiaf77griLTjREoTadEww","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"4385200","storageRebate":"3396860","nonRefundableStorageFee":"340"},"events":["duel::DuelCancelled<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498019575","cp":"2235"}
{"type":"duel::DuelCancelled<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"cancelled_by":"A","creator":"A","duel_id":"0x8a11f855fa2d7e33064e29e88cedabbb184325c75d74c6dade55fb1d4fabd230","refund":"10000000"}}
{"n":"cf-DREJ-create","digest":"31PfutBzy4pnT3hE6B5HaQP2xwF5XohqfoQmbgJXSvqQ","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3640400","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498027191","cp":"2270"}
{"n":"cf-DREJ-reject","digest":"J4degjZFeKSDM4Jtjs7vq6uFXvcUQBNg6uZA4R1gNfFb","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"4628400","storageRebate":"3640036","nonRefundableStorageFee":"364"},"events":["duel::DuelCancelled<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498038684","cp":"2309"}
{"type":"duel::DuelCancelled<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"cancelled_by":"B","creator":"A","duel_id":"0xb83a42ad27a1fe41e6b00916c5fe0568b2ca7b3c9024dcbcae4842989ecc9892","refund":"10000000"}}
{"n":"cf-DACC1-create","digest":"3HMbAM8nuqAUtsxjqRVz6L25SFgQFGxB7eoXjv86xmH7","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498057042","cp":"2364"}
{"n":"cf-DACC1-accept","digest":"E5PeiCGDBhpbAEj1d3rodHmxX64SiVVJNA8XAnHYAaoA","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"events":["duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498069048","cp":"2408"}
{"type":"duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","bet":"10000000","creator":"A","deadline_ms":"0","duel_id":"0x6dd35392d7b66b50fd95f922c62347636b65e04f1bcd283140e89f15fee5e768","to_move":0.0,"turn_ms":"0"}}
{"type":"duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","creator":"A","duel_id":"0x6dd35392d7b66b50fd95f922c62347636b65e04f1bcd283140e89f15fee5e768","fee":"1000000","payout":"19000000","pot":"20000000","winner":"B"}}
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DACC1-cfail.json: No such file or directory
{"n":"cf-DOPEN-create","digest":"EuLSE8BMgySmJ2vg4QCtBU3jesQyqG4tgNKTrNkTYCJb","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498081353","cp":"2463"}
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DOPEN-bfail.json: No such file or directory
{"n":"cf-DINV-create","digest":"2jgc3725RdpBy4jp6qwX9s21uLysxpoXQeX8iAJrNp3L","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3640400","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798498091941","cp":"2511"}
{"duel":"DCANCEL","state":{"@variant":"Cancelled"},"stake":"0","bet":"10000000","fee_rate":500.0,"control":null,"ver":742}
{"duel":"DREJ","state":{"@variant":"Cancelled"},"stake":"0","bet":"10000000","fee_rate":500.0,"control":null,"ver":744}
{"duel":"DACC1","state":{"@variant":"Resolved","acceptor":"B","winner":"B"},"stake":"0","bet":"10000000","fee_rate":500.0,"control":null,"ver":1029}
{"duel":"DOPEN","state":{"@variant":"Pending"},"stake":"10000000","bet":"10000000","fee_rate":500.0,"control":null,"ver":1031}
{"duel":"DINV","state":{"@variant":"Pending"},"stake":"10000000","bet":"10000000","fee_rate":500.0,"control":null,"ver":1031}
{"objver":1029,"fee_rate":500.0,"fees_collected":"4000000"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && cd "$SMOKE_DIR/tx" && cat cf-DACC1-cfail.sum.txt cf-DOPEN-bfail.sum.txt && act_as "$C" && suic --json tx-block 2f3yybHVRhVR4vySQ8f6B1hGHrqTAdQYigVPVZ5A7ppP > cf-DACC1-cfail.json && act_as "$B" && suic --json tx-block B4TovsJGBg89RXtL1TUqEcHCphenoiQPgfzKE21WWpG1 > cf-DOPEN-bfail.json && txs cf-DACC1-cfail && txs cf-DOPEN-bfail && jq -c '{budget: .transaction.data.gasData.budget, payment: (.transaction.data.gasData.payment | length), cmds: [.transaction.data.transaction.transactions[] | keys[0]], events: (.events | length)}' cf-DACC1-cfail.json cf-DOPEN-bfail.json && for n in DACC1 DOPEN; do suic --json object "${!n}" | jq -c --arg n $n '{duel: $n, prevTx}'; done
Error executing transaction '2f3yybHVRhVR4vySQ8f6B1hGHrqTAdQYigVPVZ5A7ppP': 2nd command aborted within function '0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::duel::assert_acceptable' at instruction 78 with code 4
Error executing transaction 'B4TovsJGBg89RXtL1TUqEcHCphenoiQPgfzKE21WWpG1': 1st command aborted within function '0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::duel::cancel' at instruction 16 with code 3
{"n":"cf-DACC1-cfail","digest":"2f3yybHVRhVR4vySQ8f6B1hGHrqTAdQYigVPVZ5A7ppP","status":{"status":"failure","error":"MoveAbort(MoveLocation { module: ModuleId { address: dbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd, name: Identifier(\"duel\") }, function: 13, instruction: 78, function_name: Some(\"assert_acceptable\") }, 4) in command 1"},"gas":{"computationCost":"1000000","storageCost":"5411200","storageRebate":"4422758","nonRefundableStorageFee":"442"},"events":[],"ts":"1798498076955","cp":"2443"}
{"n":"cf-DOPEN-bfail","digest":"B4TovsJGBg89RXtL1TUqEcHCphenoiQPgfzKE21WWpG1","status":{"status":"failure","error":"MoveAbort(MoveLocation { module: ModuleId { address: dbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd, name: Identifier(\"duel\") }, function: 1, instruction: 16, function_name: Some(\"cancel\") }, 3) in command 0"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"3396860","nonRefundableStorageFee":"340"},"events":[],"ts":"1798498087839","cp":"2492"}
{"budget":"50000000","payment":1,"cmds":["SplitCoins","MoveCall"],"events":0}
{"budget":"50000000","payment":1,"cmds":["MoveCall"],"events":0}
{"duel":"DACC1","prevTx":"2f3yybHVRhVR4vySQ8f6B1hGHrqTAdQYigVPVZ5A7ppP"}
{"duel":"DOPEN","prevTx":"B4TovsJGBg89RXtL1TUqEcHCphenoiQPgfzKE21WWpG1"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.4b.sh"
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA2-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA2-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA3-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA3-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA4-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA4-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA5-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA5-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA6-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA6-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA7-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA7-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA8-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA8-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA9-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA9-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA10-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA10-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA11-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA11-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA12-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA12-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA13-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA13-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA14-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA14-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA15-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA15-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA16-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA16-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA17-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA17-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA18-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA18-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA19-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA19-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA20-create.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA20-accept.json: No such file or directory
{"bolsaA":{"transacciones":20,"ganadas_por_el_creador":0,"ganadas_por_el_aceptante":1}}
{"n":"cf-DACC1-accept","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}}
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA2-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA3-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA4-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA5-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA6-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA7-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA8-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA9-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA10-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA11-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA12-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA13-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA14-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA15-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA16-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA17-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA18-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA19-accept.json: No such file or directory
jq: error: Could not open file <SMOKE_DIR>/tx/cf-DA20-accept.json: No such file or directory
{"neto_bolsa_A":2474892,"neto_menos_1":2474891}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && cd "$SMOKE_DIR/tx" && for n in $(seq 2 20); do for k in create accept; do f=cf-DA$n-$k; d=$(/usr/bin/grep -ohE 'Digest:[[:space:]]+[A-Za-z0-9]+' $f.sum.txt | head -n1 | sed -E 's/^.*[ ]//'); test -n "$d" && suic --json tx-block "$d" > $f.json || jq -nc --arg f $f '{sin_digest: $f}'; done; done; ls cf-DA*.json | wc -l; for n in $(seq 2 20); do jq -c --arg n $n '{n: ("DA" + $n), accept_status: .effects.status.status, gas: .effects.gasUsed, events: [(.events // [])[] | .type | sub("^0x[0-9a-f]{64}::"; "") | sub("<.*"; "")], winner: ([.events[]? | select(.type | test("DuelResolved")) | .parsedJson | if .winner == .creator then "creator" else "acceptor" end] | first)}' cf-DA$n-accept.json; done
{"sin_digest":"cf-DA2-accept"}
{"sin_digest":"cf-DA3-accept"}
{"sin_digest":"cf-DA4-accept"}
{"sin_digest":"cf-DA5-accept"}
{"sin_digest":"cf-DA6-accept"}
{"sin_digest":"cf-DA7-accept"}
{"sin_digest":"cf-DA8-accept"}
{"sin_digest":"cf-DA9-accept"}
{"sin_digest":"cf-DA10-accept"}
{"sin_digest":"cf-DA11-accept"}
{"sin_digest":"cf-DA12-accept"}
{"sin_digest":"cf-DA13-accept"}
{"sin_digest":"cf-DA14-accept"}
{"sin_digest":"cf-DA15-accept"}
{"sin_digest":"cf-DA16-accept"}
{"sin_digest":"cf-DA17-accept"}
{"sin_digest":"cf-DA18-accept"}
{"sin_digest":"cf-DA19-accept"}
{"sin_digest":"cf-DA20-accept"}
22
jq: error: Could not open file cf-DA2-accept.json: No such file or directory
jq: error: Could not open file cf-DA3-accept.json: No such file or directory
jq: error: Could not open file cf-DA4-accept.json: No such file or directory
jq: error: Could not open file cf-DA5-accept.json: No such file or directory
jq: error: Could not open file cf-DA6-accept.json: No such file or directory
jq: error: Could not open file cf-DA7-accept.json: No such file or directory
jq: error: Could not open file cf-DA8-accept.json: No such file or directory
jq: error: Could not open file cf-DA9-accept.json: No such file or directory
jq: error: Could not open file cf-DA10-accept.json: No such file or directory
jq: error: Could not open file cf-DA11-accept.json: No such file or directory
jq: error: Could not open file cf-DA12-accept.json: No such file or directory
jq: error: Could not open file cf-DA13-accept.json: No such file or directory
jq: error: Could not open file cf-DA14-accept.json: No such file or directory
jq: error: Could not open file cf-DA15-accept.json: No such file or directory
jq: error: Could not open file cf-DA16-accept.json: No such file or directory
jq: error: Could not open file cf-DA17-accept.json: No such file or directory
jq: error: Could not open file cf-DA18-accept.json: No such file or directory
jq: error: Could not open file cf-DA19-accept.json: No such file or directory
jq: error: Could not open file cf-DA20-accept.json: No such file or directory
exit=2
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && for n in $(seq 2 20); do idset DA$n "$(cre cf-DA$n-create '::duel::Duel<')"; done; . "$SMOKE_DIR/ids.env" && /usr/bin/grep -c '^export DA[0-9]*=0x' "$SMOKE_DIR/ids.env"; for n in $(seq 2 20); do nm=DA$n; suic --json object "${!nm}" | jq -c --arg n $nm '{duel: $n, state: .content.state["@variant"], stake: .content.stake}'; done | sort | uniq -c | sort -rn | head; for n in 2 3 20; do jq -c --arg n $n '{n: ("DA" + $n), status: .effects.status.status, gas: .effects.gasUsed}' "$SMOKE_DIR/tx/cf-DA$n-create.json"; done; for n in 2 20; do head -c 400 "$SMOKE_DIR/tx/cf-DA$n-accept.sum.txt"; head -c 400 "$SMOKE_DIR/tx/cf-DA$n-accept.err.txt"; done
19
      1 {"duel":"DA9","state":"Pending","stake":"10000000"}
      1 {"duel":"DA8","state":"Pending","stake":"10000000"}
      1 {"duel":"DA7","state":"Pending","stake":"10000000"}
      1 {"duel":"DA6","state":"Pending","stake":"10000000"}
      1 {"duel":"DA5","state":"Pending","stake":"10000000"}
      1 {"duel":"DA4","state":"Pending","stake":"10000000"}
      1 {"duel":"DA3","state":"Pending","stake":"10000000"}
      1 {"duel":"DA20","state":"Pending","stake":"10000000"}
      1 {"duel":"DA2","state":"Pending","stake":"10000000"}
      1 {"duel":"DA19","state":"Pending","stake":"10000000"}
{"n":"DA2","status":"success","gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"}}
{"n":"DA3","status":"success","gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"}}
{"n":"DA20","status":"success","gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"}}
Could not build PTB due to previous error
Encountered error when parsing PTB:
  × Error when processing PTB
   ╭─[3:168]
 2 │ --assign s
 3 │ --move-call 0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::accept @ @0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985 s.0 @0x8
   ·                                                                                                              Could not build PTB due to previous error
Encountered error when parsing PTB:
  × Error when processing PTB
   ╭─[3:168]
 2 │ --assign s
 3 │ --move-call 0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::accept @ @0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985 s.0 @0x8
   ·                                                                                                              exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.4d.sh"
{"n":"cf-DA2-accept","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"winner":"creator"}
{"n":"cf-DA3-accept","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"winner":"acceptor"}
{"n":"cf-DA4-accept","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"winner":"creator"}
{"bolsaA":{"transacciones":4,"ganadas_por_el_creador":2,"ganadas_por_el_aceptante":2},"duelos_sobrantes_para_la_bolsa_B":["DA5","DA6","DA7","DA8","DA9","DA10","DA11","DA12","DA13","DA14","DA15","DA16","DA17","DA18","DA19","DA20"]}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.4e.sh"
{"neto_bolsa_A":2474892,"neto_menos_1":2474891}
{"duelo":"DA5","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"creator"}
{"duelo":"DA6","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA7","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"creator"}
{"duelo":"DA8","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA9","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA10","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA11","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"creator"}
{"duelo":"DA12","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"creator"}
{"duelo":"DA13","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA14","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"creator"}
{"duelo":"DA15","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA16","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"creator"}
{"duelo":"DA17","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA18","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"creator"}
{"duelo":"DA19","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"duelo":"DA20","lo":{"budget":"2474891","status":"failure","error":"InsufficientGas","gas":{"computationCost":"1000000","storageCost":"4924800","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"hi":{"budget":"2474892","status":"success","gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"}},"winner":"acceptor"}
{"bolsaB":{"partidas":16,"ganadas_por_el_creador":7,"ganadas_por_el_aceptante":9}}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.4f.sh"
{"n":"h-fee300","digest":"3s7j4DoNDanTKrFrCGqPj5TR5KuxvGLbHg646avJHNgn","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3807600","storageRebate":"3807219","nonRefundableStorageFee":"381"},"events":["house::FeeRateUpdated"],"ts":"1798499037124","cp":"6838"}
{"objver":2717,"fee_rate":300.0,"fees_collected":"25000000"}
{"n":"cf-D300-create","digest":"8tkL6Lq2csBRMD6YPwhdomuvK5vB2s7KSBMKpeS95vJs","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798499053583","cp":"6898"}
{"n":"h-fee500","digest":"7K8xF1Gg3JQUherhrD2Piv2Qsd4ba3eYMCxkeWZS656F","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3807600","storageRebate":"3807219","nonRefundableStorageFee":"381"},"events":["house::FeeRateUpdated"],"ts":"1798499065024","cp":"6942"}
{"objver":2718,"fee_rate":500.0,"fees_collected":"25000000"}
{"duel":"D300","state":{"@variant":"Pending"},"bet":"10000000","fee_rate_copiado":300.0}
{"n":"cf-D300-accept","digest":"EdbZcKSCmQZSn32CAucvZhLFG5ihXoAgbpcjyyBhse1M","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"events":["duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>"],"ts":"1798499083396","cp":"7015"}
{"type":"duel::DuelActivated<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","bet":"10000000","creator":"A","deadline_ms":"0","duel_id":"0x2d8919e4f505f9b60f48a231a3e81fbd37e977a0990eac2bc9555135c041ebd9","to_move":0.0,"turn_ms":"0"}}
{"type":"duel::DuelResolved<0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::coinflip::Coinflip>","pj":{"acceptor":"B","creator":"A","duel_id":"0x2d8919e4f505f9b60f48a231a3e81fbd37e977a0990eac2bc9555135c041ebd9","fee":"600000","payout":"19400000","pot":"20000000","winner":"B"}}
{"objver":2918,"fee_rate":500.0,"fees_collected":"25600000"}
{"duel":"D300","state":{"@variant":"Resolved","acceptor":"B","winner":"B"},"stake":"0"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.4g.sh"
{"tabla":"duel-tx de HEAD (cada tipo del 3.4 contra su entrada .executed; legacy* son partidas viejas del paquete original / el upgrade)"}
{"tipo":"createOpen","tx":"cf-DCANCEL-create","nuevo":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"head":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"createInvite","tx":"cf-DREJ-create","nuevo":{"computationCost":"1000000","storageCost":"3640400","storageRebate":"987901","nonRefundableStorageFee":"99"},"head":{"computationCost":"1000000","storageCost":"3640400","storageRebate":"987901","nonRefundableStorageFee":"99"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"cancel","tx":"cf-DCANCEL-cancel","nuevo":{"computationCost":"1000000","storageCost":"4385200","storageRebate":"3396860","nonRefundableStorageFee":"340"},"head":{"computationCost":"1000000","storageCost":"4385200","storageRebate":"3396860","nonRefundableStorageFee":"340"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"reject","tx":"cf-DREJ-reject","nuevo":{"computationCost":"1000000","storageCost":"4628400","storageRebate":"3640036","nonRefundableStorageFee":"364"},"head":{"computationCost":"1000000","storageCost":"4628400","storageRebate":"3640036","nonRefundableStorageFee":"364"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"cancelNotCreatorExecuted","tx":"cf-DOPEN-bfail","nuevo":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"3396860","nonRefundableStorageFee":"340"},"head":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"3396860","nonRefundableStorageFee":"340"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"acceptCreatorWins","tx":"cf-DA2-accept","nuevo":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"head":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"acceptAcceptorWins","tx":"cf-DACC1-accept","nuevo":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"head":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"4924308","nonRefundableStorageFee":"492"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"acceptInvite","tx":"cf-DINV2-accept","nuevo":{"computationCost":"1000000","storageCost":"6642400","storageRebate":"5167483","nonRefundableStorageFee":"517"},"head":{"computationCost":"1000000","storageCost":"6642400","storageRebate":"5167483","nonRefundableStorageFee":"517"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"acceptNotPendingExecuted","tx":"cf-DACC1-cfail","nuevo":{"computationCost":"1000000","storageCost":"5411200","storageRebate":"4422758","nonRefundableStorageFee":"442"},"head":{"computationCost":"1000000","storageCost":"5411200","storageRebate":"4422758","nonRefundableStorageFee":"442"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"legacyAcceptViaOriginalPackage","tx":"post-GO1-accept","nuevo":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"4468353","nonRefundableStorageFee":"447"},"head":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"4468353","nonRefundableStorageFee":"447"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"legacyAcceptViaUpgradedPackage","tx":"post-GO2-accept","nuevo":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"4468353","nonRefundableStorageFee":"447"},"head":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"4468353","nonRefundableStorageFee":"447"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"legacyCancelViaUpgradedPackage","tx":"post-GO3-cancel","nuevo":{"computationCost":"1000000","storageCost":"3929200","storageRebate":"2940906","nonRefundableStorageFee":"294"},"head":{"computationCost":"1000000","storageCost":"3929200","storageRebate":"2940906","nonRefundableStorageFee":"294"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tabla":"game-tx y house-admin de HEAD contra las transacciones de 3.1/3.2 (partidas viejas; sin transacciones nuevas)"}
{"fixture":"game-tx.antes.json","tipo":"createOpen","tx":"old-GO1","nuevo":{"computationCost":"1000000","storageCost":"2941200","storageRebate":"0","nonRefundableStorageFee":"0"},"head":{"computationCost":"1000000","storageCost":"2941200","storageRebate":"0","nonRefundableStorageFee":"0"},"igual_computo_y_storage":true,"rebate_nuevo":"0","rebate_head":"0"}
{"fixture":"game-tx.antes.json","tipo":"createInvite","tx":"old-GINV","nuevo":{"computationCost":"1000000","storageCost":"3184400","storageRebate":"987901","nonRefundableStorageFee":"99"},"head":{"computationCost":"1000000","storageCost":"3184400","storageRebate":"987901","nonRefundableStorageFee":"99"},"igual_computo_y_storage":true,"rebate_nuevo":"987901","rebate_head":"987901"}
{"fixture":"game-tx.antes.json","tipo":"cancel","tx":"old-GCAN-cancel","nuevo":{"computationCost":"1000000","storageCost":"3929200","storageRebate":"2940906","nonRefundableStorageFee":"294"},"head":{"computationCost":"1000000","storageCost":"3929200","storageRebate":"2940906","nonRefundableStorageFee":"294"},"igual_computo_y_storage":true,"rebate_nuevo":"2940906","rebate_head":"2940906"}
{"fixture":"game-tx.antes.json","tipo":"acceptAcceptorWins","tx":"old-GRES-accept","nuevo":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"3480452","nonRefundableStorageFee":"348"},"head":{"computationCost":"1000000","storageCost":"5943200","storageRebate":"4468353","nonRefundableStorageFee":"447"},"igual_computo_y_storage":true,"rebate_nuevo":"3480452","rebate_head":"4468353"}
{"fixture":"house-admin.antes.json","tipo":"updateFeeRate","tx":"feerate","nuevo":{"computationCost":"1000000","storageCost":"3807600","storageRebate":"3807219","nonRefundableStorageFee":"381"},"head":{"computationCost":"1000000","storageCost":"3807600","storageRebate":"3807219","nonRefundableStorageFee":"381"},"igual_computo_y_storage":true,"rebate_nuevo":"3807219","rebate_head":"3807219"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.4h.sh"
{
  "resolved_total": 26,
  "por_tipo": {
    "duel::DuelResolved": 23,
    "game::GameResolved": 3
  },
  "pot_igual_payout_mas_fee": 26,
  "fallan": 0,
  "suma_fee": 25600000
}
{
  "duel::DuelActivated": 23,
  "duel::DuelCancelled": 2,
  "duel::DuelCreated": 27,
  "duel::DuelResolved": 23,
  "game::GameCancelled": 2,
  "game::GameCreated": 6,
  "game::GameResolved": 3,
  "house::FeeRateUpdated": 3
}
{"objver":2918,"version":"1","fee_rate":500.0,"fees_collected":"25600000"}
{"tx":"cf-DCANCEL-create","bruto":4397200,"neto":3409299,"reserva":10000000,"bruto_menor_que_reserva":true}
{"tx":"cf-DREJ-create","bruto":4640400,"neto":3652499,"reserva":10000000,"bruto_menor_que_reserva":true}
{"tx":"cf-DACC1-accept","bruto":7399200,"neto":2474892,"reserva":10000000,"bruto_menor_que_reserva":true}
{"tx":"cf-DINV2-accept","bruto":7642400,"neto":2474917,"reserva":10000000,"bruto_menor_que_reserva":true}
{"tx":"cf-DATK-control","bruto":8387200,"neto":3462892,"reserva":10000000,"bruto_menor_que_reserva":true}
7:<repo>/app/src/sui/acceptGame.ts:13:export const ACCEPT_GAS_RESERVE_MIST = 10_000_000n;
11:<repo>/app/src/sui/createGame.test.ts:62:    const exact = 1_000_000n + CREATE_GAS_RESERVE_MIST;
12:<repo>/app/src/sui/createGame.ts:8:export const CREATE_GAS_RESERVE_MIST = 10_000_000n;
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3.9.sh"
{
  "con_comision_total": 28,
  "por_tipo": {
    "duel::DuelResolved": 24,
    "duel::DuelTimedOut": 1,
    "game::GameResolved": 3
  },
  "pot_igual_payout_mas_fee": 28,
  "fallan": 0,
  "suma_fee": 27600000
}
{
  "duel::DuelActivated": 26,
  "duel::DuelCancelled": 3,
  "duel::DuelCreated": 31,
  "duel::DuelExpired": 1,
  "duel::DuelResolved": 24,
  "duel::DuelTimedOut": 1,
  "game::GameCancelled": 2,
  "game::GameCreated": 6,
  "game::GameResolved": 3,
  "house::FeeRateUpdated": 3
}
{"objver":2929,"version":"1","fee_rate":500.0,"fees_collected":"27600000"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && . "$SMOKE_DIR/steps-3.5.sh"
0
nodo http://127.0.0.1:19000, chain id bfb80972 = despliegue
typeOrigins: 24 tipos, deployment = cadena
eventos: 27 DuelCreated, 23 DuelActivated, 2 DuelCancelled, 23 DuelResolved
escrito contracts/fixtures/duel-reads.localnet.json (3 + 10 frames crudos)
nodo http://127.0.0.1:19000, chain id bfb80972 = despliegue
typeOrigins: 24 tipos, deployment = cadena
eventos: 27 DuelCreated, 23 DuelActivated, 2 DuelCancelled, 23 DuelResolved
escrito contracts/fixtures/duel-reads.localnet.json (3 + 10 frames crudos)
{"fixture":"reads","cmp_sin_capturedAt":"iguales"}
{"fixture":"reads","corrida1":{"suiCliVersion":"1.86.1-a303423c9359","sdkVersion":"2.37.0","capturedAt":"2026-12-28T23:06:44.949Z"}}
{"fixture":"reads","corrida2":{"suiCliVersion":"1.86.1-a303423c9359","sdkVersion":"2.37.0","capturedAt":"2026-12-28T23:06:45.524Z"}}
nodo http://127.0.0.1:19000, chain id bfb80972 = despliegue
eventos: 27 DuelCreated, 2 DuelCancelled, 23 DuelResolved
simulationErrors: 11 casos
executed: 12 transacciones
escrito contracts/fixtures/duel-tx.localnet.json
nodo http://127.0.0.1:19000, chain id bfb80972 = despliegue
eventos: 27 DuelCreated, 2 DuelCancelled, 23 DuelResolved
simulationErrors: 11 casos
executed: 12 transacciones
escrito contracts/fixtures/duel-tx.localnet.json
{"fixture":"tx","cmp_sin_capturedAt":"iguales"}
{"fixture":"tx","corrida1":{"suiCliVersion":"1.86.1-a303423c9359","sdkVersion":"2.37.0","capturedAt":"2026-12-28T23:06:46.273Z"}}
{"fixture":"tx","corrida2":{"suiCliVersion":"1.86.1-a303423c9359","sdkVersion":"2.37.0","capturedAt":"2026-12-28T23:06:47.180Z"}}
 M contracts/fixtures/duel-reads.localnet.json
 M contracts/fixtures/duel-tx.localnet.json
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && act_as "$B" && cd "$SMOKE_DIR" && FD=$(suic --json object "$DOPEN" | jq -r .prevTx) && jq -nc --arg d "$FD" '{failedDigest: $d}' && suic --json tx-block "$FD" | jq -r '.effects.status.error' > cli.err.txt && jq -r .cliErrorText <repo>/contracts/fixtures/duel-tx.localnet.json > fixture.err.txt && jq -r .cliErrorText <scratchpad>/duel-tx.antes.json > head.err.txt && /usr/bin/grep -c '' cli.err.txt fixture.err.txt head.err.txt && cmp cli.err.txt fixture.err.txt && jq -nc '{cli_tx_block_vs_cliErrorText_nuevo: "iguales"}' ; cat cli.err.txt; cat fixture.err.txt; jq -nc '{texto_de_HEAD: "abajo"}'; cat head.err.txt; cd <repo> && /usr/bin/grep -n 'CLI 1.86' app/scripts/capture-duel-tx.mjs | cut -c1-140
{"failedDigest":"B4TovsJGBg89RXtL1TUqEcHCphenoiQPgfzKE21WWpG1"}
cli.err.txt:1
fixture.err.txt:1
head.err.txt:1
{"cli_tx_block_vs_cliErrorText_nuevo":"iguales"}
MoveAbort(MoveLocation { module: ModuleId { address: dbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd, name: Identifier("duel") }, function: 1, instruction: 16, function_name: Some("cancel") }, 3) in command 0
MoveAbort(MoveLocation { module: ModuleId { address: dbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd, name: Identifier("duel") }, function: 1, instruction: 16, function_name: Some("cancel") }, 3) in command 0
{"texto_de_HEAD":"abajo"}
MoveAbort(MoveLocation { module: ModuleId { address: 6489853afc0e75d90db094919dd6bfc9f41095f6a36d8e9eeb994942bde4bb33, name: Identifier("duel") }, function: 1, instruction: 16, function_name: Some("cancel") }, 3) in command 0
373:// `effects.status.error` que imprime `sui client tx-block <digest> --json` (CLI 1.86). Solo la dirección del paquete.
395:        'SuiGrpcClient.getTransaction({ digest, include: { effects: true, events: true, objectTypes: true } }) de transacciones hechas c
exit=0
$ bash -c cd <SMOKE_DIR> && for g in reads tx; do for k in 1 2; do jq -n --slurpfile h <scratchpad>/duel-$g.antes.json --slurpfile n <SMOKE_DIR>/duel-$g.$k.json --arg grupo duel-$g-corrida$k -f <SMOKE_DIR>/m9.jq > m9.$g.$k.out.json; done; jq -n --slurpfile a m9.$g.1.out.json --slurpfile b m9.$g.2.out.json '($a[0] | del(.grupo)) == ($b[0] | del(.grupo))' ; done; cat m9.reads.1.out.json m9.tx.1.out.json
true
true
{
  "grupo": "duel-reads-corrida1",
  "meta": {
    "claves_head": [
      "capturedAt",
      "method",
      "network",
      "note",
      "sdkVersion",
      "suiCliVersion"
    ],
    "claves_nuevo": [
      "capturedAt",
      "method",
      "network",
      "note",
      "sdkVersion",
      "suiCliVersion"
    ],
    "claves_iguales": true,
    "suiCliVersion_head": "1.86.0-dea419e6261a",
    "suiCliVersion_nuevo": "1.86.1-a303423c9359"
  },
  "claves_de_primer_nivel_iguales": true,
  "forma": {
    "tipos_head": 437,
    "tipos_nuevo": 437,
    "tipos_solo_head": [],
    "tipos_solo_nuevo": [],
    "longitudes_solo_head": [],
    "longitudes_solo_nuevo": []
  },
  "variantes_iguales": true,
  "variantes_head": {
    "objects/cancelledByCreator/json/state/@variant": [
      "Cancelled"
    ],
    "objects/cancelledByInvitee/json/state/@variant": [
      "Cancelled"
    ],
    "objects/pendingInvite/json/state/@variant": [
      "Pending"
    ],
    "objects/pendingOpen/json/state/@variant": [
      "Pending"
    ],
    "objects/resolvedAcceptorWins/json/state/@variant": [
      "Resolved"
    ],
    "objects/resolvedCreatorWins/json/state/@variant": [
      "Resolved"
    ]
  },
  "variantes_nuevo": {
    "objects/cancelledByCreator/json/state/@variant": [
      "Cancelled"
    ],
    "objects/cancelledByInvitee/json/state/@variant": [
      "Cancelled"
    ],
    "objects/pendingInvite/json/state/@variant": [
      "Pending"
    ],
    "objects/pendingOpen/json/state/@variant": [
      "Pending"
    ],
    "objects/resolvedAcceptorWins/json/state/@variant": [
      "Resolved"
    ],
    "objects/resolvedCreatorWins/json/state/@variant": [
      "Resolved"
    ]
  },
  "textos_de_error_iguales": true,
  "textos_de_error_distintos": [],
  "orden_de_eventos_igual": true,
  "orden_de_eventos_distinto_en": [],
  "gasUsed_por_tipo_igual": true,
  "gasUsed_distinto_en": []
}
{
  "grupo": "duel-tx-corrida1",
  "meta": {
    "claves_head": [
      "capturedAt",
      "method",
      "network",
      "note",
      "sdkVersion",
      "suiCliVersion"
    ],
    "claves_nuevo": [
      "capturedAt",
      "method",
      "network",
      "note",
      "sdkVersion",
      "suiCliVersion"
    ],
    "claves_iguales": true,
    "suiCliVersion_head": "1.86.0-dea419e6261a",
    "suiCliVersion_nuevo": "1.86.1-a303423c9359"
  },
  "claves_de_primer_nivel_iguales": true,
  "forma": {
    "tipos_head": 1254,
    "tipos_nuevo": 1254,
    "tipos_solo_head": [],
    "tipos_solo_nuevo": [],
    "longitudes_solo_head": [],
    "longitudes_solo_nuevo": []
  },
  "variantes_iguales": true,
  "variantes_head": null,
  "variantes_nuevo": null,
  "textos_de_error_iguales": true,
  "textos_de_error_distintos": [],
  "orden_de_eventos_igual": true,
  "orden_de_eventos_distinto_en": [],
  "gasUsed_por_tipo_igual": true,
  "gasUsed_distinto_en": []
}
exit=0
$ bash -c cd <repo> && git status --short && cp <scratchpad>/duel-reads.antes.json contracts/fixtures/duel-reads.localnet.json && cp <scratchpad>/duel-tx.antes.json contracts/fixtures/duel-tx.localnet.json && cmp contracts/fixtures/duel-reads.localnet.json <scratchpad>/duel-reads.antes.json && cmp contracts/fixtures/duel-tx.localnet.json <scratchpad>/duel-tx.antes.json && cmp contracts/fixtures/duel-clock.localnet.json <scratchpad>/duel-clock.antes.json && git diff --exit-code -- contracts/fixtures && git status --short | wc -l && for f in duel-reads duel-tx duel-clock; do git show HEAD:contracts/fixtures/$f.localnet.json | cmp - contracts/fixtures/$f.localnet.json; done
 M contracts/fixtures/duel-reads.localnet.json
 M contracts/fixtures/duel-tx.localnet.json
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && . "$SMOKE_DIR/steps-3b1.sh"
662:```move
723:```
728:```diff
763:```
```move
```
```diff
```
38fa6bfea70adf27
60 <SMOKE_DIR>/v3/contracts/sources/testgame.move
<SMOKE_DIR>/v3/contracts:
Move.lock
Move.toml
Published.toml
README.md
deployments
fixtures
scripts
sources
tests

<SMOKE_DIR>/v3/contracts/sources:
coinflip.move
duel.move
game.move
house.move
testgame.move
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && . "$SMOKE_DIR/steps-3b1b.sh"
  34 <SMOKE_DIR>/duel.diff
  34 <SMOKE_DIR>/readme.diff
  68 total
{"duel_diff_vs_README":"cmp sin diferencias"}
--- a/contracts/sources/duel.move
+++ b/contracts/sources/duel.move
@@ -61,6 +61,9 @@
 const DAILY_1_DAY_MS: u64 = 86_400_000; // id 5
 const DAILY_3_DAYS_MS: u64 = 259_200_000; // id 6
 const MAX_TURN_MS: u64 = 604_800_000; // id 7: daily 7 days, the longest plazo
+const SANDBOX_CONTROL_8_ID: u8 = 8;
+const SANDBOX_CONTROL_8_TURN_MS: u64 = 15_000; // id 8 del sandbox
+const SANDBOX_CLAIM_GRACE_MS: u64 = 15_000; // gracia de refund_stalled del sandbox
 
 // Time the rival has to claim by time before `refund_stalled` opens for a single pending player (D13, S-2):
 // 7 days. After it, anyone refunds each player its bet, so a House cut-off can never lock funds in `Active`.
@@ -467,7 +470,7 @@
 entry fun refund_stalled<G>(duel: &mut Duel<G>, ctx: &mut TxContext) {
     let (acceptor, to_move, deadline_ms) = duel.active_state();
     assert!(duel.turn_ms != 0, ENoClock);
-    let stalled_from = if (to_move == BOTH_MASK) deadline_ms else deadline_ms + CLAIM_GRACE_MS;
+    let stalled_from = if (to_move == BOTH_MASK) deadline_ms else deadline_ms + SANDBOX_CLAIM_GRACE_MS;
     assert!(now_ms() >= stalled_from, ENotStalled);
     let creator_refund = duel.stake.split(duel.bet);
     let acceptor_refund = duel.stake.withdraw_all();
@@ -574,9 +577,10 @@
     else if (control == 4) RAPID_60_MIN_MS
     else if (control == 5) DAILY_1_DAY_MS
     else if (control == 6) DAILY_3_DAYS_MS
+    else if (control == 7) MAX_TURN_MS
     else {
-        assert!(control == 7, EBadControl);
-        MAX_TURN_MS
+        assert!(control == SANDBOX_CONTROL_8_ID, EBadControl);
+        SANDBOX_CONTROL_8_TURN_MS
     }
 }
 
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
warning[WC09014]: unused mutable reference '&mut' parameter
   ┌─ ./sources/testgame.move:31:10
   │
31 │     ctx: &mut TxContext,
   │     ---  ^^^^^^^^^^^^^^ Mutable reference is never used mutably, consider switching to an immutable reference '&' instead
   │     │     
   │     For parameters, this can be silenced by prefixing the name with an underscore, e.g. '_ctx'
   │
   = This warning can be suppressed with '#[allow(unused_mut_parameter)]' applied to the 'module' or module member ('const', 'fun', or 'struct')

warning[WC09014]: unused mutable reference '&mut' parameter
   ┌─ ./sources/testgame.move:37:66
   │
37 │ entry fun play(duel: &mut Duel<Testgame>, next_to_move: u8, ctx: &mut TxContext) {
   │                                                             ---  ^^^^^^^^^^^^^^ Mutable reference is never used mutably, consider switching to an immutable reference '&' instead
   │                                                             │     
   │                                                             For parameters, this can be silenced by prefixing the name with an underscore, e.g. '_ctx'
   │
   = This warning can be suppressed with '#[allow(unused_mut_parameter)]' applied to the 'module' or module member ('const', 'fun', or 'struct')

warning[WC09011]: unused constant
   ┌─ ./sources/duel.move:70:7
   │
70 │ const CLAIM_GRACE_MS: u64 = 604_800_000;
   │       ^^^^^^^^^^^^^^ The constant 'CLAIM_GRACE_MS' is never used. Consider removing it.
   │
   = This warning can be suppressed with '#[allow(unused_const)]' applied to the 'module' or module member ('const', 'fun', or 'struct')

exit=0
$ bash -c cd <SMOKE_DIR>/v3/contracts/sources && /usr/bin/grep -nE '^(public |entry |public\(package\) )?(fun|struct)|^module|^use|has drop' testgame.move
2:// Mismo molde que `coinflip`: witness `has drop` sin constructor publico, entry sin `public` para el camino de
4:module battleship::testgame;
6:use battleship::duel::{Self, Duel, Collected};
7:use battleship::house::House;
8:use sui::coin::Coin;
9:use sui::sui::SUI;
12:public struct Testgame has drop {}
15:entry fun create(
26:entry fun accept(
37:entry fun play(duel: &mut Duel<Testgame>, next_to_move: u8, ctx: &mut TxContext) {
42:entry fun settle(
53:public fun collect_part(duel: &mut Duel<Testgame>, house: &mut House, ctx: &TxContext): Collected {
58:public fun pay_part(duel: &mut Duel<Testgame>, c: Collected, winner_index: u8, ctx: &mut TxContext) {
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && suic test-upgrade --help | head -40; cat "$SMOKE_DIR/Pub.v1.repo.toml" | /usr/bin/grep -c '' ; /usr/bin/grep -nE '^(source|published-at|version|toolchain-version|build-env|chain-id|original-id|upgrade-capability)|\[' "$SMOKE_DIR/Pub.v1.repo.toml" | sed -E 's/0x[0-9a-f]{64}/<ID>/' | cut -c1-120
Arguments related to what to do to a transaction after it has been built

Usage: sui-v1.86.1 client test-upgrade [OPTIONS] [package_path]

Arguments:
  [package_path]
          Path to directory containing a Move package
          
          [default: .]

Options:
  -c, --upgrade-capability <UPGRADE_CAPABILITY>
          ID of the upgrade capability for the package being upgraded

      --test
          Compile in 'test' mode and include the code in the 'tests' directory

      --doc
          Generate documentation for packages

      --disassemble
          Save disassembly for generated bytecode along with bytecode maps (source maps for
          disassembled bytecode)

      --install-dir <INSTALL_DIR>
          Installation directory for compiled artifacts. Defaults to current directory

      --force
          Force recompilation of all packages

      --allow-dirty
          Allow building, even if some cached git dependencies in `~/.move` are modified

      --default-move-flavor <DEFAULT_FLAVOR>
          Default flavor for move compilation, if not specified in the package's config

      --default-move-edition <DEFAULT_EDITION>
          Default edition for move compilation, if not specified in the package's config

      --silence-warnings
15
5:build-env = "testnet"
6:chain-id = "bfb80972"
8:[[published]]
9:source = { local = "<repo>/contracts" }
10:published-at = "<ID>"
11:original-id = "<ID>"
12:version = 2
13:toolchain-version = "1.86.1"
15:upgrade-capability = "<ID>"
exit=0
$ bash -c cd <SMOKE_DIR> && test ! -e localnet.antes.json && cp <repo>/contracts/deployments/localnet.json localnet.antes.json && test ! -e Pub.v3.toml && cp Pub.v1.repo.toml Pub.v3.toml && sha256sum localnet.antes.json | cut -c1-16 && /usr/bin/grep -c 'toolchain-version = "1.86.1"' Pub.v3.toml && /usr/bin/grep -c 'version = 2' Pub.v3.toml
19f6f4a9405a92a9
1
1
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3b2.sh"
{"dry_run_exit":0}
6386 <SMOKE_DIR>/v3-dry.json
2750 <SMOKE_DIR>/v3-dry.err.txt
9136 total
["balanceChanges","effects","events","executionErrorSource","input","objectChanges"]
{"status":{"status":"success"},"gas":{"computationCost":"1071000000","storageCost":"93989200","storageRebate":"1633837","nonRefundableStorageFee":"163"}}
0
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3b2b.sh"
{"upgrade_real_exit":0}
7122 <SMOKE_DIR>/v3-upgrade.json
2750 <SMOKE_DIR>/v3-upgrade.err.txt
9872 total
["balanceChanges","checkpoint","digest","effects","objectChanges","timestampMs","transaction"]
{"digest":"BHN429M5sE9skZcBA5Gg3bu2Rns7iNMShzBiUjd5dpxy","status":{"status":"success"},"gas":{"computationCost":"1071000000","storageCost":"93989200","storageRebate":"2621738","nonRefundableStorageFee":"262"}}
0
exit=0
$ bash -c export SP_ANTES=<scratchpad>; . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3b2c.sh"
{"packageId":"0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f","version":"3","modules":["coinflip","duel","game","house","testgame"]}
{"mutated":2,"published":1}
{"E_dry_run":1163355363,"R_neto_real":1162367462,"B_presupuesto":1164355363,"B_menos_E":1000000,"precio":"1000","pagos":1,"computationCost_real":"1071000000","P_esperado_5_modulos_mas_2_deps":1070000000,"computationCost_menos_1M_menos_P":0}
["MoveCall","Upgrade","MoveCall"]
jq: error (at v3-upgrade.json:245): Cannot index array with string "modules"
{"objver":2719,"version":"3","policy":0.0,"package_es_PK3":true}
1
1
1
1
25
[1,13,11]
[{"module":"testgame","name":"Testgame"}]
{
  "del_json_en_la_cadena": 24,
  "del_json": 24,
  "solo_en_la_cadena": [
    {
      "module": "testgame",
      "name": "Testgame",
      "definingId": "0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f"
    }
  ]
}
{"objver":2918,"version":"1","fee_rate":500.0,"fees_collected":"25600000","min_bet":"1000000","max_bet":"50000000000"}
{"localnet_json_vs_antes":"cmp sin diferencias"}
{"move_lock_published_testnet_vs_antes":"cmp sin diferencias"}
0
{"git_diff_exit_code":0}
exit=0
$ bash -c cd <SMOKE_DIR> && jq -c '.transaction.data.transaction.transactions[1].Upgrade | type, length, (.[0] | type), (.[0] | length)' v3-upgrade.json; jq -c '.transaction.data.transaction.transactions[1].Upgrade[0] | length' v3-upgrade.json; jq -c '.transaction.data.transaction.transactions[1].Upgrade[1] | length' v3-upgrade.json; jq -c '.objectChanges[] | select(.type=="published") | (.modules | length)' v3-upgrade.json
"array"
3
"array"
2
2
66
5
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && cd "$SMOKE_DIR/probe" && "$NODE" waitfor.mjs "$RPC_URL" && jq -c '.executed | keys' <scratchpad>/duel-clock.antes.json | cut -c1-900
{"limitMs":null,"observedMs":1798499518862,"checkpointHeight":"8970","diffMs":null,"polls":0}
["activate","cancelUnknownTypeArgumentExecuted","claimBothPendingExecuted","claimNotExpiredExecuted","claimTimeoutByThirdParty","collectAndPay","recordMove","refundStalledBothPending","refundStalledOnePendingAfterGrace"]
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3b3.sh"
{"objver":2918,"fee_rate":500.0,"fees_collected":"25600000"}
{"n":"c2-create","digest":"2fChuEGwG1dHXwV8wae5pKYuP61zyffarC1pUEsv8YE3","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499568834","cp":"9201"}
{"n":"c2-accept","digest":"7ahx3TXHibezzeJTCBzxN1DFfEtn9wHZ1GipRiDTRat5","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3708800","storageRebate":"3396860","nonRefundableStorageFee":"340"},"events":["duel::DuelActivated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499575853","cp":"9234"}
{"type":"duel::DuelActivated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","pj":{"acceptor":"B","bet":"10000000","creator":"A","deadline_ms":"1798499590699","duel_id":"0x4aa3280e02a70ab6f5b60d7f5c11ca80a7fd81a4a6c73590863955770e9e601d","to_move":2.0,"turn_ms":"15000"}}
{"c2_deadline_ms":"1798499590699"}
{"limitMs":1798499590699,"observedMs":1798499590776,"checkpointHeight":"9302","diffMs":77,"polls":25}
{"n":"c2-claim","digest":"GQCnWx6KbxNzWBAPqFwuNH9FLedfjK1WFdxCAsXmYiq7","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"5235876","nonRefundableStorageFee":"524"},"events":["duel::DuelTimedOut<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499595592","cp":"9324"}
{"type":"duel::DuelTimedOut<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","pj":{"acceptor":"B","claimed_by":"C","creator":"A","duel_id":"0x4aa3280e02a70ab6f5b60d7f5c11ca80a7fd81a4a6c73590863955770e9e601d","fee":"1000000","payout":"19000000","pot":"20000000","winner":"A"}}
[{"who":"A","amount":"19000000"},{"who":"C","amount":"-2163324"}]
{"c2_deadline_ms":"1798499590699","ts_del_claim_ms":"1798499595592","margen_ms":4893}
{"duel":"C2D","state":{"@variant":"TimedOut","acceptor":"B","winner":"A"},"stake":"0"}
{"objver":2921,"fee_rate":500.0,"fees_collected":"26600000"}
{"n":"c4-create","digest":"F6NGEZogpT3UXG9KCjpvuJ7gA6CcQMcM8VUbh2VKHCXi","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499606688","cp":"9374"}
{"n":"c4-accept","digest":"QjVwuTRpQBLGWKdMiS3yN67wU1pygyr2qTjMirmctmB","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3708800","storageRebate":"3396860","nonRefundableStorageFee":"340"},"events":["duel::DuelActivated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499613296","cp":"9405"}
{"type":"duel::DuelActivated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","pj":{"acceptor":"B","bet":"10000000","creator":"A","deadline_ms":"1798499628193","duel_id":"0x1e9dd2ce39ed51b6e7e87ac38432ca68cca48be2c7db154df9c308739cf5923a","to_move":1.0,"turn_ms":"15000"}}
{"c4_deadline_ms":"1798499628193","c4_stalled_from_ms":1798499643193}
{"limitMs":1798499629193,"observedMs":1798499629457,"checkpointHeight":"9480","diffMs":264,"polls":28}
{"c4_dry_run_prematuro_exit":0}
Dry run completed, execution status: failure due to MoveAbort(MoveLocation { module: ModuleId { address: 12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f, name: Identifier("duel") }, function: 9, instruction: 42, function_name: Some("refund_stalled") }, 23) in command 0
╭─────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Dry Run Transaction Data                                                                        │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Sender: C                      │
│ Gas Owner: C                   │
│ Gas Budget: 50000000000000 MIST                                                                 │
│ Gas Price: 1000 MIST                                                                            │
│ Gas Payment:                                                                                    │
│  ┌──                                                                                            │
│  │ ID: 0x0928f996e5dd22163a5a8380f2557993640389bb5babb12ae36304959230b3aa                       │
│  │ Version: 2921                                                                                │
│  │ Digest: 3kivjAo9hpV74epHDiQ5q1Q9oFWj1RnW7ZiTaCACwSVh                                         │
│  └──                                                                                            │
│                                                                                                 │
│ Transaction Kind: Programmable                                                                  │
│ ╭─────────────────────────────────────────────────────────────────────────────────────────────╮ │
│ │ Input Objects                                                                               │ │
│ ├─────────────────────────────────────────────────────────────────────────────────────────────┤ │
│ │ 0   Shared Object    ID: 0x1e9dd2ce39ed51b6e7e87ac38432ca68cca48be2c7db154df9c308739cf5923a │ │
│ ╰─────────────────────────────────────────────────────────────────────────────────────────────╯ │
│ ╭─────────────────────────────────────────────────────────────────────────────────────────────╮ │
│ │ Commands                                                                                    │ │
│ ├─────────────────────────────────────────────────────────────────────────────────────────────┤ │
│ │ 0  MoveCall:                                                                                │ │
│ │  ┌                                                                                          │ │
│ │  │ Function:  refund_stalled                                                                │ │
│ │  │ Module:    duel                                                                          │ │
│ │  │ Package:   0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f            │ │
│ │  │ Type Arguments:                                                                          │ │
│ │  │   0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame │ │
│ │  │ Arguments:                                                                               │ │
│ │  │   Input  0                                                                               │ │
│ │  └                                                                                          │ │
│ ╰─────────────────────────────────────────────────────────────────────────────────────────────╯ │
│                                                                                                 │
╰─────────────────────────────────────────────────────────────────────────────────────────────────╯
╭─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Effects                                                                                                                                                                                                                                                         │
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Digest: 6zXGSvKkfiLtE38BhWs24AFivvF8xsZnMAg5cy733Vhy                                                                                                                                                                                                                        │
│ Status: Failure { error: "MoveAbort(MoveLocation { module: ModuleId { address: 12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f, name: Identifier(\"duel\") }, function: 9, instruction: 42, function_name: Some(\"refund_stalled\") }, 23) in command 0" } │
│ Executed Epoch: 0                                                                                                                                                                                                                                                           │
│ Mutated Objects:                                                                                                                                                                                                                                                            │
│  ┌──                                                                                                                                                                                                                                                                        │
│  │ ID: 0x0928f996e5dd22163a5a8380f2557993640389bb5babb12ae36304959230b3aa                                                                                                                                                                                                   │
│  │ Owner: Account Address ( C )                                                                                                                                                                            │
│  │ Version: 2924                                                                                                                                                                                                                                                            │
│  │ Digest: 9A6hgo5HFqAppg8PkH5KRqRNu67DKH12JQZG3MVWRGNT                                                                                                                                                                                                                     │
│  └──                                                                                                                                                                                                                                                                        │
│  ┌──                                                                                                                                                                                                                                                                        │
│  │ ID: 0x1e9dd2ce39ed51b6e7e87ac38432ca68cca48be2c7db154df9c308739cf5923a                                                                                                                                                                                                   │
│  │ Owner: Shared( 2922 )                                                                                                                                                                                                                                                    │
│  │ Version: 2924                                                                                                                                                                                                                                                            │
│  │ Digest: GkkwX6QyJbhtv5CfYEfAmQQuVRbee2VUcTW7z7vFj3gX                                                                                                                                                                                                                     │
│  └──                                                                                                                                                                                                                                                                        │
│ Shared Objects:                                                                                                                                                                                                                                                             │
│  ┌──                                                                                                                                                                                                                                                                        │
│  │ ID: 0x1e9dd2ce39ed51b6e7e87ac38432ca68cca48be2c7db154df9c308739cf5923a                                                                                                                                                                                                   │
│  │ Version: 2923                                                                                                                                                                                                                                                            │
│  │ Digest: BNkwEuWtPzXbdKeoKD4dr62M21d2eGMVc1xhHvTeVTW7                                                                                                                                                                                                                     │
│  └──                                                                                                                                                                                                                                                                        │
│  ┌──                                                                                                                                                                                                                                                                        │
│  │ ID: 0x0000000000000000000000000000000000000000000000000000000000000006                                                                                                                                                                                                   │
│  │ Version: 37030                                                                                                                                                                                                                                                           │
│  │ Digest: FzANEx5m9pb29Q1JSA9miUkETCVpTgHwnbPvk8T57KeR                                                                                                                                                                                                                     │
│  └──                                                                                                                                                                                                                                                                        │
│ Gas Object:                                                                                                                                                                                                                                                                 │
│  ┌──                                                                                                                                                                                                                                                                        │
│  │ ID: 0x0928f996e5dd22163a5a8380f2557993640389bb5babb12ae36304959230b3aa                                                                                                                                                                                                   │
│  │ Owner: Account Address ( C )                                                                                                                                                                            │
│  │ Version: 2924                                                                                                                                                                                                                                                            │
│  │ Digest: 9A6hgo5HFqAppg8PkH5KRqRNu67DKH12JQZG3MVWRGNT                                                                                                                                                                                                                     │
│  └──                                                                                                                                                                                                                                                                        │
│ Gas Cost Summary:                                                                                                                                                                                                                                                           │
│    Storage Cost: 3708800 MIST                                                                                                                                                                                                                                               │
│    Computation Cost: 1000000 MIST                                                                                                                                                                                                                                           │
│    Storage Rebate: 3708429 MIST                                                                                                                                                                                                                                             │
│    Non-refundable Storage Fee: 371 MIST                                                                                                                                                                                                                                     │
╰─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭─────────────────────────────╮
│ No transaction block events │
╰─────────────────────────────╯
╭────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Object Changes                                                                                                                                                                         │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Mutated Objects:                                                                                                                                                                       │
│  ┌──                                                                                                                                                                                   │
│  │ ObjectID: 0x0928f996e5dd22163a5a8380f2557993640389bb5babb12ae36304959230b3aa                                                                                                        │
│  │ Sender: C                                                                                                          │
│  │ Owner: Account Address ( C )                                                                                       │
│  │ ObjectType: 0x2::coin::Coin<0x2::sui::SUI>                                                                                                                                          │
│  │ Version: 2924                                                                                                                                                                       │
│  │ Digest: 9A6hgo5HFqAppg8PkH5KRqRNu67DKH12JQZG3MVWRGNT                                                                                                                                │
│  └──                                                                                                                                                                                   │
│  ┌──                                                                                                                                                                                   │
│  │ ObjectID: 0x1e9dd2ce39ed51b6e7e87ac38432ca68cca48be2c7db154df9c308739cf5923a                                                                                                        │
│  │ Sender: C                                                                                                          │
│  │ Owner: Shared( 2922 )                                                                                                                                                               │
│  │ ObjectType: 0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::duel::Duel<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>  │
│  │ Version: 2924                                                                                                                                                                       │
│  │ Digest: GkkwX6QyJbhtv5CfYEfAmQQuVRbee2VUcTW7z7vFj3gX                                                                                                                                │
│  └──                                                                                                                                                                                   │
╰────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Balance Changes                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ┌──                                                                                              │
│  │ Owner: Account Address ( C )  │
│  │ CoinType: 0x2::sui::SUI                                                                        │
│  │ Amount: -1000371                                                                               │
│  └──                                                                                              │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯
Dry run completed, execution status: failure due to MoveAbort(MoveLocation { module: ModuleId { address: 12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f, name: Identifier("duel") }, function: 9, instruction: 42, function_name: Some("refund_stalled") }, 23) in command 0
Estimated gas cost (includes a small buffer): 2000371 MIST
Execution error: MoveAbort(MoveLocation { module: ModuleId { address: 12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f, name: Identifier("duel") }, function: 9, instruction: 42, function_name: Some("refund_stalled") }, 23)


{"limitMs":null,"observedMs":1798499633323,"checkpointHeight":"9498","diffMs":null,"polls":0}
{"limitMs":1798499643193,"observedMs":1798499643238,"checkpointHeight":"9544","diffMs":45,"polls":19}
{"n":"c4-refund","digest":"54nexw6tZpy8v685U12Uy4QPz3qLSZCmjzUCq8qqTmiE","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"5616400","storageRebate":"3708429","nonRefundableStorageFee":"371"},"events":["duel::DuelExpired<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499647556","cp":"9564"}
{"type":"duel::DuelExpired<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","pj":{"acceptor":"B","creator":"A","duel_id":"0x1e9dd2ce39ed51b6e7e87ac38432ca68cca48be2c7db154df9c308739cf5923a","refund_each":"10000000"}}
[{"who":"A","amount":"10000000"},{"who":"B","amount":"10000000"},{"who":"C","amount":"-2907971"}]
{"c4_stalled_from_ms":1798499643193,"ts_del_refund_ms":"1798499647556","margen_ms":4363}
{"duel":"C4D","state":{"@variant":"Expired","acceptor":"B"},"stake":"0"}
{"objver":2921,"fee_rate":500.0,"fees_collected":"26600000"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/lib.sh" && smoke_guard && . "$SMOKE_DIR/steps-3b4.sh"
{"n":"d1-create","digest":"2NtbrqbLtc9N7i1j7U1Fh4N3cqH3gha9wee5EfmhD2N1","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499701110","cp":"9793"}
{"n":"d1-accept","digest":"DS4pP7fMkECZrGgRGmhTDHwDeMutGoPhJLWtui1sMpSs","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3708800","storageRebate":"3396860","nonRefundableStorageFee":"340"},"events":["duel::DuelActivated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499712285","cp":"9835"}
{"type":"duel::DuelActivated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","pj":{"acceptor":"B","bet":"10000000","creator":"A","deadline_ms":"1799104512182","duel_id":"0x3360acb7b62aca8f12cb795e40a04a4ffdc42e74c1a9a887e5106351e18c4f34","to_move":1.0,"turn_ms":"604800000"}}
{"n":"d2-create","digest":"CmAEHVtFguV119xAp3P3L7tzFRHPEkTCP216dGJgeCF8","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"3397200","storageRebate":"987901","nonRefundableStorageFee":"99"},"events":["duel::DuelCreated<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499722538","cp":"9875"}
{"duel":"D1","state":{"@variant":"Active","acceptor":"B","deadline_ms":"1799104512182","to_move":1.0},"stake":"20000000","bet":"10000000","fee_rate":500.0,"ver":2924}
{"duel":"D2","state":{"@variant":"Pending"},"stake":"10000000","bet":"10000000","fee_rate":500.0,"ver":2925}
{"objver":2921,"fee_rate":500.0,"fees_collected":"26600000"}
{"moneda_B_antes_de_AT1":"29999999606335322"}
{"at1_exit_de_la_cli":1}
{"n":"at1","digest":"FfVQD7dX96kSvdoiJ8YfuY6bEXXDdG87A5jKRD5N7jKF","status":{"status":"failure","error":"CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1"},"gas":{"computationCost":"1000000","storageCost":"5236400","storageRebate":"5235876","nonRefundableStorageFee":"524"},"events":[],"ts":"1798499743542","cp":"9964"}
{"duel":"D1","state":{"@variant":"Active","acceptor":"B","deadline_ms":"1799104512182","to_move":1.0},"stake":"20000000","bet":"10000000","fee_rate":500.0,"ver":2926}
{"at2_exit_de_la_cli":1}
{"n":"at2","digest":"8isGcHZuBsLFzqy8iBvgPS42pHmYbd2peUvwqW7XSmhS","status":{"status":"failure","error":"CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1"},"gas":{"computationCost":"1000000","storageCost":"5236400","storageRebate":"5235876","nonRefundableStorageFee":"524"},"events":[],"ts":"1798499754211","cp":"10007"}
{"duel":"D1","state":{"@variant":"Active","acceptor":"B","deadline_ms":"1799104512182","to_move":1.0},"stake":"20000000","bet":"10000000","fee_rate":500.0,"ver":2927}
{"at3_dry_run_exit":0}
Dry run completed, execution status: failure due to CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1
╭─────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Dry Run Transaction Data                                                                        │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Sender: B                      │
│ Gas Owner: B                   │
│ Gas Budget: 50000000 MIST                                                                       │
│ Gas Price: 1000 MIST                                                                            │
│ Gas Payment:                                                                                    │
│  ┌──                                                                                            │
│  │ ID: 0x38c41d01b279c82fc7d64dd35176de08bc9afd374a50835bd704f7c185532fea                       │
│  │ Version: 2927                                                                                │
│  │ Digest: Ak36KwqNRvtMTYj2iDkjZM7ByPrtqhHWzJS9oHXRW1ME                                         │
│  └──                                                                                            │
│                                                                                                 │
│ Transaction Kind: Programmable                                                                  │
│ ╭─────────────────────────────────────────────────────────────────────────────────────────────╮ │
│ │ Input Objects                                                                               │ │
│ ├─────────────────────────────────────────────────────────────────────────────────────────────┤ │
│ │ 0   Shared Object    ID: 0x3360acb7b62aca8f12cb795e40a04a4ffdc42e74c1a9a887e5106351e18c4f34 │ │
│ │ 1   Shared Object    ID: 0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985 │ │
│ │ 2   Pure Arg: [0]                                                                           │ │
│ ╰─────────────────────────────────────────────────────────────────────────────────────────────╯ │
│ ╭─────────────────────────────────────────────────────────────────────────────────────────────╮ │
│ │ Commands                                                                                    │ │
│ ├─────────────────────────────────────────────────────────────────────────────────────────────┤ │
│ │ 0  MoveCall:                                                                                │ │
│ │  ┌                                                                                          │ │
│ │  │ Function:  collect_part                                                                  │ │
│ │  │ Module:    testgame                                                                      │ │
│ │  │ Package:   0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f            │ │
│ │  │ Arguments:                                                                               │ │
│ │  │   Input  0                                                                               │ │
│ │  │   Input  1                                                                               │ │
│ │  └                                                                                          │ │
│ │                                                                                             │ │
│ │ 1  MoveCall:                                                                                │ │
│ │  ┌                                                                                          │ │
│ │  │ Function:  cancel                                                                        │ │
│ │  │ Module:    duel                                                                          │ │
│ │  │ Package:   0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f            │ │
│ │  │ Type Arguments:                                                                          │ │
│ │  │   0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame │ │
│ │  │ Arguments:                                                                               │ │
│ │  │   Input  0                                                                               │ │
│ │  └                                                                                          │ │
│ │                                                                                             │ │
│ │ 2  MoveCall:                                                                                │ │
│ │  ┌                                                                                          │ │
│ │  │ Function:  pay_part                                                                      │ │
│ │  │ Module:    testgame                                                                      │ │
│ │  │ Package:   0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f            │ │
│ │  │ Arguments:                                                                               │ │
│ │  │   Input  0                                                                               │ │
│ │  │   Result 0                                                                               │ │
│ │  │   Input  2                                                                               │ │
│ │  └                                                                                          │ │
│ ╰─────────────────────────────────────────────────────────────────────────────────────────────╯ │
│                                                                                                 │
╰─────────────────────────────────────────────────────────────────────────────────────────────────╯
╭────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Transaction Effects                                                                                                        │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Digest: 98cEYjnVuFtZ5NsHJjrparo3LaUSJ6QmxUYxyo4HhBnu                                                                       │
│ Status: Failure { error: "CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1" } │
│ Executed Epoch: 0                                                                                                          │
│ Mutated Objects:                                                                                                           │
│  ┌──                                                                                                                       │
│  │ ID: 0x3360acb7b62aca8f12cb795e40a04a4ffdc42e74c1a9a887e5106351e18c4f34                                                  │
│  │ Owner: Shared( 2923 )                                                                                                   │
│  │ Version: 2928                                                                                                           │
│  │ Digest: 7a7v5YbqZ3NBcHYiKHPyuN417v5mXn4DrFYEhmKSxKYo                                                                    │
│  └──                                                                                                                       │
│  ┌──                                                                                                                       │
│  │ ID: 0x38c41d01b279c82fc7d64dd35176de08bc9afd374a50835bd704f7c185532fea                                                  │
│  │ Owner: Account Address ( B )                           │
│  │ Version: 2928                                                                                                           │
│  │ Digest: 5P2AEiJadnPx76KjYPkmLnahA6v7LVg9WmmVPEzqsZ6c                                                                    │
│  └──                                                                                                                       │
│  ┌──                                                                                                                       │
│  │ ID: 0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985                                                  │
│  │ Owner: Shared( 2 )                                                                                                      │
│  │ Version: 2928                                                                                                           │
│  │ Digest: BpU6wczKfGu9We93FyeWNrX6mzSphDPTsZEL3JMCRJMd                                                                    │
│  └──                                                                                                                       │
│ Shared Objects:                                                                                                            │
│  ┌──                                                                                                                       │
│  │ ID: 0x3360acb7b62aca8f12cb795e40a04a4ffdc42e74c1a9a887e5106351e18c4f34                                                  │
│  │ Version: 2927                                                                                                           │
│  │ Digest: Acd99o2FBHRDPFsKtZUAUxsmDx2yxkhCoeoz4u223LLS                                                                    │
│  └──                                                                                                                       │
│  ┌──                                                                                                                       │
│  │ ID: 0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985                                                  │
│  │ Version: 2927                                                                                                           │
│  │ Digest: HGxEVKpdVG94aroHiLC33h9Yz98FzedneAGbSv7HamBD                                                                    │
│  └──                                                                                                                       │
│ Gas Object:                                                                                                                │
│  ┌──                                                                                                                       │
│  │ ID: 0x38c41d01b279c82fc7d64dd35176de08bc9afd374a50835bd704f7c185532fea                                                  │
│  │ Owner: Account Address ( B )                           │
│  │ Version: 2928                                                                                                           │
│  │ Digest: 5P2AEiJadnPx76KjYPkmLnahA6v7LVg9WmmVPEzqsZ6c                                                                    │
│  └──                                                                                                                       │
│ Gas Cost Summary:                                                                                                          │
│    Storage Cost: 5236400 MIST                                                                                              │
│    Computation Cost: 1000000 MIST                                                                                          │
│    Storage Rebate: 5235876 MIST                                                                                            │
│    Non-refundable Storage Fee: 524 MIST                                                                                    │
╰────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭─────────────────────────────╮
│ No transaction block events │
╰─────────────────────────────╯
╭────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Object Changes                                                                                                                                                                         │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ Mutated Objects:                                                                                                                                                                       │
│  ┌──                                                                                                                                                                                   │
│  │ ObjectID: 0x3360acb7b62aca8f12cb795e40a04a4ffdc42e74c1a9a887e5106351e18c4f34                                                                                                        │
│  │ Sender: B                                                                                                          │
│  │ Owner: Shared( 2923 )                                                                                                                                                               │
│  │ ObjectType: 0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd::duel::Duel<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>  │
│  │ Version: 2928                                                                                                                                                                       │
│  │ Digest: 7a7v5YbqZ3NBcHYiKHPyuN417v5mXn4DrFYEhmKSxKYo                                                                                                                                │
│  └──                                                                                                                                                                                   │
│  ┌──                                                                                                                                                                                   │
│  │ ObjectID: 0x38c41d01b279c82fc7d64dd35176de08bc9afd374a50835bd704f7c185532fea                                                                                                        │
│  │ Sender: B                                                                                                          │
│  │ Owner: Account Address ( B )                                                                                       │
│  │ ObjectType: 0x2::coin::Coin<0x2::sui::SUI>                                                                                                                                          │
│  │ Version: 2928                                                                                                                                                                       │
│  │ Digest: 5P2AEiJadnPx76KjYPkmLnahA6v7LVg9WmmVPEzqsZ6c                                                                                                                                │
│  └──                                                                                                                                                                                   │
│  ┌──                                                                                                                                                                                   │
│  │ ObjectID: 0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985                                                                                                        │
│  │ Sender: B                                                                                                          │
│  │ Owner: Shared( 2 )                                                                                                                                                                  │
│  │ ObjectType: 0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b::house::House                                                                                        │
│  │ Version: 2928                                                                                                                                                                       │
│  │ Digest: BpU6wczKfGu9We93FyeWNrX6mzSphDPTsZEL3JMCRJMd                                                                                                                                │
│  └──                                                                                                                                                                                   │
╰────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╯
╭───────────────────────────────────────────────────────────────────────────────────────────────────╮
│ Balance Changes                                                                                   │
├───────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ┌──                                                                                              │
│  │ Owner: Account Address ( B )  │
│  │ CoinType: 0x2::sui::SUI                                                                        │
│  │ Amount: -1000524                                                                               │
│  └──                                                                                              │
╰───────────────────────────────────────────────────────────────────────────────────────────────────╯
Dry run completed, execution status: failure due to CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1
Estimated gas cost (includes a small buffer): 2000524 MIST
Execution error: CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction }


{"at3_exit_de_la_cli":1}
{"n":"at3","digest":"98cEYjnVuFtZ5NsHJjrparo3LaUSJ6QmxUYxyo4HhBnu","status":{"status":"failure","error":"CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1"},"gas":{"computationCost":"1000000","storageCost":"5236400","storageRebate":"5235876","nonRefundableStorageFee":"524"},"events":[],"ts":"1798499769715","cp":"10073"}
{"duel":"D1","state":{"@variant":"Active","acceptor":"B","deadline_ms":"1799104512182","to_move":1.0},"stake":"20000000","bet":"10000000","fee_rate":500.0,"ver":2928}
{"objver":2928,"fee_rate":500.0,"fees_collected":"26600000"}
{"tx":"at1","error":"CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1","comandos":["MoveCall","MoveCall","MoveCall"],"eventos":0,"budget":"50000000"}
{"tx":"at2","error":"CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1","comandos":["MoveCall","MoveCall","MoveCall"],"eventos":0,"budget":"50000000"}
{"tx":"at3","error":"CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1","comandos":["MoveCall","MoveCall","MoveCall"],"eventos":0,"budget":"50000000"}
{"moneda_B_antes_de_AT1":"29999999606335322","moneda_B_despues_de_AT3":"29999999603333750"}
{"ct1_exit_de_la_cli":0}
{"n":"ct1","digest":"J82SVMUz4tWf6WyBrxNsPwAWogjojTTPk6zpXfTFkGgw","status":{"status":"success"},"gas":{"computationCost":"1000000","storageCost":"9796400","storageRebate":"7644835","nonRefundableStorageFee":"765"},"events":["duel::DuelCancelled<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","duel::DuelResolved<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>"],"ts":"1798499782882","cp":"10133"}
{"type":"duel::DuelCancelled<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","pj":{"cancelled_by":"B","creator":"B","duel_id":"0xc34bced0877bf617f83ab90b74e23997e7420b09ce24e4cba2c4354c8a36036d","refund":"10000000"}}
{"type":"duel::DuelResolved<0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f::testgame::Testgame>","pj":{"acceptor":"B","creator":"A","duel_id":"0x3360acb7b62aca8f12cb795e40a04a4ffdc42e74c1a9a887e5106351e18c4f34","fee":"1000000","payout":"19000000","pot":"20000000","winner":"A"}}
[{"who":"A","amount":"19000000"},{"who":"B","amount":"6848435"}]
{"duel":"D1","state":{"@variant":"Resolved","acceptor":"B","winner":"A"},"stake":"0","bet":"10000000","fee_rate":500.0,"ver":2929}
{"duel":"D2","state":{"@variant":"Cancelled"},"stake":"0","bet":"10000000","fee_rate":500.0,"ver":2929}
{"objver":2929,"fee_rate":500.0,"fees_collected":"27600000"}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && . "$SMOKE_DIR/steps-3b7.sh"
{"tipo":"claimTimeoutByThirdParty","tx":"c2-claim","nuevo":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"5235876","nonRefundableStorageFee":"524"},"head":{"computationCost":"1000000","storageCost":"6399200","storageRebate":"5235876","nonRefundableStorageFee":"524"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"refundStalledOnePendingAfterGrace","tx":"c4-refund","nuevo":{"computationCost":"1000000","storageCost":"5616400","storageRebate":"3708429","nonRefundableStorageFee":"371"},"head":{"computationCost":"1000000","storageCost":"5616400","storageRebate":"3708429","nonRefundableStorageFee":"371"},"igual_computo_y_storage":true,"igual_rebate":true}
{"tipo":"activate","tx":"c2-accept","nuevo":{"computationCost":"1000000","storageCost":"3708800","storageRebate":"3396860","nonRefundableStorageFee":"340"},"head":{"computationCost":"1000000","storageCost":"3708800","storageRebate":"3396860","nonRefundableStorageFee":"340"},"igual_computo_y_storage":true,"igual_rebate":true}
{"gasUsed_AT1":{"computationCost":"1000000","storageCost":"5236400","storageRebate":"5235876","nonRefundableStorageFee":"524"},"gasUsed_AT2":{"computationCost":"1000000","storageCost":"5236400","storageRebate":"5235876","nonRefundableStorageFee":"524"},"gasUsed_AT3":{"computationCost":"1000000","storageCost":"5236400","storageRebate":"5235876","nonRefundableStorageFee":"524"},"iguales_los_tres":true}
{"control_anti_fuga":"3b.7"}
0
0
{"git_diff_exit_code_sources_tests":0}
0
0
localnet.json
testnet.json
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && P=$(cat "$SMOKE_DIR/sui.pid") && jq -nc --arg p "$P" '{pid_de_sui_start_propio: $p}' && ls -l /proc/$P/exe | sed -E 's#.*-> ##' | sed -E 's#/home/[^/]+/#<HOME real>/#' && kill "$P" && jq -nc '{kill_enviado: true}'
{"pid_de_sui_start_propio":"2322529"}
<HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1
{"kill_enviado":true}
exit=0
$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && . "$SMOKE_DIR/steps-3.8.sh"
{"kill_0_exit_distinto_de_0":true,"kill_0_exit":1}
0
2
<SMOKE_DIR>/ss9000-despues-147-3.txt <scratchpad>/ss9000-antes-147-3.txt differ: byte 10, line 1
{"localnet_json_movido":true}
testnet.json
0
{"git_diff_exit_code":0}
{"sin_pubfiles_en_contracts":true}
0
0
ebeefc126abc1ca4c82e01c2c459e79e92cf904e
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
1
1
ef12fd09615f
229136	<HOME real>/.move
exit=0
$ bash -c ss -ltn | /usr/bin/grep -E ':9000 ' | diff - <scratchpad>/ss9000-antes-147-3.txt && jq -nc '{puerto_9000_ajeno_diff_vs_linea_base: "sin diferencias (2 lineas de escucha)"}'; ss -ltn | /usr/bin/grep -c ':19000 '; ps -eo pid,args | /usr/bin/grep -c '[s]ui-v1.86'; ps -eo pid,args | /usr/bin/grep -c '[s]ui-v1.83'
{"puerto_9000_ajeno_diff_vs_linea_base":"sin diferencias (2 lineas de escucha)"}
0
0
0
exit=1
$ bash -c /usr/bin/grep -o 'Terminated\|exited with code [0-9]*' <ruta de la salida de la tarea en segundo plano del arnés>
Terminated
exited with code 143
exit=0
$ bash -c cd <SMOKE_DIR>/tx && for n in cf-DA2-create cf-DA2-accept cf-DA3-create cf-DA3-accept cf-DA4-create cf-DA4-accept $(for k in $(seq 5 20); do echo cf-DA$k-create cf-DA$k-lo cf-DA$k-hi; done); do jq -c --arg n $n '{n: $n, digest, status: .effects.status.status, error: (.effects.status.error // null), gas: (.effects.gasUsed | [.computationCost, .storageCost, .storageRebate, .nonRefundableStorageFee] | join("/")), budget: .transaction.data.gasData.budget}' $n.json; done
{"n":"cf-DA2-create","digest":"BsVsoQxCfT98VkCYdvZxtJKpXLk7n5qEsbjRdueXehp5","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA2-accept","digest":"C7orSsRMrXbfSGYHycAMDLibqrACTgPSfyrruS8Dp68P","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"4462794"}
{"n":"cf-DA3-create","digest":"Ak3eqfH9PWPjsEE5KDZEyGEXR9xCsExs9UAt3FvTEyyG","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA3-accept","digest":"PQvHbVfbFTFPND6zLkPSd6UWqJCv7Liv27NWCena3Gc","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"4462794"}
{"n":"cf-DA4-create","digest":"ET8PxzTexMCpE8M7VmUSEhiuLji7zL5MrFgejULNJ9b4","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA4-accept","digest":"7ei5J2aG2PcZwNDwyEEyXcNs8EVenbQ7LjXnBPnMxRk1","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"4462794"}
{"n":"cf-DA5-create","digest":"AQc1S8Qg4Z91ZyGCdg3we8FNUDhFP3ftGWfEind5LGso","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA5-lo","digest":"CHBm5gVM6UxRDhD8tKfkWNyoPYsVA2PjAFoNybsAfPus","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA5-hi","digest":"By4GZcnudAbyaEkKWcqYxDB8K1DvRNTYkQ7SvxQXHqCa","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA6-create","digest":"9vksrZ1G8ZWzhTugP2pqg4QJcgXMh5scSEpMXgRNUGVH","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA6-lo","digest":"DAooKPNAkuo8KVPjo6HrnKURtFkG1QnzxkqW6uuCMmU7","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA6-hi","digest":"CzKAwkVawZMvNKmzT77SzNeE2WDDm9XxYrtcrZkzTyag","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA7-create","digest":"2LNv4G4RQ2VNE5MQoaTnm2eEMnpropxdhE5FegsoJcBL","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA7-lo","digest":"AxuHeVMbcqtJ1uCLWyVydSPRXZgpfVhijE4KoeLbZTvS","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA7-hi","digest":"E463zNQMXUMqNN3ysZZiPR5Aap2Ckipct41z83K4d6H","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA8-create","digest":"GK9JUVEhyRRkjFoW6wGevAQYWDjgDXpriag5sHdQ8VSP","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA8-lo","digest":"6JJ8745P79wDtPDdp1v2ApdukSoxDANcMN46ZMwuzpFn","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA8-hi","digest":"9RQ7NihBcYEjB2xxJAuCESVWWuGRKCX5H5HU99tLyyf1","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA9-create","digest":"465PVfYMTNfSuXSGRdqQzyXzF9LNq12urMd8NhVRJRcj","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA9-lo","digest":"3Dcwz7VdD8gUMMyJCjsLS4FCbgCYwAzvPim4qgZpgDFd","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA9-hi","digest":"BrjhxMXevfRYxLoPvDs5UNmUnEk9RUm3njiRkAsXHbsV","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA10-create","digest":"Cf1d9Jy95geJKESwU3wEZhw38g1YKGaxqdBdB9N2cbsB","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA10-lo","digest":"48Urfsdw3zwyHU3NUSNEJ595mnkjXQp5xgHDyiL6hpDL","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA10-hi","digest":"53ZB166pRNxoNwDtN8xcWZR1jSwoNjkbvQjxBF1o2594","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA11-create","digest":"FMyNwG7A2C5xUUmGZZKRPxH8ChUUDQ8ERivFgVFmGdz1","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA11-lo","digest":"AsJpc46JfcsAHD2gTaMn2LVaAMLDSSPubxHLk3NHj2XG","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA11-hi","digest":"ayYSrLECayzzxGedaM7doPs5zox1nkw7mjy1sQ77pGL","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA12-create","digest":"CG9PJW6nAkwmo6Kv3NFZtYJcUMRAYs4Ktfo3ugux4wvc","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA12-lo","digest":"2wqg3mLZJStpFxGtgYJoSK4djvjH7eL2ooUdTkugmu1a","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA12-hi","digest":"HUPFu8jV7cwqyGdgBn18ZafkxUfttq4uMw7ptXa49Qjw","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA13-create","digest":"AkVDPtDZbSeJV7DMdem6mLArwaBJjVrvoXjgKeikukjE","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA13-lo","digest":"GHmXho7K4SfUA8Hi4X32ZitaBsoRAVUVNSLVYZUfYVSk","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA13-hi","digest":"3rcNis7nTYWp1iTrudjki7CesVnAcRKtd2B443YM52y4","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA14-create","digest":"4DzGSw4fcVZySHNyJp9D2EU5zhq2WMUrwZBS37aZFJxV","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA14-lo","digest":"ENezB8gYn6WXMijrHMS93kWh66ycBcQQJ3GCE3fKeRg7","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA14-hi","digest":"2LoMgAJ66C2zJ39cjp9cmCiiiDtiMS99vHecHjd8UwCM","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA15-create","digest":"2RW3BEZKmSeQ5BnYtM947yhXtTeh9LjAJcXyJARcGGTB","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA15-lo","digest":"7iZxEJ24ghMx41sX3gfWgP9Jn21HTQctBiCPTNDZVr3s","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA15-hi","digest":"GNqnNmKJodzrnWxRNnPf5SaHU3mam9wdrztgZ3sQAYa8","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA16-create","digest":"Ah34E7j9kWfK4VgvFYWAG4EDkhrk61M3GR2BZz865dot","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA16-lo","digest":"B8aPftDCfAaWRA3SvDBTDVZPAFqMB33mMdGYLabRuJeA","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA16-hi","digest":"GLMobk47BPRFTTa4CoAchCSiRC2ZeABkFHVYSs2hLevW","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA17-create","digest":"967L9LVR6zyZMi2mT5ujVszKKAseyJ7jjFQfSkqcJppJ","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA17-lo","digest":"9xGNZqo8XsGeYQu9bMsRRK3Me2uiUzGRRRjV6pcY3GvM","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA17-hi","digest":"AFrkKpgn4PiNp4QGoBj7K5ZjyhUV83bgKpMF7caq6s57","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA18-create","digest":"HwWGjkYpisuew1WAY5fRnaCruui4ftg6oNHHgZnATRK5","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA18-lo","digest":"FmZeoEUEZXijSrajnuT8pqqActDo2LqmPNtqZQCHwgnE","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA18-hi","digest":"FQXX2kTVyuUpKfXMtAd5XBoBYkw2JskDARxY72ZZZadm","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA19-create","digest":"5yid65fAuPxpWr9v1zbRWhunu2ycsH4kVUDbiiG9xWqX","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA19-lo","digest":"BFA2WpW8Kj5DanzrASwqCTbVG5rN1ryhs9hTHxG4Vrrs","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA19-hi","digest":"25jG55TpcQskv2jfJnf1AsFze5PNrUrZvf684ZNxZ8pE","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
{"n":"cf-DA20-create","digest":"6u1qaWLxTPE5xgevcJ9DGDqn3WTksYatZZaGf1XeiFyx","status":"success","error":null,"gas":"1000000/3397200/987901/99","budget":"5397200"}
{"n":"cf-DA20-lo","digest":"Duf7VG67zhLN6MDJLfj7agYqLV5MFXptmo9tdiQvgFs1","status":"failure","error":"InsufficientGas","gas":"1000000/4924800/4924308/492","budget":"2474891"}
{"n":"cf-DA20-hi","digest":"3KB2EYTC2W9iVWqmJbbu9K5UMQu3p8FrbThtLa79Sjaz","status":"success","error":null,"gas":"1000000/6399200/4924308/492","budget":"2474892"}
exit=0
$ bash <scratchpad>/r6-147-3.sh <scratchpad>/REPORTE_MULTIGAME_147_parte3.txt
{"grep1_40_a_64_hex":"lineas y valores distintos"}
129
33
{"grep2_0x_8_o_mas_hex":"lineas y valores distintos"}
107
25
{"grep3_claves_rutas_usuario":"lineas que acierta (se listan abajo)"}
1707:$ bash -c . <SMOKE_DIR>/env.sh && . "$SMOKE_DIR/ids.env" && smoke_guard && P=$(cat "$SMOKE_DIR/sui.pid") && jq -nc --arg p "$P" '{pid_de_sui_start_propio: $p}' && ls -l /proc/
{"grep4_hash_abreviado":"lineas"}
0
{"rastros_de_ejecucion_accidental":"command not found (lineas); Cannot run genesis|sui_config|Address already in use (lineas, listadas)"}
1
136:- Guarda de `~/.sui/sui_config/` (solo `stat`, `ls`, 12 hex de `sha256sum`; nunca `cat`): al empezar (anexo 3.1), **tras la génesis**, t
172:- `~/.sui/sui_config/`: solo `client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`: **idéntico**. `du -sk <H
179:- Guardas sobre este borrador: `grep -c 'command not found'` y `/usr/bin/grep -nE 'Cannot run genesis|sui_config|Address already in use'
196:$ bash -c sha256sum <scratchpad>/capture.sh <scratchpad>/forma.sh <scratchpad>/audit_dev.sh; git -C <repo> rev-parse HEAD; git -C <repo>
222:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
1725:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
{"control_de_direcciones_C7":"solo conteos; conjuntos G-2 (5) y G-2+anteriores (20)"}
5
20
0
0
     13 0
13
0
0
0
0
{"guarda_de_sui":"stat, ls, 12 hex de client.yaml, du de .move"}
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
1
1
ef12fd09615f
229136	<HOME real>/.move
0
{"puerto_9000_ajeno":"igual que al empezar"}
exit=0


---

## Parte 3 — notas del orquestador tras la revisión del MID

El MID revisó la parte 3 (texto completo más abajo, "Parte 3 — revisión del MID"): **PASA CON CAMBIOS** (0 🔴, 0 🟠, 6 🟡, 7 🔵). Ningún hallazgo obliga a repetir una medición ni toca contratos, fixtures, scripts o tests. Confirmó por su cuenta M-9, las cifras recalculadas a mano, SEG-5, AT-1..AT-3 y CT-1, y que los 14 anexos son idénticos a su regeneración desde los crudos (ninguno se editó a mano). El orquestador **no edita el texto del DEV**, salvo la sustitución declarada de P3-3; lo demás se corrige aquí.

- **P3-1 🟡 (rebate de 987 901; `:4020`).** Debe leerse al revés de como está escrito: **987 901 es el rebate de una moneda de gas ya tocada**; en la **primera** vez que se toca una moneda de génesis no hay rebate previo (GO1 = 0 y GO2 = 987 901; en G-2 el `accept` de GRES, con la moneda de B sin tocar, devolvió 987 901 menos que el de `HEAD`: 3 480 452 contra 4 468 353). La nota del orquestador de más arriba (punto (e)) lo dice bien; la conclusión no cambia (cómputo y `storageCost` iguales; el rebate es informativo).
- **P3-2 🟡 (cita; `:4094`).** `contracts/README.md:866-867` es la tabla de códigos de `EWrongVersion`; el texto del clique caliente ("FailedTransaction con gas cobrado") está en **`contracts/README.md:988-993`** (regla 2 de "Dependencias del protocolo") y el de `ESTANDARES.md:32` está bien citado. El fondo de lo que dice el DEV es correcto; los dos textos siguen siendo ciertos con la PV 147 y su re-fechado ("Medida con la PV 146 … CLI `1.86.0`") es de la TASK-4 (4.1/4.2).
- **P3-3 🟡 (anexo 3.12; `:5684`).** El único cambio dentro de un anexo: el `$` del anexo 3.12 conservaba un glob con la estructura de directorios del arnés, el prefijo del ID de sesión del DEV y el ID de la tarea en segundo plano. El orquestador lo **sustituyó en la copia versionada** por `<ruta de la salida de la tarea en segundo plano del arnés>`; el resto del anexo (`Terminated` y `exited with code 143`) queda igual. El anexo del scratchpad conserva el original (no se versiona).
- **P3-4 🟡 (guarda de `~/.sui`; `:4073`).** La frase "al empezar (anexo 3.1), tras la génesis, tras cada borrador y al cerrar" afirma más de lo que se ve: los anexos muestran la guarda al **empezar** (3.1), al **cerrar** (3.12) y **tras el borrador** (3.14); la de "tras la génesis" no está pegada. El resultado es el mismo (`client.yaml` 244 B, mtime y `ef12fd09615f` idénticos en las tres, y el orquestador lo comprobó otra vez al recibir la parte: S-7 no dispara).
- **P3-5 🟡 (lectura de la propia transcripción).** Tres llamadas Bash de la TASK-3 (las 330 a 332 de sus herramientas) hicieron `grep -o` sobre la transcripción anterior del DEV para recuperar los comandos de génesis y de arranque de G-1; la salida fue solo a pantalla, no se anexó (los conteos de C-7 con los siete conjuntos dan 0 sobre el reporte y sobre los anexos). **Se declara aquí** (el DEV no lo había hecho). Para el próximo handoff: los comandos de génesis y de arranque tienen que quedar en un script del scratchpad (`env.sh`) o en el propio handoff, no en la transcripción.
- **P3-6 🟡 (C-2 y 1.0).** La salida de partida no corrió `git fetch origin && git diff origin/master...HEAD --stat` (usó `git diff --stat 61a5225 ebeefc1`). No cambia ningún resultado de la TASK-3 (HEAD y árbol limpio comprobados); **se declara**; el orquestador sí lo corre antes de cada push y la TASK-4 lo corre en 4.9.
- **🔵 Pasan a la TASK-4 o al próximo handoff, sin cambio en este reporte:** P3-7 (pegar en un anexo breve, con roles, el texto de los PTB del atacante, del control, de AT-1..AT-3, de CT-1 y de `cfacc`, hoy solo en `steps-*.sh`); P3-8 (`abortCode` como valor en `m9.jq`; comprobado igual por el MID); P3-9 (dos normalizaciones, 437/1254 del DEV y 437/1235/1209 del orquestador: **la canónica es la del DEV (`m9.jq`)**; la del orquestador es una comprobación independiente que llega a la misma conclusión); P3-10 y P3-11 (sin acción); **P3-12:** el código de salida de `sui start` pasa a decirse "terminado por señal (143 o 144); lo que vale es `kill -0` falla, 19000 libre, 9000 igual y ningún `sui` vivo" en `agents.md:232`, `STATUS.md` (H14), C-14 y la fila 26 del §8 del próximo handoff, **sin atribuirlo a la CLI** (la edición de `agents.md` y `STATUS.md` es de la TASK-4); **P3-13:** las tres fixtures del grupo D (`duel-reads`, `duel-tx`, `duel-clock`) quedan por diseño con `_meta.suiCliVersion` `1.86.0-dea419e6261a` y "Medida con la PV 146": se dice en 4.1/4.2 para que nadie lo lea como un olvido.
- **Decisiones del DEV, revisadas por el MID:** (b) el 143 se **acepta** (coincide con la decisión del orquestador); (c) el conteo de las bolsas se **acepta**; (a) y (d) de acuerdo. **Se autoriza la TASK-4.**

---

## Parte 3 — revisión del MID (transcrita sin editar)

# Revisión MID de la parte 3 del reporte del DEV (TASK-3, G-2, 3b-min) — #73, re-medición CLI 1.86.1 / PV 147

Alcance: parte 3 de `documents/REPORTES_MULTIGAME_147.md` (nota del orquestador `:3912-3935`, reporte del DEV `:3936-4142`, anexos 3.1 a 3.14 `:4143-5782`), contra `documents/HANDOFF_MULTIGAME_147.md` (TASK-3, 3b, §8 filas 12 a 26, M-1..M-13, C-1..C-14, S-1..S-14), `documents/REPORTES_MULTIGAME_146.md`, el árbol del worktree de #73 (HEAD `ce978d4`, limpio; último commit de contratos `ebeefc1`) y la transcripción del DEV (solo lectura, no copiada a ningún archivo).

Método: solo lecturas (`git show/diff/log/status`, `grep`, `jq`, `sed -n`, `stat`, `cmp`, `diff`). No corrí compuertas, ni `sui`, ni `suiup`, ni `docker`, ni `railway`, ni Chrome, ni nada contra testnet. No edité ni borré ningún archivo del repo; no toqué git. Todo archivo temporal quedó en el scratchpad. Los controles de direcciones fueron **solo conteos** (`grep -cFf` contra archivos de conjunto extraídos a archivos nuevos del scratchpad).

---

## VEREDICTO: PASA CON CAMBIOS

No hay 🔴 ni 🟠. La ejecución de G-2 es correcta, completa y está respaldada por los anexos: ningún STOP debió levantarse, el orden de H-5 se respetó, las cifras coinciden con las que recalculé a mano, la seguridad (SEG-5) se mantiene con las mismas formas que en la PV 146, la decisión M-9 (grupo D no sustantivo, 3b-min, sin commit 2) **se sostiene** con una verificación independiente mía, y el repo quedó idéntico a `ebeefc1`.

Los cambios que pido son de redacción y de transparencia, todos 🟡 (cinco) y 🔵 (siete). Ninguno obliga a repetir una medición ni a tocar contratos, fixtures o scripts. Se resuelven con una nota del orquestador en la parte 3 (el reporte del DEV está "transcrito sin editar" y no conviene reescribirlo) y con la sustitución de una sola cadena en el anexo 3.12 (P3-3).

Las dos decisiones que el DEV dejó al orquestador: (b) el 143 de `sui start`, **acepto el 143** y recomiendo ampliar el texto a "143 o 144" (no atribuirlo a la CLI); (c) el conteo de las bolsas, **acepto** (bolsa A = 4 con D_ACC1, bolsa B = 16, dentro de tope 20 y mínimo 10). Detalle en (F).

Tabla de hallazgos:

| ID | Sev. | Tema | Dónde |
|---|---|---|---|
| P3-1 | 🟡 | Frase contradictoria sobre el rebate de 987 901 ("de un create de moneda tocada por primera vez") | `REPORTES_MULTIGAME_147.md:4020` (y la versión correcta en `:3929`) |
| P3-2 | 🟡 | Cita errónea `contracts/README.md:866-867`; el texto del clique con "FailedTransaction con gas cobrado" está en `:989` | `REPORTES_MULTIGAME_147.md:4094` |
| P3-3 | 🟡 | Anexo 3.12 conserva un glob con la estructura de rutas del arnés, el prefijo del ID de sesión del DEV y el ID de la tarea en segundo plano | `REPORTES_MULTIGAME_147.md:5684` |
| P3-4 | 🟡 | "guarda de `~/.sui` tras la génesis y tras cada borrador": los anexos solo la muestran al empezar (3.1), al cerrar (3.12) y tras el borrador (3.14) | `REPORTES_MULTIGAME_147.md:4073` |
| P3-5 | 🟡 | Tres llamadas Bash del DEV leyeron su propia transcripción anterior (para recuperar los comandos de génesis y arranque de G-1); no se declara | transcripción, TASK-3, llamadas 330-332 |
| P3-6 | 🟡 | La salida de partida (C-2 y 1.0) no corrió `git fetch origin && git diff origin/master...HEAD --stat`; usó `git diff --stat 61a5225 ebeefc1`; no se declara | anexo 3.1, primera línea |
| P3-7 | 🔵 | El texto de los PTB del atacante, del control, de AT-1..3, de CT-1 y de las bolsas no está en los anexos (solo la salida) | anexos 3.3, 3.4, 3.11 |
| P3-8 | 🔵 | `abortCode` no se compara como valor en la comparación M-9 (sí dentro de los textos de error) | anexo 3.8 |
| P3-9 | 🔵 | Dos normalizaciones distintas (DEV 437/1254; orquestador 437/1235/1209) sin decir cuál es la canónica | `:3920` y anexo 3.8 |
| P3-10 | 🔵 | La apuesta leída de la fixture `duel-clock` no se pega | anexo 3.10 |
| P3-11 | 🔵 | El listado de `Pending` del primer intento de la bolsa A quedó cortado con `\| head` (10 de 19) | anexo 3.7/3.13 |
| P3-12 | 🔵 | Texto del 144 en el handoff, `agents.md:232` y `STATUS` H14 | decisión (b) |
| P3-13 | 🔵 | Las fixtures `duel-*` seguirán etiquetadas 1.86.0 / PV 146 por diseño (3b-min); conviene decirlo en TASK-4 | M-9 |

---

## (A) STOPs, pasos, orden de H-5 y justificación de M-9

### A.1 STOPs: ninguno debió levantarse

Revisé cada rama contra la evidencia de los anexos:

- **S-1** (PV): la localnet de G-2 dio PV 147 en tres puntos (checkpoints 172 y 6713/6717 del anexo de `ListEvents`); `MAX_PROTOCOL_VERSION` 147 de la CLI. No dispara.
- **S-2** (línea base): HEAD `ce978d4`, último commit de contratos `ebeefc1`; `git status --porcelain --untracked-files=all` = 0 en el anexo 3.1 y otra vez al cerrar (anexo 3.12). No dispara. (Ver P3-6 por la parte del `git fetch`, que es de proceso y no de resultado.)
- **S-3 / S-8** (no tocar `sources/`, `tests/`, `Move.toml`, `Move.lock`, `Published.toml`, `deployments/testnet.json`, `deployment.mjs`, `publish.mjs`): el DEV declara `git diff --exit-code` = 0 sobre todo eso al cerrar; en mi revisión, `git status` actual = limpio y las tres fixtures `duel-reads/tx/clock` son byte a byte las de `HEAD` (`cmp`). El único repo-write de la TASK-3 en la transcripción son los `cp` de las copias `*.antes` a `contracts/fixtures` (la restauración permitida), 0 `Edit` o `Write` sobre archivos del repo en TASK-3. No dispara.
- **S-4** (viabilidad 1.83.0 + 1.86.1): v1 publicado con el cliente 1.83.0 y red 1.86.1 sin error de protocolo. Publicación v1: cómputo 1 041 000 000, almacenamiento 46 246 000, presupuesto 1 088 246 000 (coincide con §1). No dispara.
- **S-5 / S-12** (upgrade): dry run `success`, versión 2, `House` sin cambios, 24 y 25 `typeOrigins` (G-2) como se predijo; costo dentro del saldo. Recalculé `E`, `R` y `B` (ver B). No dispara.
- **S-6 (seguridad)**, todas las ramas:
  - (a): el atacante `[accept, house::fees_collected]` **no se aceptó** (ni en `--dry-run` ni enviado) y el control `[SplitCoins, accept, TransferObjects]` **sí**.
  - (a2): el atacante fue rechazado **con la misma forma que en la PV 146** (validación de entrada, "Commands following a command with Random can only be TransferObjects or MergeCoins", sin digest, sin cobro). No hay forma nueva.
  - (b): ningún éxito a neto − 1; 16 de 16 `InsufficientGas`.
  - (c): `ListEvents` con 1 literal responde (26 eventos), 10 responde (50), 11 da `INVALID_ARGUMENT` "filter contains 11 literals; at most 10 are allowed", prefijo responde.
  - (d): bruto de las `accept` < reserva de la app (10 000 000; `acceptGame.ts:13`).
  - (e1)/(e2): AT-1..3 dieron `FailedTransaction` con `InvalidArgumentToPrivateEntryFunction` en el comando 1, 0 eventos, gas cobrado, `D1` sigue `Active`; CT-1 tuvo éxito.
  - (f): la bolsa A cubrió 2 y 2 (≥2 y ≥2) con 4 transacciones.
  No dispara ninguna.
- **S-7** (`~/.sui`): `client.yaml` 244 B, mtime y `ef12fd09615f` idénticos al empezar, al cerrar y tras el borrador. No dispara (ver P3-4 por la frase de "tras la génesis").
- **S-9** (tests/literales): `suiCliVersion` 1.86.1 en la captura de `duel-tx`/`duel-reads` de G-2; sin rojos por literales (3b-min no corre los tests de `app`; el DEV lo dice). No dispara.
- **S-10** (guardas y capturas): hashes de `capture.sh`, `forma.sh`, `audit_dev.sh` y de los binarios verificados en cada llamada (`sui_ok`/`sui_v1_ok` con sha256 completo); el dueño del 19000 se comprobó por PID (`kill -0`, `ss -ltnp`, `ps comm`); capturas con `--url`. No dispara.
- **S-13** (sandbox): (a) el `testgame.move` extraído tiene sha256 con el prefijo `38fa6bfea70adf27`, compila con exactamente tres avisos (`testgame.move:31:10`, `:37:66`, `duel.move:70:7`) y el `cmp` del diff de `duel.move` contra `contracts/README.md:729-762` es vacío; (b) C2 y C4 dan como `HEAD`; (c) anti-fuga en 0. No dispara.
- **S-11 / S-14**: S-11 corresponde a 4.6 (TASK-4); S-14 es del pago del upgrade desde el saldo de dirección (2.8c, parte 2). En G-2 no vi error de la CLI ni de saldo en el upgrade ni en el sandbox. No las verifiqué más a fondo porque no son de esta parte.

### A.2 Regla 2 de "Dependencias del protocolo" (clique caliente)

AT-1, AT-2 y AT-3 dieron, las tres veces, `CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1`, mismo gas (1 000 000 / 5 236 400 / 5 235 876, cobrado 1 000 524 cada una), mismos 0 eventos, y `D1` con `Active` y `stake` 20 000 000 sin cambio. CT-1 (`cancel` sobre otro duelo, D2) tuvo éxito: `D1` `Resolved`, `D2` `Cancelled`, `fees_collected` 26 600 000 a 27 600 000. Idéntico por `kind` e índice de comando a la PV 146 (`REPORTES_MULTIGAME_146.md:239-264`). La regla 2 se cumple y no se reabre SEG-5.

### A.3 Orden de H-5 (C2 y C4 antes de D1/D2, sin otro duelo entre medio)

Orden por checkpoints, verificado en los anexos 3.10 y 3.11:

- C2: create 9201, accept 9234, claim 9324 (`claim_timeout` por un tercero, gas 1 000 000 / 6 399 200 / 5 235 876 como la predicción).
- C4: create 9374, accept 9405, dry run adelantado ~9480, `refund_stalled` 9564 (gas 1 000 000 / 5 616 400 / 3 708 429).
- D1 create 9793; D2 create 9875.
- `DuelCreated` total = 31 = 27 + C2 + C4 + D1 + D2: **no hay ningún otro duelo creado entre C2/C4 y D1/D2**.

Plazos: C2 `deadline` 1798499590699, `ts` del checkpoint del claim 1798499595592 (+4 893 ms); C4 `stalled_from` 1798499643193, `ts` del refund 1798499647556 (+4 363 ms). El dry run prematuro de C4 (+1 264 ms) abortó en `duel` con código 23 (`ENotStalled`, `contracts/sources/duel.move:47`), con su texto pegado en el anexo 3.10: eso es el estado esperado del paso, no un desvío. En la 146 el dry run se hizo en un duelo auxiliar C4b (`REPORTES_MULTIGAME_146.md`, 3b); en la 147 se hizo dentro de la ventana de C4 mismo, que es lo que el handoff pide.

### A.4 Justificación de no re-medir C1, C3, C5-C8 ni `duel-clock` (M-9 (i)-(iv))

Está dicha **en palabras** en la parte 3 (nota del DEV, alrededor de `:4035`) y es coherente con M-9: (i) mismo código de `duel.move`/`coinflip.move` en `HEAD` (el bytecode no cambió entre 146 y 147), (ii) C2 y C4 re-medidas **igual** que `HEAD` en gas y en abort, (iii) la comparación sistemática de las tres fixtures (G-2 vs `HEAD`) es no sustantiva (ver D), (iv) la ausencia de diferencias de forma en el gas de los 12 tipos de `duel-tx`. La cadena de razonamiento es la de M-9: si lo medido (C2, C4) es igual y el código es el mismo, lo no medido no puede haber cambiado. La parte (ii) "bytecode idéntico" depende de la evidencia de las partes 1/2 (1.2b, 309 tests), que **no re-verifiqué** (fuera de esta parte).

### A.5 Pasos saltados, a medias o cambiados sin declarar

Ninguno afecta resultado. Los que no están declarados: P3-5 (lectura de la transcripción propia) y P3-6 (sin `git fetch`/`diff origin/master...HEAD`). Los declarados y aceptables: fallo de `lib.sh` (ver B/C), el primer intento de M-9 con caminos posicionales (superado, `raw-147-3.25` no se anexa, declarado), `jq` mal escrito en el recuento del `Upgrade` (rehecho), comparación del 9000 con normalización (rehecha con `diff` directo, vacío), v1 con 5 monedas de pago del cliente 1.83.0 (presentado como comportamiento del cliente, no de la 1.86.1), `sourceCommit` no `null` (el handoff §3.2 decía "`sourceCommit: null` con el árbol sucio es lo esperado"; con el commit 1 hecho el árbol está limpio y `sourceCommit` es `ebeefc126…`; el orquestador ya había dicho en 4.1 que no se prometa `null`).

---

## (B) Cifras recalculadas a mano contra los anexos, §1 del handoff y la 146

Todo coincide. `P = 1 000 000 000 + 10 000 000 × (módulos + dependencias)`; cómputo = 1 000 000 + P; `E` = estimación del dry run; `R` = neto real; `B = E + 1 000 000`.

| Cifra | Cuenta | Resultado | Fuente |
|---|---|---|---|
| Upgrade v2 (4 módulos + 2 deps) | P = 1 060 000 000; cómputo 1 061 000 000 | `E` = 1 061 000 000 + 87 301 200 − 1 633 837 = **1 146 667 363** | anexo 3.5/3.6; §1 |
| Upgrade v2 real | rebate 2 621 738 | `R` = **1 145 679 462**; `B` = **1 147 667 363** | igual a §1 |
| Sandbox v3 (5 módulos + 2 deps) | P = 1 070 000 000; cómputo 1 071 000 000; almacenamiento 93 989 200 | `E` = **1 163 355 363**, `R` = **1 162 367 462**, `B` = **1 164 355 363**; 25 `typeOrigins` | igual a §1 y a la PV 146 |
| Publicación v1 (1.83.0) | cómputo 1 041 000 000 + almacenamiento 46 246 000 | presupuesto **1 088 246 000** | igual a §1 |
| `accept` neto | 1 000 000 + 6 399 200 − 4 924 308 | **2 474 892** | predicción de la 146 |
| `create` abierto | bruto 4 397 200 | neto 3 409 299 | tabla 3.7 |
| `create` invitación | bruto 4 640 400 | neto 3 652 499 | tabla 3.7 |
| `accept` invitación | bruto 7 642 400 | neto 2 474 917 | tabla 3.7 |
| `accept` del control | bruto 8 387 200 | neto 3 462 892 | anexo 3.3 |
| AT-1..3, cada una | 1 000 000 + 5 236 400 − 5 235 876 | **1 000 524**; ×3 = 3 001 572 | = `GASB` 29999999606335322 − 29999999603333750 |
| Control del atacante | 10 000 000 + 1 000 000 + 3 462 892 | caída de `GASB` 14 462 892 | anexo 3.3 |
| C2 (cuenta C) | 7 399 200 − 5 235 876 | −2 163 324 | anexo 3.10 |
| C4 (cuenta C) | 6 616 400 − 3 708 429 | −2 907 971 | anexo 3.11 |
| CT-1 (cuenta B) | 10 000 000 − 3 151 565 | +6 848 435 | anexo 3.11 |
| `fee_rate` 300 | 6 000 × 10 000 000 ÷ 100 000 | comisión 600 000; pago 19 400 000 | eventos |

Bolsa B (SEG-5): tope 20, mínimo 10; hice **16 partidas** (7 con creador, 9 con aceptante): 16 de 16 con neto − 1 = 2 474 891 fallaron con `InsufficientGas` (gas 1 000 000 / 4 924 800 / 4 924 308, igual que en la PV 146); 16 de 16 con neto = 2 474 892 se aceptaron. Bolsa A: 4 `accept` (2 creador, 2 aceptante) con el mismo `gasUsed` 1 000 000 / 6 399 200 / 4 924 308 (presupuesto de la CLI 4 462 794).

`fees_collected` suma 27 600 000 = 3 000 000 (3 `GameResolved` del juego viejo) + 22 600 000 (23 `DuelResolved` de coinflip, incluido D300 con 600 000) + 1 000 000 (C2) + 1 000 000 (D1). La trayectoria coincide en cada paso.

Conteo de eventos: `DuelCreated` 31; `DuelActivated` 26 (= D_ACC1 + 3 + 16 + DINV2 + DATK + D300 + los de C2/C4/D1/D2 que se activan); `DuelCancelled` 3; `DuelResolved` 24; `DuelTimedOut` 1; `DuelExpired` 1. Consistente con el "orden de H-5".

Rebate de GRES (`accept`): 3 480 452 en G-2 contra 4 468 353 en `HEAD`, 987 901 menos. Es el efecto de "primera vez" sobre la moneda de gas de génesis de B: la primera transacción que toca una moneda sin tocar no trae rebate (o trae 987 901 menos que las siguientes). Lo respaldan el `create` GO1 (primera vez de A, rebate 0) contra GO2 (987 901), y el `createOpen` de `HEAD` con rebate 0. El cómputo y el almacenamiento son iguales a `HEAD`; el rebate es informativo (fila 18). La conclusión se sostiene; la **redacción** de `:4020` es contradictoria (P3-1).

Los 12 tipos de `duel-tx` coinciden con `HEAD` en cómputo, almacenamiento y rebate; los tres tipos legados (los que no existen en el set viejo) están rotulados como tales.

---

## (C) Seguridad: SEG-5, bolsas A y B, `lib.sh`, atacante, control, AT-1..3 y CT-1

- **Forma de las bolsas.** Bolsa A y bolsa B usan **el mismo** auxiliar `cfacc` (`--split-coins gas '[10000000]' … coinflip::accept … @0x8`, `--gas-coin`, `--summary`) y **la misma moneda de gas** `GASB` por rol, con PTB de 2 comandos `[SplitCoins, accept]`. Es la forma que el handoff exige (M-3, SEG-5) y la de la 146.
- **Fallo de `lib.sh` y reutilización de los 19 duelos.** El patrón de `txr` buscaba `Digest: <d>` pegado y el resumen de la CLI lo imprime con espacios; los 19 `create` de DA2..DA20 se ejecutaron bien pero sin guardar su ID, los `accept` no se armaron en el cliente ("Could not build PTB due to previous error", con el argumento del ID del duelo vacío) y **nunca se envió ninguno**. Lo prueban los textos `.sum/.err` de DA2 y DA20 pegados, que `Pending` de los 19 sigue con `stake` 10 000 000 y que las `accept` posteriores `hi` tuvieron éxito. Los conteos de eventos del anexo 3.7 cierran: `DuelActivated` 23 y `DuelResolved` 23 coinciden con D_ACC1 + 3 + 16 + DINV2 + DATK + D300. La reutilización **no altera** ninguna conclusión de SEG-5: misma moneda, misma forma de PTB, duelos `Pending` en el momento de aceptarlos, y DINV2/DATK/D300 se crearon **después** de las bolsas. Dos ediciones de `lib.sh` (patrón de `txr`, más `Digest:[[:space:]]+`) y dos más de comodidad (`oldnew`, `rolemask`/`oldstate`) quedaron en el scratchpad, no en el repo.
- **Atacante.** `--split-coins gas [10000000] --assign s --move-call …::coinflip::accept @DATK @HOUSE s.0 @0x8 --move-call …::house::fees_collected @HOUSE --gas-coin @GASB`; con `--dry-run` y enviado con presupuesto 50 000 000 y `--summary`. En ambos: `InvalidArgument … Commands following a command with Random can only be TransferObjects or MergeCoins`, **sin digest**, `GASB` antes = después (29999999680618225), `DATK` sigue `Pending` (versión 2623). Es "validación de entrada, sin cobro", como en la 146.
- **Control.** `[SplitCoins [10000000, 1000000], accept, TransferObjects [s.1] → B]`: aceptado, gas 1 000 000 / 7 387 200 / 4 924 308, `DATK` `Resolved`.
- **AT-1..3 y CT-1** firmadas por B con `GASB` y presupuesto 50 000 000 (ver A.2). AT-3 corrió además un `--dry-run` informativo.
- **Texto de los documentos.** El DEV dice que `contracts/README.md:866-867` y `ESTANDARES.md:32` ("`FailedTransaction` con gas cobrado") hablan del clique y no del atacante: **es correcto el fondo**, pero `contracts/README.md:866-867` es la tabla de códigos de `EWrongVersion`; el texto del clique está en `contracts/README.md:989-993` y el de `ESTANDARES.md:32` está bien citado (P3-2). Ambos textos, como están, siguen siendo ciertos con la PV 147; su re-fechado ("Medida con la PV 146 … `1.86.0`") es de la TASK-4.
- **Sin hallazgos de seguridad.** Lo único que sugiero es que los PTB mismos queden pegados (P3-7), porque hoy solo se pueden verificar en `steps-*.sh` y en la transcripción, no en el reporte.

---

## (D) Decisión M-9: criterios completos, conclusión, fixtures restauradas

**Verificación independiente (solo `jq` sobre archivos, sin correr nada):**

- Comparé `HEAD:contracts/fixtures/duel-reads.localnet.json` y `duel-tx.localnet.json` con las recapturadas por el DEV en G-2 (corrida 1 y corrida 2, en el scratchpad). Claves de `_meta`: iguales. `_meta` difiere solo en `suiCliVersion` (1.86.0 contra 1.86.1) y `capturedAt`.
- 437 caminos `path::type` en `duel-reads` y 1 254 en `duel-tx`, **iguales** como conjuntos tras normalizar los índices; mismas longitudes de arrays por camino; mismo `@variant`; mismos textos de error (claves `message`, `description`, `cliErrorText`, con los IDs de 64 hex normalizados); mismo orden de eventos; mismo `gasUsed` de las 4 componentes por cada `executed` (12 claves) y las 11 `simulationErrors`.
- Con mi propio filtro: 63 hojas de gas, presupuesto, `abortCode` y precio, y 115 hojas de error o mensaje, **idénticas** entre `HEAD` y la corrida 1 de `duel-tx`; `duel-reads` no tiene ninguna.
- Corridas 1 y 2 iguales entre sí salvo `capturedAt` en ambas fixtures.
- Las fixtures actuales del repo (`duel-reads`, `duel-tx`, `duel-clock`) son iguales a `git show HEAD:` (`cmp`), `git status --porcelain --untracked-files=all` = 0 y los hashes de las `*.antes` son los de `HEAD`: **restauradas**.

**Criterios M-9 aplicados completos:** (i) no hay diferencia de forma, (ii) no hay diferencia de gas, (iii) no hay diferencia de error o de literal, (iv) C2 y C4 re-medidas iguales a `HEAD`. Conclusión "no sustantivo ⇒ 3b-min, sin commit 2" **se sostiene**. No se commitea nada de la TASK-3.

Huecos menores (🔵, no cambian el resultado): P3-8, P3-9 y P3-13.

---

## (E) Reglas y limpieza: C-3, C-6, C-7, C-13, C-14, M-10, y la transcripción del DEV

Transcripción de la TASK-3 (herramientas 304 a 528): 153 Bash, 28 Edit, 31 Write, 12 Read, 1 `SubagentHandback`.

- **M-10 (el DEV no borra nada).** 0 `rm`, `rmdir`, `shred`; 0 escrituras de git (solo `status`, `diff`, `show`, `log`, `rev-parse`, `archive`, `branch`, `ls-*`); 0 `docker`, `suiup`, `curl`, `gh`, `pkill`, `sed -i`, `tee`, `node -e`, `python -c`, heredoc. El reporte declara que no borró nada y lista lo que debe borrar el orquestador (`:4120-4122`). Cumple.
- **C-14 (nada en segundo plano).** Un solo comando con `run_in_background`: `sui start` (llamada 345) con `echo $$ > sui.pid && exec "$SUI" start …`, cerrado por PID (`kill`, luego `kill -0` falla; `ss` del 19000 vacío; `ps` de procesos `sui` en 0). Anexo 3.12. Cumple. Sobre el código 143, ver (F).
- **C-6/C-7 (guardas e identidad de binarios).** Todas las invocaciones de `sui` pasan por `suic`/`suic_v1` (que llaman a `sui_ok`/`sui_v1_ok` con sha256 completo) o por `sui_ok && …` en `genesis`, `move build` y `start`. 0 invocaciones fuera de esas formas. Sin faucet, sin `keytool`, sin nueva dirección, sin testnet.
- **C-3 (sin tocar contratos/fixtures) y C-13.** `git status` = 0; ningún `Edit`/`Write` sobre archivos del repo en la TASK-3. C-13: todos los reportes y scripts con `Write`/`Edit`. Las excepciones al `echo`/`printf` a pantalla que el DEV **declaró** (no son excepciones de C-13): `echo g2-absent`, separadores `echo ----`/`echo ---` (4 o 5), `echo "== $f"`, un bucle que imprimió conteos sobre los anexos, `echo cf-DA$k-…` dentro de `$(…)` para armar nombres del crudo 3.48, los símbolos sin efecto `echo_=` y `echo_code=$?`, un `echo_dummy=` más un `printf '%s\n' "$QUEUE" | wc -w` en `steps-3.4d.sh` que **quitó con `Edit` antes de correrlo**, y `echo GUARD-FAIL` de `env.sh` en ramas de fallo. El DEV no afirma un recuento y lo deja a `audit_dev.sh`: correcto. Ninguna escribe un reporte; son de inspección. Clasifico como "declarado, no bloquea" (🔵 en sí, sin ID propio).
- **Lectura de la transcripción propia** (P3-5): tres llamadas Bash (330, 331, 332 de las herramientas de la TASK-3) hicieron `grep -o` sobre la transcripción de la sesión anterior del DEV para recuperar los comandos de génesis y arranque de G-1; salida solo a pantalla, no anexada, no declarada.
- **Controles de direcciones (solo conteos).** Conjuntos: 20 (todas las de G-1 y G-2) y 5 (las de G-2).
  - Tramo de la parte 3 en el reporte (1 871 líneas): `grep -cFf` con el conjunto de 20 = **0**; con el de 5 = **0**.
  - Cada uno de los 14 archivos `anexo-147-3.1..3.14.txt`: **0 y 0**.
  - Control con dientes: sobre los 52 `raw-147-3.*` el conjunto de 5 acierta en 1 (los crudos sí traen direcciones; los anexos no).
  - Los 25 valores distintos de `0x` + 64 hex del tramo son IDs de paquete y de objeto; ninguna línea `Sender:`, `Gas Owner:` ni `Owner:` trae un `0x`: todas traen el rol (`Account Address ( B )`, `Account Address ( C )`, etc.).
  - 0 apariciones del usuario del sistema ni del login del repo en el tramo; los 3 aciertos del grep de rutas son citas de patrón (nota del orquestador, el §R-6 y el `sed` del anexo 3.12).
- **Anexos no editados a mano (F del encargo).** Regeneré cada uno de los 14 anexos desde sus crudos con el mismo `sed` de `mkannex.sh` (sustitución de roles, direcciones y rutas, leyendo los conjuntos desde archivos sin imprimirlos) y comparé con `cmp`: **los 14 son idénticos a la regeneración**. Además, el tramo de anexos del reporte (`:4143` al final, 1 640 líneas) es idéntico, línea por línea, a la concatenación de los `anexo-147-3.*.txt`. No hay edición manual.

---

## (F) Coherencia, redacción, afirmaciones sin sustento, tabla §8 y las dos decisiones

### F.1 Afirmaciones y redacción

- P3-1: `:4020` dice "el rebate de 987 901 es el de un `create` de moneda tocada por primera vez". Es al revés: 987 901 es lo que lleva una moneda **ya tocada**; en la primera vez el rebate es 0 (o 987 901 menos). `:3929` lo dice bien ("una moneda de génesis no trae rebate previo"). Cambio de redacción solo; la conclusión no cambia.
- P3-2: cita `contracts/README.md:866-867` incorrecta (debe ser `:989-993`).
- P3-4: "al empezar (anexo 3.1), **tras la génesis**, tras cada borrador y al cerrar" (`:4073`). En los anexos el hash `ef12fd09615f` aparece al empezar (3.1), al cerrar (3.12) y tras el borrador (3.14). No encontré una guarda de `~/.sui` justo tras la génesis ni "tras cada borrador" en los anexos. Hay `smoke_guard` en cada paso (puertos, PID), pero no mide `~/.sui`. Por S-7 el resultado es el mismo (idéntico al empezar y al cerrar), pero la frase afirma más de lo que se ve.
- Primer intento de la bolsa A: una salida intermedia reportó `{"bolsaA":{"transacciones":20…}}` (cuenta fantasma por el fallo de `lib.sh`); está superada y declarada (`:4078`).
- El listado de `Pending` del primer intento quedó cortado por un `| head` (10 de 19) (P3-11); pero el anexo 3.13 lista los 19 duelos con su digest.
- `sourceCommit`: la nota "no es `null`" es correcta (el handoff se equivocó al heredar de la 146).

### F.2 Anexos y §8 filas 12 a 26

Las filas 12 a 25 tienen respaldo real en los anexos 3.1 a 3.12 (v1 y partidas viejas, variante B, reglas del nodo, SEG-5, M-9, clique, cierre). La fila 26 (`sui start` con 144, V-7 final) queda en TASK-4 por diseño y el DEV lo declara. Control cruzado por tipo (fila 18, H-7): comparó 5 tipos (`createOpen`, `createInvite`, `cancel`, `acceptAcceptorWins`, `updateFeeRate`) con su par de la fixture del juego viejo; `acceptCreatorWins` e `acceptInvite` de `game-tx` no tienen contraparte vieja ("sin transacciones nuevas"). Está dentro del alcance del handoff.

### F.3 Decisión (b): 143 contra 144 del `sui start`

- Hechos: el handoff (`:180`, `:210`, `:288`, `:304`, `:351`, `:396`), `agents.md:232` y `STATUS` H14 dicen 144; G-1 de esta misma tarea dio 144. En G-2, el anexo 3.12 muestra "Terminated" y "exited with code 143", con `kill -0` fallando, el 19000 libre, el 9000 ajeno igual (`diff` vacío) y 0 procesos `sui`.
- Mi lectura: 143 = 128 + 15 (SIGTERM) es el código canónico; el 144 no es una constante de la CLI sino lo que el arnés informó en las medidas previas. No puedo explicar la diferencia sin correr nada (y no lo hago). Lo que importa para C-14, y se cumplió, es: cierre por PID, `kill -0` falla, puerto libre, ningún proceso.
- **Recomendación: aceptar el 143** y que el texto pase a "143 o 144 (cierre por SIGTERM; lo que vale es `kill -0` falla, 19000 libre, 9000 igual, sin procesos)", **sin** atribuirlo como un cambio de comportamiento de la CLI 1.86.1. Los lugares son `agents.md:232`, `STATUS.md` H14 (fila 171), C-14 y la fila 26 del §8: la decisión de cambiarlos es del orquestador en la TASK-4. (P3-12, 🔵.)

### F.4 Decisión (c): cómo se contaron las bolsas

**Aceptar.** Bolsa A = 4 transacciones contando D_ACC1 (2 y 2, ≥ 2 y ≥ 2, dentro del tope 20); bolsa B = 16 partidas (mínimo 10, tope 20), todas con la forma `[SplitCoins, accept]`, la misma moneda por rol y presupuesto explícito (neto − 1 y neto). El fallo de `lib.sh` no cambia lo que se midió, por las razones de (C). El hecho de que los 19 `create` se hicieran antes y se reutilizaran es una desviación de proceso bien declarada.

### F.5 Otras decisiones del DEV

(a) tomar nota de M-9 (sin commit): de acuerdo, por (D). (d) guardar esta parte con los anexos 3.1 a 3.13 y autorizar la TASK-4: de acuerdo una vez aplicados los cambios de abajo; el anexo 3.14 ya estaba en el tramo. (e) la lista de borrados es del orquestador y está bien delimitada (`:4120-4122`).

---

## Hallazgos con su plantilla

### P3-1 🟡 MINOR — frase contradictoria sobre el rebate de 987 901
- **Dónde:** `documents/REPORTES_MULTIGAME_147.md:4020`. La versión correcta está en `:3929`.
- **Qué:** dice que el rebate de 987 901 "es el de un `create` de moneda tocada por primera vez". Es lo contrario: la primera vez no hay rebate (GO1 = 0, GO2 = 987 901).
- **Por qué importa:** una lectura literal sugiere que la primera vez trae 987 901. La conclusión (cómputo y almacenamiento iguales, rebate informativo) no cambia.
- **Propuesta:** en la nota del orquestador, un renglón de corrección: "`:4020` debe leerse: el rebate de 987 901 es el de una moneda ya tocada; en la primera vez no hay (GO1 = 0, GO2 = 987 901)".

### P3-2 🟡 MINOR — cita de `contracts/README.md` equivocada
- **Dónde:** `documents/REPORTES_MULTIGAME_147.md:4094`; el texto está en `contracts/README.md:989-993` (regla 2, clique caliente), y `contracts/README.md:866-867` es la tabla de códigos de `EWrongVersion`.
- **Propuesta:** corregir en la nota del orquestador a `:989-993`. El fondo de la afirmación del DEV es correcto.

### P3-3 🟡 MINOR — el anexo 3.12 conserva un glob con estructura de rutas del arnés
- **Dónde:** `documents/REPORTES_MULTIGAME_147.md:5684` (también en el tramo de la parte 3 y en el crudo equivalente): una línea `$ bash -c … grep -o 'Terminated\|exited with code …'` con un glob que contiene la estructura de directorios del arnés, el prefijo del ID de sesión del DEV y el ID de la tarea en segundo plano.
- **Qué:** no es una dirección de cuenta, ni un usuario, ni un login, ni una clave; por eso el §R-6 de la parte 3 no lo marca (sus patrones buscan `/home/`, `claude-[0-9]+`, `-home-`, y este glob no los contiene). Es información de infraestructura del entorno de ejecución en un archivo versionado.
- **Propuesta:** sustituir esa cadena en la copia versionada por un marcador (por ejemplo `<ruta de la salida de la tarea en segundo plano>`) y declararlo en la nota del orquestador, igual que `mkannex.sh` ya sustituye rutas. Es lo único que pido tocar dentro de un anexo.

### P3-4 🟡 MINOR — guarda de `~/.sui` "tras la génesis y tras cada borrador" sin sustento
- **Dónde:** `documents/REPORTES_MULTIGAME_147.md:4073`.
- **Qué:** los anexos muestran el hash al empezar (3.1), al cerrar (3.12) y tras el borrador (3.14).
- **Propuesta:** ajustar la frase a lo que se ve ("al empezar, al cerrar y tras el borrador"), o pegar la salida de la guarda de la génesis si existe en un crudo.

### P3-5 🟡 MINOR — el DEV leyó su propia transcripción anterior, sin declararlo
- **Dónde:** transcripción, TASK-3, llamadas Bash 330, 331 y 332.
- **Qué:** `grep -o` sobre la transcripción de la sesión previa para recuperar los comandos de génesis y de `exec … start` de G-1 y el uso de `fullnode-rpc-port`. Salida a pantalla, no anexada. No rompe C-13 ni M-10 ni C-14, pero es una fuente de información no prevista por el handoff y una lectura sobre un archivo que contiene direcciones y rutas reales.
- **Propuesta:** declararlo en la nota del orquestador y, para el próximo handoff, pedir que los comandos de génesis y de arranque queden en un script del scratchpad (`g1-147/` ya tenía `genesis.log`).

### P3-6 🟡 MINOR — C-2 y 1.0 sin `git fetch origin && git diff origin/master...HEAD --stat`
- **Dónde:** anexo 3.1, primera línea: trae `rev-parse`, `log --oneline -5`, `branch --show-current`, `status -sb`, `git diff --stat 61a5225 ebeefc1` y `status --porcelain --untracked-files=all`, pero no `git fetch origin` ni el `diff origin/master...HEAD --stat` que piden C-2 (`HANDOFF_MULTIGAME_147.md:168`) y 1.0 (`:186`).
- **Por qué importa:** no cambia ningún resultado de la TASK-3, pero C-2 se citó como cumplido.
- **Propuesta:** declararlo en la nota; TASK-4 sí debe correr el `fetch` antes de la compuerta (4.9).

### P3-7 🔵 SUGERENCIA — falta el texto de los PTB en los anexos
- **Dónde:** anexos 3.3, 3.4, 3.11; el texto está solo en `steps-3.3.sh`, `steps-3.3b.sh`, `steps-3.4b.sh`, `steps-3b4.sh` y `lib.sh` del scratchpad.
- **Propuesta:** en TASK-4 pegar (con roles) la línea de cada PTB (atacante, control, AT-1..3, CT-1, `cfacc`) en un anexo breve; son comandos sin direcciones reales una vez sustituidas.

### P3-8 🔵 SUGERENCIA — `abortCode` no se compara como valor
- **Dónde:** anexo 3.8 (`m9.jq`). Los números van dentro de los textos de error, que sí se comparan, y de los 63 hojas numéricas que revisé yo, todas iguales. Sin acción obligatoria; si se reusa `m9.jq` en otra re-medición, añadir la comparación explícita.

### P3-9 🔵 SUGERENCIA — dos normalizaciones distintas
- **Dónde:** el DEV da 437/1254 (`m9.jq`); la nota del orquestador (`:3920`) da 437/1235/1209 con otra normalización. No se contradicen. **Propuesta:** decir en TASK-4 cuál es la canónica o citar ambas con su definición.

### P3-10 🔵 SUGERENCIA — la apuesta leída de `duel-clock` no se pega
- **Dónde:** anexo 3.10 (`jq .objects.resolved.json.bet`). La apuesta de 10 000 000 se ve en los eventos. Sin acción.

### P3-11 🔵 SUGERENCIA — listado de `Pending` cortado por `| head`
- **Dónde:** anexo 3.7/3.13 (primer intento de la bolsa A). El anexo 3.13 lista los 19 por digest. Sin acción.

### P3-12 🔵 SUGERENCIA — texto del código de salida de `sui start`
- Ver F.3. Cambiar el texto a "143 o 144" en `agents.md:232`, `STATUS.md` H14, C-14 y la fila 26 si el orquestador lo decide. El próximo handoff debe pedir "salida por señal (143 o 144)".

### P3-13 🔵 SUGERENCIA — las fixtures `duel-*` quedan con etiqueta 1.86.0 / PV 146
- Por M-9 (3b-min) las tres fixtures del grupo D **no** se recapturan; su `_meta.suiCliVersion` seguirá en 1.86.0. Decirlo en la nota de TASK-4 y en `contracts/README.md` (donde dice "Medida con la PV 146") para que nadie lo lea como un olvido.

---

## Mensaje de commit propuesto

Solo si el orquestador aplica los cambios P3-1 a P3-6 en `documents/REPORTES_MULTIGAME_147.md` (nota del orquestador de la parte 3 y la sustitución del glob del anexo 3.12). El reporte del DEV no se reescribe. Sin palabras de cierre de issues.

```
docs: corregir la nota de la parte 3 de REPORTES_MULTIGAME_147 (rebate de primera vez, cita del README, guarda de ~/.sui) y sustituir una ruta del arnés en el anexo 3.12

- nota del orquestador: el rebate de 987 901 es el de una moneda ya tocada (en la primera vez no hay); la cita del clique es contracts/README.md:989-993;
  la guarda de ~/.sui se mostró al empezar, al cerrar y tras el borrador
- declarar que el DEV leyó su transcripción anterior y que la salida de partida no corrió git fetch ni el diff contra origin/master
- anexo 3.12: sustituir el glob de la ruta del arnés por un marcador
- sin cambios de contratos, fixtures, scripts ni tests (issue 73, TASK-3)

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
```

---

## Lo que no verifiqué o dejé fuera de alcance

- Evidencia de las partes 1 y 2 para M-9 (ii) (bytecode idéntico en 1.2b, 309 tests): no re-verificada.
- S-11 y S-14: no son de esta parte.
- No recalculé los conteos de grep del §R-6 del DEV (33 y 25 valores distintos, 13 anexos); mis conteos propios dan 14 anexos con 0 y 0 y 25 valores `0x` + 64 hex distintos en el tramo, que son consistentes.
- No corrí nada contra el nodo: la verificación de G-2 es de los crudos y anexos, no de re-ejecución.
- Los textos de `agents.md:316`, `contracts/README.md:866-867` y `ESTANDARES.md:32` los leí hasta donde hizo falta para P3-2; la edición de TASK-4 (4.2) no la revisé.

## Controles de esta revisión (conteos, sin direcciones)

- Direcciones en el tramo de la parte 3: conjunto de 20 = 0; conjunto de 5 = 0.
- Direcciones en cada uno de los 14 anexos: 0 y 0.
- Control con dientes (crudos): conjunto de 5 = 1 de 52 archivos.
- Anexos regenerados desde crudos y comparados: 14 de 14 idénticos.
- Anexos del reporte contra los archivos `anexo-147-3.*.txt`: idénticos (1 640 líneas).
- Archivos del repo modificados por mí: 0. Procesos que lancé: 0.


---

## Parte 4 — TASK-4 (punto de control 4): nota del orquestador

**Verificaciones del orquestador (2026-12-28; solo lectura sobre el árbol y el scratchpad; la única escritura en el repo fueron las ediciones de documentos que se declaran abajo).**

1. *Auditoría mecánica de la transcripción del DEV* (`audit_dev.sh`; acumulada de las cuatro partes, deduplicada: 422 comandos Bash distintos y 167 Write/Edit; con la parte 3 eran 335 y 120, es decir, la TASK-4 agrega 87 y 47). Heredoc 0, `sed -i` 0, `node -e`/`python3 -c` 0, `rm`/`rmdir`/`shred` 0, `pkill`/`killall` 0, `docker` 0, `suiup` 0, faucet/`new-address`/regenesis 0, `gh` con `-f`/`-F`/`-X` 0, Railway/Chrome/`sudo`/segundo plano (`&`) 0, `cat`/`head`/`tail` de `~/.sui` 0, `sui` sin `printf 'n\n' |` delante 0. `sui client`/`keytool`: 43, **los mismos de las partes 2 y 3** (la TASK-4 no agrega ninguno: no abrió ninguna localnet). El `echo` sube de 10 a 11 (el `echo done` que el DEV declara, a pantalla); los dos símbolos `echo_=` que declara no son llamadas a `echo`. Escrituras con Write/Edit de la TASK-4 en el repo: solo `agents.md` (2 en total), `contracts/README.md` (20), `documents/ESTANDARES.md` (1), `documents/SMOKE_MULTIGAME.md` (1) y `documents/STATUS.md` (2); los 8 + 5 de `deployment.test.mjs` y `publish.test.mjs` son de la TASK-2 (ya commiteados en `ebeefc1`). Las redirecciones de salida a archivos nuevos del scratchpad son las de las excepciones del handoff (`sed -n … > p1-texto-147-4.txt`, `awk 'NR>=1493 && NR<=1520' contracts/README.md > u25-antes-147-4.txt`, `gh api … > lib147.final.rs`, `cat anexo >> reporte`).
2. *Scripts auxiliares de la parte 4* (los diez `*-147-4.sh`, que la auditoría no ve porque viven en archivos escritos con Write): leídos por el orquestador; ninguno contiene `rm`, `git` que escriba, `docker`, `suiup`, `sudo`, Railway ni `sui client`; el único `sui` es `move build`/`move test` con la guarda de hash del binario 1.86.1 en el mismo comando y `printf 'n\n' |` delante; las únicas llamadas de red son las lecturas públicas de 4.9 (consulta GraphQL por `POST` a la API pública de testnet y `gh api` con `GET`).
3. *Cierre al recibir la parte*: HEAD `d66bff6`, exactamente cinco archivos modificados y ninguno sin seguimiento, sin stash, ningún proceso `sui`, 19000 libre, el 9000 ajeno con las mismas dos líneas de escucha, `~/.sui` con una sola entrada (`client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`), `~/.move` 229136, y los tres scripts auxiliares con los mismos sha256.
4. *Lectura completa*: el orquestador leyó entero el diff de los cinco documentos (212 líneas) y el reporte (1427 líneas, incluidos los anexos 4.0 a 4.10; las 309 líneas `PASS` y las 173 `✔` de `node --test` se contaron en vez de releerse una por una: 309 `PASS`, 0 fallos, 173 `✔`, 0 `✖`). **P-1 verbatim, verificada de forma independiente:** el texto extraído de `git show ef0e8c3:documents/HANDOFF_TOOLCHAIN_147.md` (línea 682, sin el `> `) aparece **una** vez como línea idéntica en `contracts/README.md` (`grep -cFx` = 1), y el hunk reemplaza solo el párrafo anterior.
5. *Aritmética recalculada*: `S1` = ⌈1 147 667 363 × 1,2⌉ = ⌈1 377 200 835,6⌉ = 1 377 200 836 MIST → 1,40 SUI; `S2` = 1,40 + 1,147667363 = 2,547667363 → 2,55 SUI; cobro de 1 061 000 262 = 1 061 000 000 + 2 622 000 − 2 621 738; `merge-coin` 1 000 000 + 1 976 000 = 2 976 000 y PTB 1 000 000 + 988 000 = 1 988 000; upgrade desde el saldo de dirección: storage −988 000 y rebate −987 901 ⇒ `R` −99 (86 313 200 − 87 301 200 = −988 000; 1 633 837 − 2 621 738 = −987 901). Todo coincide con lo que dicen el README y la tabla del reporte.
6. *Evidencia citada que el reporte dice no tener en anexo propio* (decisión (c) del DEV): el texto del rechazo del tramo (i) (`Gas selection failed … Gas budget: 1060000000 is lower than min: 1061000000`) **sí está en este archivo**, en la tabla de 2.5b y en la nota del orquestador de la parte 2 (F-1), y el primer intento de 2.8b con `--gas-coin` sin `@` (error de análisis del PTB, sin transacción ni digest) también está en la nota de la parte 2.
7. *Bundle*: `index-Bqk2BeEe.js`, 963 258 B, sha256 `4ac515b3…fa00`, es el mismo que consta en la parte 1 (1.5).
8. *§R-6 y control de direcciones sobre el reporte de la parte 4 y sobre las líneas `+` del diff de documentos*: grep 1: 29 valores distintos de 40 a 64 hex en el reporte (4 no estaban en `HEAD`: el SHA `d66bff6…` y tres IDs de objetos de partidas de la génesis desechable de G-2, `DOPEN`, `DA5` y `DA20`, que trae el anexo 4.8) y **0** en las líneas `+` del diff; grep 2: 14 valores `0x` + 8 o más hex en el reporte (IDs de paquete y de objeto de G-2, y los de `Move.lock`/`STATUS.md` ya citados) y 0 en el diff; grep 3: 1 línea en el reporte, la que cita el patrón, y 0 en el diff; grep 4: **0** en las dos. **C-7, solo conteos: 0 con cada uno de los siete conjuntos** (3, 7, 10, 5 de G-1, 15, 5 de G-2 y 20) sobre el reporte, **0** sobre cada uno de los 32 archivos `anexo-147-4.*.txt` (suma 0) y 0 sobre el diff. Nombres de usuario, de login y de sesión: 0. Palabras de cierre de issues: 0 y 0 (dos pasadas).

**Ediciones del orquestador sobre los documentos (no sobre el texto del DEV), ya en el mismo commit que las del DEV:** (1) `documents/STATUS.md`, fila "Siguiente": reescrita (la rama ya integró `master` y se re-midió; falta la revisión del MID y del MAYOR, la compuerta, la autorización nueva y el upgrade con el recorrido de UX del owner; P-1 editada; #98 se integra después, D-20261228-02); (2) `contracts/README.md`, U2.5: "época 1327" pasa a "épocas 1327 y 1328, el mismo precio" (el V-7 final dio 1328). **Y una edición posterior, en el commit de esta nota:** `documents/SMOKE_MULTIGAME.md`, fila P6, **A-7**: una cuenta que solo recibió SUI por faucet o por transferencia puede tener solo saldo de dirección; la app arma la apuesta con `splitCoins(gas)` y eso **no se midió con una cuenta así** (la localnet de #73 usó cuentas con monedas); se verifica en el primer `create` y el primer `accept` del recorrido de UX y, si falla, es un hallazgo de la app y no del contrato.

**Decisiones del orquestador sobre lo que pide el DEV (no hay STOP levantado).**

- **(a)** `S1` = 1,40 SUI y `S2` = 2,55 SUI **confirmados** como cifras del README (mínimo para un intento y recomendado para un intento y un reintento, en una sola fuente); la aritmética coincide (punto 5). Lo que haya que pedir o juntar lo calcula el orquestador **fuera del repo** con el saldo real del owner (C-6).
- **(b)** P-1 **editada**, verificada, y **no queda pendiente** (Q-8).
- **(c)** Las dos citas de la parte 2 se aceptan sin anexo nuevo (punto 6): el texto vive en este archivo.
- **(d)** La época: se actualizó a "épocas 1327 y 1328" (ver arriba).
- **(e)** Se guarda esta parte con sus anexos 4.0 a 4.10 (el reporte del DEV se transcribe sin editar) y el orquestador **corrió `audit_dev.sh`** (punto 1).
- **(f)** La lista de borrados del DEV es del orquestador y **solo con la autorización del dueño**: `<scratchpad>/g2-147`, los crudos `raw-147-*`, los conjuntos de direcciones y los temporales de las partes 3 y 4; **se pide al dueño después de la revisión del MID de esta parte**, porque el MID puede necesitar los conjuntos de direcciones y los crudos. Se conservan `capture.sh`, `forma.sh`, `audit_dev.sh`, `mkannex.sh` y los `anexo-147-*`.
- **(g)** Para el MID de la parte 4: revisar el diff de los cinco documentos contra lo medido (en particular las frases "medido en #73" contra "según el fuente del tag, no medido": el tramo (iii), la precedencia en el caso mixto, el cargo previo a un error temprano de la PV 147, la forma de `sui client upgrade` pagado desde el saldo de dirección en testnet) y regenerar `COMPUERTA_PREUPGRADE_MULTIGAME.md` para C″ (`ebeefc1`) con los datos de "Datos para la compuerta". El MAYOR revisa la evidencia de seguridad de las partes 3 y 4 juntas con la compuerta.

---

## Parte 4 — reporte del DEV (transcrito sin editar)

## Task completado: HANDOFF_MULTIGAME_147 — TASK-4 (punto de control 4, parte 4 de 4: runbook, documentos, costo y saldo, gates completos, V-7 final y datos para la compuerta)

**Solo se editaron documentos (5 archivos); código, tests y fixtures no cambian. Todos los gates están en verde con la 1.86.1 y Node 26; sin STOPs.** `contracts` 309 PASS con 0 avisos y 0 lints, `Move.lock`/`Published.toml`/`testnet.json` sin delta, `node --test` 173/173, `check` = `1 despliegue(s) válidos y coherentes con Published.toml`; `app` lint 0, typecheck 0, 97 archivos / 2138 tests / 0 fallos, bundle `index-Bqk2BeEe.js` de 963 258 B con el **mismo sha256** que en 1.5; `npm audit --omit=dev --audit-level=high` = 0. **Diferencia de cómputo o `storageCost` respecto de la PV 146: NO** (todas las cifras medidas en la PV 147 son iguales a las de la PV 146; la única diferencia de storage/rebate es la del upgrade pagado desde el saldo de dirección, que es una forma que la 146 no midió).

> Fecha de la corrida: 2026-12-28. Alcance de esta sesión: solo la TASK-4 (pasos 4.1 a 4.9). Las salidas de cada comando están en los anexos que siguen a este texto (cada una lleva su línea `$ <comando>` y `exit=<código>`); rutas y usuario sustituidos por `<repo>`, `<HOME real>`, `<scratchpad>`, `<SMOKE_DIR>` (= `<scratchpad>/g2-147`, que **no se tocó**), `<usuario>` y `<login GitHub>`; las cuentas por su rol o por `<cuenta G-2>`. Los anexos `anexo-147-4.*` se generaron con `mkannex.sh` (`sed` sin `-i` desde el crudo de `capture.sh` a un archivo nuevo; el original de cada uno es su `raw-147-4.*`, con rutas reales: **no se anexa**). La TASK-4 **no abrió ninguna localnet y no corrió ningún `sui` contra ninguna red**: solo `sui move build/test`, `node --test`, `npm`, `git` y las lecturas públicas de 4.9.

### Lo que el orquestador tiene que leer primero

1. **Edición de documentos (5 archivos, nada más; sin commit).** `contracts/README.md` (P-1 verbatim, "Dependencias del protocolo", fixtures del grupo D, sandbox, U2.1, U2.5, cota de U3, `:1168`, U5, "Recuperación", fixtures del script de upgrade), `agents.md` (`:316` y, por la extensión que autorizó el orquestador, `:232`), `documents/ESTANDARES.md` (solo el paréntesis de SEG-5), `documents/SMOKE_MULTIGAME.md` (`:112`, P4), `documents/STATUS.md` (las dos filas del snippet y la frase de `sui start` de H14). El diff completo de README está en el anexo 4.1f y el de los otros cuatro en el anexo 4.2b.
2. **P-1 (Q-8, `D-20261228-01`) editada tal cual** con el texto aprobado: el párrafo de `protocolVersion debe ser la PV del framework de Move.lock …` (hoy `:1247`; antes `:1236-1239`) se reemplazó entero; verificado con `git diff -U0` (un solo hunk, `@@ -1236,4 +1247 @@`) y con `grep -cFx` del texto extraído de `git show ef0e8c3:documents/HANDOFF_TOOLCHAIN_147.md` (línea 682) = **1** línea idéntica (anexo 4.1e). "Si es mayor" ya solo aparece en U2.1 (`:1476`), cuya semántica quedó intacta.
3. **U2.5 reescrita solo con lo medido y separando las tres cosas (H-1).** (1) Presupuesto en tres tramos: (i) por debajo de `P` + 1 000 000 = 1 061 000 000 se rechaza antes de firmar, sin digest y sin cobro (medido con 1 060 000 000); (ii) entre ese mínimo y el neto, se envía, falla con `InsufficientGas` y cobra **1 061 000 262 MIST**, **no el presupuesto entero** (medido con 1 100 000 000; el cobro no se extiende a todo el tramo); (iii) desde el neto, éxito (inferido del éxito con `B` > `R`, **no medido como tramo**). (2) Reintento fallido (`PackageIDDoesNotMatch` en el comando 1): **cobró 1 061 000 262**, "medido en #73". (3) Error temprano de la PV 147: **"según el fuente del tag `testnet-v1.86.1`, no medido"**. `:1512` (elección de moneda con saldo insuficiente) quedó con "no medido en #73".
4. **Saldo (Q-5), una sola fuente (moneda de gas o saldo de dirección), sin cifra de faucet ni saldo del owner:** `S1` = ⌈ máx(`B`, `E`, `R`) × 1,2 ⌉ = ⌈ 1 147 667 363 × 1,2 ⌉ = 1 377 200 836 MIST → **1,40 SUI**; `S2` = `S1` + máx(`B`, reintento 1 061 000 262) = 1,40 + 1,147667363 → **2,55 SUI** (aritmética con `jq -n` en el anexo 4.4). **Ninguna diferencia PV 146 → PV 147.** El README las trae como `S1` mínimo para un intento y `S2` recomendado; **la confirmación de `S2` es del orquestador** (Q-5).
5. **Upgrade pagado desde el saldo de dirección (2.8c, H-15), con la salvedad F-10 escrita:** medido con `test-upgrade` en la localnet (éxito, `payment` vacío, `E` = 1 146 667 363, `B` = 1 147 667 363, `R` = 1 145 679 363, 99 MIST menos que con moneda); **no medido**: la salida de `sui client upgrade` pagado así **en testnet**, que `publish.mjs upgrade` no se corrió con esa vía, el caso **mixto** y la cuenta real del owner. La **precedencia** (si el saldo de dirección cubre el presupuesto, la CLI lo usa aunque haya monedas; si no, usa las monedas; no se suman) está rotulada "según el fuente del tag, no medida en el caso mixto". **No escribí que la 1.86.1 elija varias monedas** (F-3): solo se conserva "la CLI acepta varias con `--gas`, pero este runbook no depende de eso".
6. **Juntar monedas (2.8b):** las dos formas, **ejecutadas**: `merge-coin` con tercera moneda 2 976 000 MIST; PTB `--merge-coins gas "[@<ID>]" --gas-coin "@<ID>"` 1 988 000 MIST; los IDs y `--gas-coin` llevan `@` (sin `@` en `--gas-coin` el PTB no se armó, sin transacción). La forma general sale de `ptb --help`, rotulada como ayuda.
7. **Reglas del nodo y cota de `ListEvents` con fecha y PV:** "medidas con la PV 147 (CLI `1.86.1`) en #73 (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28)", con la medición de la PV 146 como antecedente y "se re-verifican en cada task de toolchain que suba la PV" conservado (README "Dependencias del protocolo", `agents.md:316`, `ESTANDARES.md:32`). El texto del clique caliente se ubicó por su texto (`:996-1002` de la rama editada; antes `:988-993`), no en `:866-867` (P3-2).
8. **Grupo D (M-9, 3b-min):** el README dice que `duel-reads`, `duel-tx` y `duel-clock` **siguen por diseño** con `_meta.suiCliVersion` `1.86.0-dea419e6261a` y "medidas con la PV 146"; la frase de `duel-clock` **no** pasa a la PV 147 y agrega "verificada la identidad de bytecode de los 4 módulos de producción con la 1.86.1 en #73". C2 y C4 sí se midieron en la PV 147 (van abajo, en "Datos para la compuerta").
9. **V-7 final (4.9): PV 147, época 1328** (en 1.3 fue 1327), `referenceGasPrice` 1000, `MAX_PROTOCOL_VERSION` del tag 147, `manifest.json` máximo 146 sin entrada 147 (`lib.rs` y manifest **idénticos** byte a byte a los de 1.3), sin `testnet-v*` posterior a la 1.86.1: **S-1 no se levanta**.
10. **`check-deploy-image.sh`: justificado, no se corrió** (los dos comandos de 4.6 dan 0 y 0: ningún archivo del contexto cambió desde `C′`, y el bundle es idéntico).
11. **Lo que el orquestador debe resolver o saber:** (a) `documents/STATUS.md` fila "Siguiente" (`:205`) sigue diciendo que "la branch de #73 sigue en la 1.86.0" y cita `contracts/README.md:754-757`: es de M-12, no la toqué; (b) el texto de rechazo del tramo (i) y el del PTB sin `@` en `--gas-coin` viven en la parte 2 (la `<SMOKE_DIR>` de G-1 ya no existe, así que no puedo re-pegarlos en un anexo nuevo; ver "Riesgos"); (c) deslices míos de C-13 (un `echo` real y dos símbolos `echo_`), declarados en "Desviaciones".
12. **Nada en segundo plano, nada borrado por el DEV, `~/.sui` idéntico, 19000 libre, 9000 ajeno igual, sin `rm`.**

### Branch (con SHA corto del HEAD) y árbol de partida

- Worktree `<repo>`, rama `feature/issue-73-multigame`, **HEAD `d66bff6`** (`d66bff6867d6b943080e79c1e0cfc3efb06f54c6`): C-2 cumplido; `git status --porcelain --untracked-files=all` = 0 y `git stash list` = 0 al arrancar (anexo 4.0). El último commit que toca `contracts/sources`, `tests`, `Move.toml` o `Move.lock` sigue siendo el de #85 (`4e14f1e`, la fusión; `git log --oneline -3` de esas rutas, anexo 4.0): ningún commit de la serie de #73 los modificó desde entonces.
- **Sin `git fetch`** (lo prohibía el mensaje): `git rev-parse origin/master` = `11dc6bf40caa62133b4d2eba8e52c61e35de4c83` (= el esperado) y `git diff origin/master...HEAD --stat | tail -1` = `154 files changed, 51492 insertions(+), 530 deletions(-)`; `origin/master` es ancestro de `HEAD` (anexo 4.0). S-2 no se levanta.
- Scripts auxiliares: `sha256sum` completo de `capture.sh` `a60728ef3ca450ef67fdbab7b3c9723c0bae65a22f16192efe43467bbb23e396`, `forma.sh` `1f367e0b8341964ecea9163e37985e6d000ff0c410dce5952738d9c4612a7e7d` y `audit_dev.sh` `dff8ab1afa2d028547da1e06ca14ff5c8fcf302dc8a804919cc18e9e1f83697c`: los tres coinciden con el mensaje de reanudación (anexo 4.0). S-10 no se levanta.
- Node `v26.13.0`; CLI `sui 1.86.1-a303423c9359` (el binario `suiup` de hash `2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c` se comprobó **en el mismo comando** de cada `sui move`, anexos 4.5a-4.5c; `printf 'n\n' |` delante de cada `sui`).
- Puertos y guardas al arrancar: 19000 libre (conteo 0), 9000 ajeno igual a la línea base de la parte 3 (`diff` sin salida), `~/.sui/sui_config/`: solo `client.yaml`, 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`; `du -sk <HOME real>/.move` = 229136; ningún proceso `sui` vivo (anexo 4.0).

### Archivos modificados/creados

`git status --porcelain --untracked-files=all` y `git diff --stat` al entregar (anexo 4.7a; sin archivos nuevos en el repo):

```
 M agents.md
 M contracts/README.md
 M documents/ESTANDARES.md
 M documents/SMOKE_MULTIGAME.md
 M documents/STATUS.md
 agents.md                    |   8 +--
 contracts/README.md          | 151 +++++++++++++++++++++++++++----------------
 documents/ESTANDARES.md      |   2 +-
 documents/SMOKE_MULTIGAME.md |   2 +-
 documents/STATUS.md          |   4 +-
 5 files changed, 105 insertions(+), 62 deletions(-)
```

Exactamente los cinco de §6 (4.1, 4.2 y 4.8) y la extensión de `agents.md:232` autorizada. **No se tocó** `contracts/sources`, `tests`, `Move.toml`, `Move.lock`, `Published.toml`, `deployments/testnet.json`, `scripts/{publish,deployment}.mjs`, ninguna fixture ni test, `app/**`, `ci.yml`, `COMPUERTA_PREUPGRADE_MULTIGAME.md`, `DECISIONES.md`, `PLAN_MULTIGAME.md`, `HANDOFF_*`, `REPORTES_*` ni el resto de `ESTANDARES.md` (`git diff --exit-code HEAD` sobre las rutas protegidas = 0, anexo 4.7a).

### Qué se implementó (3 líneas máx)

- `contracts/README.md`: P-1 con el texto aprobado; reglas del nodo con su PV; U2.1 con la 1.86.1/PV 147; U2.5 y la cota de U3 con las cifras medidas (`E`/`R`/`B`/`P`, tres tramos de presupuesto, reintento, formas de juntar monedas, upgrade desde el saldo de dirección, `S1`/`S2` en una sola fuente), separando "medido en #73" de "según el fuente del tag, no medido".
- `agents.md` (`:316`, `:232`), `ESTANDARES.md` (paréntesis de SEG-5), `SMOKE_MULTIGAME.md` (P4) y `STATUS.md` (dos filas de baselines de la PV 147 y la frase de `sui start` de H14) al día.
- Gates completos de `contracts`, `scripts` y `app` con la 1.86.1 y Node 26, V-7 final y los datos para la compuerta (M-11).

### Tests y gates (output pegado COMPLETO en los anexos; paths con placeholders)

- **Tabla ruta → viejo → nuevo de cada literal:** no aplica en la TASK-4 (no se cambia ningún literal de scripts ni de `app`); lo editado son textos de documentos (anexos 4.1f y 4.2b).
- **Contracts (1.86.1)**, cada gate por `capture.sh` con el hash del binario en el mismo comando:
  - `sui move build -e testnet --warnings-are-errors`: exit 0, sin avisos (anexo 4.5a). `… --lint --warnings-are-errors`: exit 0, sin avisos ni lints (anexo 4.5b).
  - `sui move test -e testnet --warnings-are-errors`: **`Total tests: 309; passed: 309; failed: 0`**, exit 0 (anexo 4.5c, completo; 309 líneas `PASS`).
  - `cmp contracts/Move.lock Move.lock.antes` y `git diff --exit-code -- Move.lock Published.toml deployments/testnet.json`: exit 0 los dos, **sin delta** (anexo 4.5d).
  - `node --test scripts/*.test.mjs` (Node `v26.13.0`): **tests 173, pass 173, fail 0**, cancelled 0, skipped 0, todo 0 (anexo 4.5e, completo).
  - `node scripts/publish.mjs check`: **`1 despliegue(s) válidos y coherentes con Published.toml`** (anexo 4.5f).
  - `git status` y `git diff --stat` tras los gates de `contracts`: solo los cinco archivos de documentos (anexo 4.5g).
- **App (Node 26):** `npm ci` (293 paquetes añadidos, 295 auditados; el aviso de vulnerabilidades del propio `npm`: 13, 10 *moderate* + 1 *high* + 2 *critical*; anexo 4.5h), `npm audit signatures` (292 firmados, 143 con atestaciones; anexo 4.5i), **`npm audit --omit=dev --audit-level=high`: `found 0 vulnerabilities`, exit 0** (anexo 4.5j), `npm audit` completo informativo (`{"info":0,"low":0,"moderate":10,"high":1,"critical":2,"total":13}`, solo desarrollo, el *high* es `parse5` como en 1.4; sin `npm audit fix`; anexo 4.5k), `npm run lint -w app` y `npm run typecheck -w app`: exit 0 los dos (anexo 4.5l), **`npm test -w app`: 97 archivos, 2138 tests, 0 fallos** (anexo 4.5m), **`VITE_SUI_NETWORK=testnet npm run build -w app`: `index-Bqk2BeEe.js` 963 258 B, sha256 `4ac515b35eefad58e30f22616ecade8f8bd1fdac9fe06291f335e62280c9fa00` = el de 1.5** (anexo 4.5n); `git status`/`git diff --stat` solo con los cinco archivos (anexo 4.5o).
- **`check-deploy-image.sh` (4.6, anexos 4.6 y 4.6b):** (1) `git diff --name-only 6f89dc3c3ae762348c189e9a8165cfc11d2983b8 -- Dockerfile .dockerignore .npmrc .nvmrc package.json package-lock.json app contracts/scripts/publish.mjs contracts/scripts/deployment.mjs contracts/Published.toml contracts/deployments/testnet.json ':(exclude)app/scripts'` = **0 archivos**; (2) `git ls-files --others --exclude-standard -- app ':(exclude)app/scripts'` = **0 archivos**. Comparan el árbol de trabajo (no `C′..HEAD`). **Ambos vacíos ⇒ se justifica y no se corre** (la CI lo corre sobre el PR igual): ningún archivo del contexto de la imagen cambió desde `C′`, y el bundle idéntico de 4.5 lo respalda. No se ejecutó `rmi`, `rm` ni `prune`.
- `actionlint`: **no se corrió** (no se editó `ci.yml`, 4.3).
- Al cierre: `git diff --stat`, `git status --porcelain --untracked-files=all`, `git stash list` (0) y `du -sk <HOME real>/.move` = 229136 antes y después (anexo 4.7a).

### Verificación manual / smoke (4.1 a 4.9)

**4.1 `contracts/README.md` (anexos 4.1e, 4.1f, 4.1g).** Cada pasaje se ubicó por su texto; las líneas de abajo son las de la rama editada (hoy; antes entre paréntesis).
- **(a) "Dependencias del protocolo" (`:985-1008`, antes `:978-998`).** Regla 1 (restricción posterior a `Random`): "medida con la **PV 147 (CLI `1.86.1`) en #73** (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28; la medición anterior, con la PV 146 y la CLI `1.86.0`, dio el mismo resultado)", con la forma real del atacante medido en 3.3: `[SplitCoins, accept, house::fees_collected]` → `Client specified an invalid argument … Commands following a command with Random can only be TransferObjects or MergeCoins`, en el dry run y enviado (anexo 3.5 de la parte 3); el control se acepta. Regla 2 (clique caliente): la misma redacción con la PV 147, el sandbox "extraído de este README" y `InvalidArgumentToPrivateEntryFunction` en el comando 1 (AT-1/2/3, 0 eventos, gas 1 000 000 de cómputo, D1 `Active`; CT-1 éxito). Cota de `ListEvents`: PV 147, 10 sí / 11 `INVALID_ARGUMENT` / prefijo sí. **"se re-verifican en cada task de toolchain que suba la PV" se conserva.** Las **tres fixtures del grupo D** (párrafo nuevo antes de la tabla de `fixtures/duel-*`, `:599-603`): siguen por diseño con `_meta.suiCliVersion` `1.86.0-dea419e6261a` y "medidas con la PV 146"; la fila de `duel-clock` (`:609`) conserva la PV 146 y agrega "no se recapturó con la PV 147; verificada la identidad de bytecode de los 4 módulos de producción con la 1.86.1 en #73".
- **(b) U2.1 (`:1474-1476`, antes `:1465-1468`):** "la CLI `1.86.1` cubre la PV 147", semántica intacta (la PV de testnet debe ser ≤ la máxima de la CLI; si es mayor, no se sigue). Menciones vigentes de "1.86.0"/"PV 146" clasificadas con el grep de 1.6 (anexo 4.7a): `:18` (tabla de archivos: `1.86.1`), `:1699` (forma de las fixtures de TASK-1a: "1.86.0 (PV 146) y 1.86.1 (PV 147)", mediciones pasadas conservan su PV) y `:1711` (el upgrade de las fixtures del script, ahora `1.86.1` (PV 147)) cambiaron; `:658` (sandbox "tal como compiló con la CLI `1.86.0`", medición pasada) conserva su PV; `:1178` (antes `:1168`), `:1607` (antes `:1566`) y `:1660` (antes `:1619`) se reescribieron con el cobro medido. **`:1225` (antes `:1214`) ya dice `1.86.1-a303423c9359`: V, verificado sin editar** (anexo 4.1g).
- **(c) U2.5 (`:1494-1553`, antes `:1486-1513`), cota de U3 (`:1566-1572`, antes `:1526-1530`) y las frases de `:1178`, `:1607` y `:1660`** con lo medido: ver "Costos y saldo" y los puntos 3 a 6 de arriba. La cota de STOP de U3 se rotula con "`E` = 1 146 667 363 MIST (medido con la PV 147, CLI `1.86.1`, en #73)" **también porque la cifra no cambia**; el texto "tres mediciones" se cambió por "la misma cifra en las mediciones de la localnet con la PV 146 y con la PV 147; con el pago desde el saldo de dirección el dry run dio la misma". El `referenceGasPrice` de testnet pasa de "época 1314" a "leído el 2026-12-28 (época 1327)".
- **(d) Sandbox (`:658-661`):** una frase: "**compiló sin ajustes con la CLI `1.86.1` en #73 (147)**, con los mismos tres avisos" (3b.1 lo verificó: hash `38fa6bfea70adf27…`, tres avisos `WC09014`, `WC09014`, `WC09011`; anexo 3.9 de la parte 3). El bloque no se reescribió.
- **(e) P-1:** editada (ver punto 2 de arriba). `git diff -U0 -- contracts/README.md`: 16 hunks, el de P-1 es `@@ -1236,4 +1247 @@` (anexos 4.1e y 4.1f). 52 vallas de código antes y después; `git diff --check` = 0 líneas.

**4.2 Otros documentos (anexos 4.2, 4.2b).** `agents.md:316` (cota de `ListEvents`: "medida de nuevo con la PV 146, CLI `1.86.0`, y con la **PV 147, CLI `1.86.1`**, en #73: re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28"; 3.3 (c) lo confirmó). `agents.md:232`: "`sui start` sale terminado por la señal ante SIGTERM (código 143 o 144 según el arnés); … Lo que vale es: `kill -0` falla, con un puerto distinto de 9000 el `ss -ltn | grep -c ':<puerto> '` da 0, el 9000 sigue como estaba y no queda ningún `sui` vivo" (sin atribuirlo a la CLI ni a una versión). `documents/ESTANDARES.md:32`: solo el paréntesis, "medidas con la PV 147 en #73 —restricción posterior a `Random` y clique caliente— y **re-verificadas en cada task de toolchain que suba la PV**" (3.3 (a) y 3b.4 las midieron). `documents/SMOKE_MULTIGAME.md:112` (P4): `1.86.0-dea419e6261a` → `1.86.1-a303423c9359`; `:16` y la parte localnet son historia, sin tocar. El grep de `pre-vuelo` (anexo 4.2) solo acierta en `DECISIONES.md:221` y `:312`, `SMOKE_MULTIGAME.md:110` y `STATUS.md:170`: ninguno afirma algo que lo medido contradiga.

**4.3 `ci.yml` (anexo 4.3).** `git diff origin/master -- .github/workflows/ci.yml`: **3 líneas cambiadas** (`3 insertions(+), 3 deletions(-)`, en el hunk `@@ -243,12 +243,12 @@`: el aviso "CLI atrasada", el veredicto "lock atrasado" y su aviso); `git status -- .github` = 0 (no se editó). No hay TASK de `ci.yml` y `actionlint` **no** se corrió.

**4.4 Costo y saldo (anexo 4.4 y "Costos y saldo").** Ver abajo.

**4.5 Gates completos y 4.6 `check-deploy-image.sh`.** Ver "Tests y gates".

**4.7 Controles finales (anexos 4.7a, 4.10).**
- `git diff --stat` = solo los cinco archivos de §6 (arriba). **Anti-fuga de 3b.7 otra vez** (sin `-i`): líneas `+` de `git diff -U0 -- contracts/sources contracts/tests` con `SANDBOX|testgame` = **0**; archivos nuevos en `contracts/sources`/`tests` = **0**; `git diff --exit-code -- contracts/sources contracts/tests` = 0; en `app/src` = **0**; también sobre todo el ciclo (`git diff -U0 origin/master...HEAD -- contracts/sources app/src`) = **0**.
- **Valores viejos de G-1** (`git grep -nI -F -f viejo-g1-patrones.txt`, los 17 patrones incluidos los prefijos de 6 caracteres): fuera de `documents/`, **solo** los permitidos por el mapa: `contracts/fixtures/{duel-clock,duel-reads,duel-tx,game-reads,game-tx,house-admin}.localnet.json` (`suiCliVersion` `1.86.0-dea419e6261a`; el grupo D por diseño, M-9; los otros tres sin tocar), `deployment.test.mjs:43` (`SUI_CLI_VERSION`), `publish.test.mjs:69` (`N`), `contracts/scripts/fixtures/localnet.deployment.json:14` (fixture de forma de TASK-1a) y `contracts/README.md:603` (mi frase nueva que **cita** ese valor). En `documents/`: solo historia y artefactos del ciclo (`COMPUERTA_PREUPGRADE_MULTIGAME.md` 6, `HANDOFF_MULTIGAME_146.md` 10, `HANDOFF_MULTIGAME_147.md` 7, `REPORTES_MULTIGAME_146.md` 62, `REPORTES_MULTIGAME_147.md` 264, las dos `REVISION_*` 2 y 1, `STATUS.md` 7: filas de baselines viejas y H1/H13/H14, que son historia). **Ninguna afirmación vigente fuera del mapa: S-9 no se levanta.** El grep de 1.6 sobre lo que esta tarea tocó (`1\.86\.0|dea419e6261a|PV 146|PV146|29e4faac`) solo acierta en citas históricas rotuladas con su PV (mediciones de la 146, `agents.md:82` "antes `1.86.0`"), en la frase del grupo D y en filas históricas de `STATUS.md` (anexo 4.7a).
- Guardas: `~/.sui` idéntico (`client.yaml` 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`, 1 archivo en `sui_config` y 1 en `~/.sui`), `git stash list` = 0, `du -sk <HOME real>/.move` = 229136 (igual que al empezar y que en 1.2), `pgrep -c -x sui` = 0, 19000 libre, 9000 ajeno igual. **Ningún `rm` en la transcripción** (el DEV no borra; `npm ci` borra y repone `node_modules` por su cuenta, como en 1.4).
- §R-6 y control de direcciones (C-7): ver "§R-6".

**4.8 `documents/STATUS.md` (M-12).** Se insertaron **dos filas** arriba de las de #73-PV146 de la tabla "Baselines de gates" (`:56-57`) y se cambió la frase de H14 (`:173`, antes `:171`). Fila 1: "re-medición de #73 sobre la PV 147 @ `feature/issue-73-multigame`, CLI `1.86.1-a303423c9359`, Node `v26.13.0`, 2026-12-28": 309 PASS, bytecode idéntico entre 1.86.0 y 1.86.1, sin delta de `Move.lock`/`Published.toml`/`testnet.json`, `node --test` 173/173, `app` 0/0/2138 tests en 97 archivos, bundle `index-Bqk2BeEe.js` 963.25 kB, `deploy-image` justificado, `npm audit` completo **13** (producción 0), testnet PV 147 (época 1328). Fila 2: "localnet aislada G-1 y G-2 …, v1 con `1.83.0-16d2dc1e05ed` y red y upgrade con `1.86.1-a303423c9359` (PV 147 medida)": los costos, los dos puntos de presupuesto, el reintento, el upgrade desde el saldo de dirección (con la salvedad de que `sui client upgrade` en testnet no se midió), `S1`/`S2`, las reglas del nodo, SEG-5, el clique caliente, el grupo D no sustantivo y `sui start` terminado por señal (143 o 144 según el arnés). Sin recuentos de contenedores o imágenes del host; no se tocó "Siguiente" ni ninguna otra fila (anexo 4.2b).

**4.9 V-7 final y datos para la compuerta (anexos 4.9a-4.9c).** GraphQL público (POST de consulta) `{"data":{"epoch":{"epochId":1328,"protocolConfigs":{"protocolVersion":147}}}}` y `referenceGasPrice` `"1000"`; release `testnet-v1.86.1` `[false,false,"2026-12-15T20:01:35Z"]` y la lista de los cinco últimos `testnet-v*` (el más nuevo es el `testnet-v1.86.1`); `lib.rs` y `manifest.json` del tag releídos con `gh api` GET a archivos nuevos y comparados con `cmp` contra los de 1.3 (**idénticos**, 300 900 y 107 340 B); `MAX_PROTOCOL_VERSION` 147; `manifest.json` máximo 146, `.["147"]` = `null`, `.["146"].git_revision` = `2177079a531428cdd05fc726d1fe539ea82ca34c` (el de `Move.lock`). **PV = 147: S-1 no se levanta.** Los datos para la compuerta están abajo.

### Tabla de §8 (las 26 filas; la 26 se completa aquí)

| # | Veredicto | Evidencia (parte y anexo) |
|---|---|---|
| 1 | **PASA** | parte 1 (1.1a-1.3c): PV 147, época 1327, `MAX_PROTOCOL_VERSION` 147, sin entrada 147, changelog; hashes de los cuatro binarios antes de ejecutar. **Repetido al cierre (4.9, anexos 4.9a-4.9c): PV 147, época 1328** |
| 2 | **PASA** | parte 1 (1.2g-1.2i): cuatro hashes de bytecode idénticos entre 1.86.1, 1.86.0 y REPORTES_146 |
| 3 | **PASA** | parte 2 (2.1): receta P, guardas, PV de G-1 por gRPC = 147 |
| 4 | **PASA** | parte 2 (2.2): cliente 1.83.0 contra el nodo 1.86.1 anda (solo el aviso de PV 140) |
| 5 | **PASA** | parte 2 (2.3): publicar v1 1 041 000 000 / 46 246 000 / 0 / 1 088 246 000, igual que la PV 146 |
| 6 | **PASA** | parte 2 (2.5): `E` = 1 146 667 363 |
| 7 | **PASA** | parte 2 (2.5b): (a) 1 060 000 000 rechazado al firmar, sin digest, saldo igual; (b) 1 100 000 000 enviado, `InsufficientGas`, cobra 1 061 000 262; ninguno con éxito (S-5 no) |
| 8 | **PASA** | parte 2 (2.6, 2.7): versión 2, mismo `UpgradeCap`, 24 `typeOrigins` = cadena, `House` intacta, sin delta; `R` 1 145 679 462, `B` 1 147 667 363, `P` 1 060 000 000 |
| 9 | **PASA** | parte 2 (2.7): `record --upgrade` idéntico a la variante A; `check` = `2 despliegue(s)…` |
| 10 | **PASA** | parte 2 (2.8, 2.8b): reintento `PackageIDDoesNotMatch`, cobra 1 061 000 262; las dos formas de juntar monedas: 2 976 000 y 1 988 000; formas de TASK-1a iguales (largo de arreglo declarado) |
| 10b | **PASA** | parte 2 (2.8c): upgrade pagado desde el saldo de dirección, `payment` vacío, `E` = `E_ctl`, `B` = `E` + 1 000 000, `R` 1 145 679 363 (= `R` − 99); sin S-14 |
| 11 | **PASA** | parte 2 (2.9) y, con todo editado, esta parte (anexos 4.5e y 4.5m): `node --test` 173/173; app 97 archivos / 2138 tests / 0 fallos |
| 12-25 | **PASA** | parte 3 (anexos 3.1-3.13), con la rama 3b-min (M-9): ver la tabla de la parte 3 (filas 12 a 25) |
| 26 | **PASA, con la diferencia ya declarada del código de `sui start`** | V-7 final (anexos 4.9a-4.9c): PV 147, época 1328, `referenceGasPrice` 1000, sin release posterior; 19000 libre y 9000 ajeno igual (anexo 4.7a); `~/.sui` idéntico (`ef12fd09615f`); `contracts/deployments` = solo `testnet.json` (`localnet.json` ausente); nada en segundo plano (`pgrep -c -x sui` = 0); **ningún `rm`**. `sui start` terminó con **144 en G-1 y 143 en G-2** (terminado por señal; el texto de `agents.md:232` y de H14 ya lo dice así, sin atribuirlo a una versión) |

### Costos y saldo (4.4; todas las cifras en MIST, iguales a las de la PV 146)

| Operación | Cómputo | Storage | Rebate | `E` | `R` (neto) | `B` | `B − E` | `P` (módulos + deps) |
|---|---|---|---|---|---|---|---|---|
| Publicar v1 (1.83.0), G-1 y G-2 | 1 041 000 000 | 46 246 000 | 0 | — | 1 087 246 000 | 1 088 246 000 | — | — |
| Upgrade v1→v2, G-1 (variante A) y G-2 (variante B) | 1 061 000 000 | 87 301 200 | 2 621 738 | 1 146 667 363 | 1 145 679 462 | 1 147 667 363 | 1 000 000 | 1 060 000 000 (4 + 2) |
| Upgrade pagado desde el saldo de dirección (G-1, `test-upgrade`) | 1 061 000 000 | 86 313 200 | 1 633 837 | 1 146 667 363 (= `E_ctl`) | 1 145 679 363 | 1 147 667 363 | 1 000 000 | 1 060 000 000 |
| Upgrade del sandbox v2→v3, G-2 | 1 071 000 000 | 93 989 200 | 2 621 738 | 1 163 355 363 | 1 162 367 462 | 1 164 355 363 | 1 000 000 | 1 070 000 000 (5 + 2) |
| Sonda 2.5b (a): `--gas-budget` 1 060 000 000 | rechazado antes de firmar (mínimo 1 061 000 000), sin digest y sin cobro | | | | 0 | | | |
| Sonda 2.5b (b): `--gas-budget` 1 100 000 000 | 1 061 000 000 | 2 622 000 | 2 621 738 | | **1 061 000 262** (`InsufficientGas`) | | | |
| Reintento con el pubfile viejo (comando 1) | 1 061 000 000 | 2 622 000 | 2 621 738 | | **1 061 000 262** (`PackageIDDoesNotMatch`) | `gasData.budget` 1 062 988 163 | | |
| `merge-coin` con tercera moneda de gas | 1 000 000 | 1 976 000 | 0 | | 2 976 000 | | | |
| PTB `--merge-coins gas "[@ID]" --gas-coin "@ID"` | 1 000 000 | 988 000 | 0 | | 1 988 000 | | | |

- **PV 146 → PV 147: ninguna diferencia** en ninguna fila de cómputo, storage ni rebate (la diferencia del upgrade desde el saldo de dirección, storage −988 000 y rebate −987 901, es de una forma que la PV 146 no midió y no se explicó más que por la predicción de la regla 2.8c (7); "sin explicar" en cuanto a causa). `computationCost − (1 000 000 + P)` = 0 en las tres mediciones de `P` (4 módulos + 2 dependencias dos veces; 5 + 2 en el sandbox: cuentan **todos** los módulos del paquete). `gasData.price` = 1000 = `referenceGasPrice` de testnet (época 1327 en 1.3, 1328 en 4.9): relación de precios 1, el factor no sube.
- **`S1`** = ⌈ máx(`B`, `E`, `R`) × 1,2 ⌉ = ⌈ 1 147 667 363 × 1,2 ⌉ = 1 377 200 836 MIST → al alza a 0,05 SUI = **1,40 SUI**, en **una sola fuente** (una moneda de gas **o** el saldo de dirección; con solo monedas rige "una sola moneda"): el mínimo para un intento. **`S2`** = `S1` + máx(`B`, costo medido del reintento 1 061 000 262) = 1,40 + 1,147667363 = 2,547667… → al alza a 0,05 SUI = **2,55 SUI**: la cifra **recomendada** (un intento y un reintento). La regla (ii) (sin reintento) queda solo como dato. Sin cifra de faucet y sin el saldo del owner: lo que hay que pedir (la cifra elegida menos lo disponible, más el gas de juntar monedas medido —2 976 000 o 1 988 000— y ≈ 0,05 SUI por cuenta para el smoke) lo calcula el orquestador fuera del repo (C-6). Atenuante: `publish.mjs upgrade` corta si su dry run falla, así que un intento fallido pagado es poco probable, no imposible. **Nunca se recomienda un `--gas-budget` manual por debajo de lo que 2.5b midió** (README: "al menos el `B` del dry run de U3"). La cifra que manda en testnet es la del dry run de U3.
- **Separación (H-1):** *medido en #73:* los tres tramos con los dos puntos de 2.5b, el reintento fallido, las dos formas de juntar monedas, el upgrade desde el saldo de dirección con `test-upgrade` en la localnet. *Según el fuente del tag `testnet-v1.86.1`, no medido:* el cargo previo de la PV 147 a un error temprano; la precedencia en el caso mixto. *No medido:* el tramo (iii) como tramo; la salida de `sui client upgrade` pagado desde el saldo de dirección en testnet; la selección de monedas con saldo insuficiente (`:1512`); que la 1.86.1 elija o sume varias monedas (solo la 1.83.0 mostró 5 al publicar v1, parte 2).

### Control de direcciones de cuenta, solo conteos, y guardas

- Conjuntos (no se imprimen): `direcciones-g2.txt` de tamaño **5**; `direcciones-todas-147-3.txt` de tamaño **20**. `grep -cFf` sobre `git diff -U0` completo (los cinco archivos de documentos) y sobre **este reporte armado**, con los dos conjuntos: ver "§R-6" (todos = 0). Sobre **cada uno de los anexos `anexo-147-4.*`** = 0 (verificado al generarlos, 31 de 31). No hay archivos nuevos en el repo; `git ls-files --others --exclude-standard` = 0.
- Guarda de `~/.sui/sui_config/` (solo `stat`, `ls`, 12 hex de `sha256sum`; nunca `cat`): al arrancar (anexo 4.0), tras la edición y los gates (anexo 4.7a) y al armar este reporte (anexo 4.10): **idéntica** (244 B, `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`).

### Desviaciones del handoff (o "ninguna")

- **Qué cambió:** (1) el arranque (C-2) se corrió como un script (`c2-147-4.sh`) por `capture.sh`, en vez de comandos sueltos; (2) los dos comandos de 4.6 se corrieron primero **juntos** en un `bash -c` (salida vacía, anexo 4.6) y después **por separado con `wc -l`** (0 y 0, anexo 4.6b), para que cada uno diera su propio dato; (3) el anexo de los PTB (P3-7) salió en dos pasos: el primero (4.8) cortó la función `txr` de `lib.sh` en la línea 27 y la cola (líneas 28-31) está en el anexo 4.8b (no se editó a mano ningún anexo; el original nuevo es otro `sed -n`); (4) `lib.rs` y `manifest.json` del tag se releyeron con `gh api` GET **a archivos nuevos** (`lib147.final.rs`, `manifest147.final.json`; redirección del propio comando) y solo la comparación pasó por `capture.sh`; (5) el párrafo de U2.5 se reorganizó en viñetas (el contenido previo, incluida la frase de `:1512`, se conserva; lo reescrito es lo que el handoff manda); (6) en H14 de `STATUS.md` quité la lista de versiones ("1.83, 1.84, 1.86.0 y 1.86.1") al cambiar "código 144" por "143 o 144 según el arnés", porque el mensaje del orquestador pide no atribuirlo a una versión; el paréntesis histórico (cuándo se midió el 144) quedó como estaba; (7) en `contracts/README.md:1178` el texto "no medido en #73" pasa a "medido en #73 con la PV 147" también para el reintento, porque 2.8 lo midió.
- **Deslices de C-13 (los declaro todos; el recuento lo da `audit_dev.sh`, no afirmo ninguno):** (a) un `echo done` real **a pantalla** pegado al final de la primera llamada de la sesión (la de `c2-147-4.sh`); (b) dos símbolos sin efecto con el prefijo `echo_` (`echo_=0` dentro de un `for` de inspección de la cabecera de `raw-147-1.3*`, y `&& echo_=0` tras un `cmp` de `REPORTE_MULTIGAME_147.txt` contra `_parte1`): no son llamadas a `echo` pero el patrón del auditor puede rozarlas; (c) `printf 'n\n' |` delante de cada `sui` (excepción (iii)), incluido el de `c2-147-4.sh` y los de `gates-contracts-147-4.sh`. No escribí ningún texto a mano con heredoc, `sed -i`, `node -e`, `python3 -c`, `tee` o `awk` con redirección; los scripts auxiliares (`c2-147-4.sh`, `gates-contracts-147-4.sh`, `gates-app-147-4.sh`, `ptb-raw-147-4.sh`, `v7-147-4.sh`, `s1s2-147-4.sh`, `final-147-4.sh`, `mk-annexes-147-4.sh`, `r6-147-4.sh`) se escribieron con Write; las redirecciones de salida a archivos nuevos son las de las excepciones (ii) y (iv) (`sed -n … > p1-texto-147-4.txt` con el texto de P-1 extraído de `git show ef0e8c3:…`, `awk`/`sed` de la copia `u25-antes-147-4.txt` del texto viejo de U2.5, `gh api … > lib147.final.rs`, `cat anexo >> reporte`).
- **Por qué (motivo técnico):** (1)-(4) y (7) son de forma y no cambian ninguna evidencia; (5) y (6) son consecuencia del mensaje del orquestador (separar tres cosas; no atribuir a la CLI); los deslices son errores míos de tecleo.
- **Verificación extra realizada:** extracción del texto de P-1 desde `ef0e8c3` y `grep -cFx` de línea idéntica en el README; conteo de vallas de código del README antes y después (52 y 52); `git diff --check` = 0; mismo `sha256` del bundle que en 1.5; V-7 final con `cmp` de `lib.rs` y `manifest.json` contra los de 1.3; el anti-fuga también sobre todo el ciclo (`origin/master...HEAD`).

### Riesgos / pendientes

- **Citas que no tienen un anexo propio:** el texto de rechazo del tramo (i) (`Gas selection failed … Error checking transaction input objects: Gas budget: 1060000000 is lower than min: 1061000000`) y el hecho de que `--gas-coin` sin `@` no armó el PTB están en el reporte de la parte 2 (que el orquestador y el MID revisaron), pero su salida cruda vivía en la `<SMOKE_DIR>` de G-1 (`probe-a.out`, `merge2.dry.err`), que el orquestador ya borró; el anexo 2.5b de la parte 2 trae solo el recuento de líneas y el saldo (idéntico antes y después), y el anexo 2.8b trae el `jq: parse error` posterior. El README cita el texto del tramo (i) como en la parte 2 y dice del PTB solo "no se armó (sin transacción)". Si el orquestador prefiere exigir el anexo, habría que repetir esas dos sondas (otra génesis).
- **El tramo (iii)** (desde el neto, éxito) se **infiere** del éxito con `B` > `R`; no se midió un presupuesto entre `R` y `B`: el README lo dice así.
- **El error temprano de la PV 147** (cargo previo) sigue "según el fuente del tag, no medido".
- **`S2` = 2,55 SUI** es la cifra recomendada del README; la confirmación (Q-5) es del orquestador. Si cambia la regla, hay que reeditar U2.5 (`:1495` y `:1506-1508`) y la fila de STATUS.
- **`documents/STATUS.md` "Siguiente" (`:205`)** sigue desactualizada (M-12: la actualiza el orquestador).
- **La época** del `referenceGasPrice` que cita U2.5 es la de 1.3 (1327); el V-7 final dio 1328 con la misma PV y el mismo precio.
- Quedan sin cambios, por diseño, las 3 fixtures del grupo D con `1.86.0-dea419e6261a` (M-9); si el MAYOR exige re-medir C1, C3, C5-C8 o `duel-clock`, es otra corrida de G-2.

### STOPs levantados y decisiones que pide al orquestador

- **STOPs levantados: ninguno** (revisados sin disparo: S-1 (PV de testnet 147 en 4.9), S-2 (HEAD, árbol, `origin/master`), S-9 (valores viejos solo donde el mapa los permite), S-10 (hashes de scripts), gates de 4.5 en verde, `npm audit --omit=dev` = 0).
- **Decisiones pedidas:** (a) **confirmar `S1` = 1,40 SUI y `S2` = 2,55 SUI** y que el README las trae como "mínimo" y "recomendado" en una sola fuente (Q-5); (b) **tomar nota de que P-1 quedó editada tal cual** (Q-8) y no queda pendiente; (c) decidir si acepta que las dos citas de la parte 2 (tramo (i) y PTB sin `@`) se queden sin anexo nuevo; (d) **guardar esta parte** (con los anexos 4.0 a 4.10) en `documents/REPORTES_MULTIGAME_147.md`, correr `audit_dev.sh` y pasar al MID/MAYOR (la compuerta de C″ la regenera el MID con los datos de abajo); (e) borrar lo de la lista de "Cierre" (M-10: el DEV no borra).

### §R-6: los 4 greps sobre el diff, los archivos nuevos y este reporte, y control de direcciones

Corridos con `/usr/bin/grep -nE` sobre el **reporte armado** (texto y anexos 4.0 a 4.9, antes de anexar el 4.10 y antes de poner en esta sección el texto que sigue) y sobre `git diff -U0` (líneas `+`) con `r6-147-4.sh` (anexo 4.10: los comandos y las salidas); **no hay archivos nuevos en el repo**. Lo que cambia entre ese borrador armado y el reporte final es solo esta sección y el propio anexo 4.10; el orquestador puede repetir los cuatro greps sobre el archivo final.

- **Grep 1 (`[0-9a-fA-F]{40,64}`)** sobre el reporte armado: 41 líneas, 29 valores distintos. Todos son públicos y de la clase permitida: SHAs de commit de git (`d66bff6…`, `11dc6bf…`, `6f89dc3…`, `05ad86a…` —la revisión de la fila vieja de `STATUS.md:170` citada en el anexo 4.7a—, `2177079a…` —la revisión del framework de `Move.lock`, pública—), `sha256` de scripts auxiliares, de binarios, del bundle y de bytecode (`capture.sh`, `forma.sh`, `audit_dev.sh`, el binario `1.86.1`, el `1.83.0`, `4ac515b3…`, `ad956b0b…`, `035b82c2…`, `477c83e5…`, `326b82e8…`), IDs de paquete y de objetos **de la localnet desechable de G-2** (`v1`, `v2`, sandbox `v3`, `House`, `UpgradeCap`; el anexo 4.8 trae además los de las partidas `DOPEN`, `DINV2`, `DA5`, `DA20`, `D1`, `D2`, `DATK`, `C2D`, `C4D`). **Ninguna es una dirección de cuenta** (control C-7 abajo).
- **Grep 2 (`0x[0-9a-fA-F]{8,}`)**: 15 líneas, 14 valores distintos; los mismos IDs de objetos y paquetes de G-2 (anexo 4.8 y el párrafo de los datos para la compuerta) más los de `Move.lock`/de `STATUS.md` ya citados; ninguna cuenta.
- **Grep 3 (`suiprivkey|mnemonic|seed phrase|/home/|/Users/|claude-[0-9]+|-home-`)** sobre el reporte armado: **sin aciertos** (vacío; en el reporte final solo acierta la línea de esta sección que cita el patrón). Sobre las líneas `+` del diff: 0. (La salida de `stat` y de `du` en los anexos ya sale con `<HOME real>`.)
- **Grep 4 (`[0-9a-fA-F]{4}(…|\.\.\.)[0-9a-fA-F]{4}`, hashes abreviados con puntos suspensivos)**: **0 líneas** en el reporte armado y 0 en las líneas `+` del diff. Los IDs que el texto abrevia lo hacen con `0x…` por delante o con un prefijo sin puntos suspensivos entre dos cuartetos.
- **Rastros de ejecución accidental:** el conteo de la frase de error del intérprete por comando inexistente es **0** en el texto y en los anexos 4.0 a 4.9 del reporte final (en el borrador acertaba 1 línea, que era la mención de esa frase en el texto de "Auditoría de C-13": ya se reescribió; en el archivo final el conteo da 2, **las dos dentro del anexo 4.10**: la etiqueta que imprime el script y la línea del borrador que ese anexo cita); la búsqueda de `Cannot run genesis|sui_config|Address already in use` acierta 7 líneas del borrador, **todas menciones de la guarda de `<HOME real>/.sui/sui_config/`** (las líneas de "Branch", "Controles finales", "Control de direcciones", "Cierre" y "Auditoría", y la salida de `stat` con su ruta de `client.yaml` en los anexos 4.0 y 4.7a/4.10): **no** es un `Cannot run genesis` ni un `Address already in use`.
- **Control de direcciones de cuenta (C-7, solo conteos):** conjunto `direcciones-g2.txt` = 5; `direcciones-todas-147-3.txt` = 20. `grep -cFf` con el conjunto de 20 sobre el reporte armado = **0**, con el de 5 = **0**; sobre las líneas `+` de `git diff -U0` = **0** y **0**; sobre cada uno de los 31 anexos `anexo-147-4.*` = **0** (31 de 31). `git ls-files --others --exclude-standard` = 0 y `git status --porcelain --untracked-files=all` = 5 líneas (los cinco archivos autorizados).
- **Guardas al correr los greps:** `~/.sui/sui_config/` con 1 archivo, `client.yaml` 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`; `du -sk <HOME real>/.move` = 229136; `git stash list` = 0; `pgrep -c -x sui` = 0; 19000 libre; 9000 ajeno igual a la línea base.

### Cierre (C-14), guardas y lo que el orquestador debe borrar

- **Lanzado en segundo plano en esta parte:** nada (ninguna localnet, ningún monitor, ningún `sui start`). `pgrep -c -x sui` = 0; 19000 libre (conteo 0); 9000 ajeno **igual que la línea base** (`diff` sin salida); `~/.sui/sui_config/` idéntico (`ef12fd09615f`); `du -sk <HOME real>/.move` = 229136; `contracts/deployments` = `testnet.json` (sin `localnet.json`); `git stash list` = 0; `git status` con solo los cinco archivos de documentos.
- **El DEV no borró nada** (ni `rm`, ni `rmdir`, ni `docker`). Para el orquestador, con ruta literal en mi respuesta (no aquí, porque el reporte va a un archivo versionado): el `<SMOKE_DIR>` de G-2 (`<scratchpad>/g2-147`), los crudos con rutas reales (`raw-147-1.*` a `raw-147-4.*`, `tmp-anexo-147-3.*`, `raw-147-3.30.noansi.txt` si existe), los conjuntos de direcciones (`direcciones-*.txt`, `ss9000-*`), las copias `*.antes*`, `viejo-g1*.txt`, `bc147-1861`, `bc147-1860`, `lib147.rs`, `lib147.final.rs`, `manifest147.json`, `manifest147.final.json`, `p1-texto-147-4.txt`, `u25-antes-147-4.txt` y los scripts auxiliares de esta parte; se **conserva** lo que el orquestador necesite para la auditoría (`capture.sh`, `forma.sh`, `audit_dev.sh`, `mkannex.sh`, `anexo-147-*`).

### Auditoría de C-13

- Ningún `echo` ni `printf` a pantalla fuera de las excepciones (i) y (iii): **no lo afirmo**; **el recuento lo da el orquestador con `audit_dev.sh`**. Los desvíos que conozco están en "Desviaciones" (un `echo done` real y dos símbolos `echo_`).
- Guardas sobre el borrador armado: el conteo de la frase de error de shell por comando inexistente y la búsqueda de los rastros de una génesis o de un puerto ocupado (`/usr/bin/grep -nE` con los tres patrones de la guarda) están en §R-6 y en el anexo 4.10.

### Documentación

- **Archivos de 4.1, 4.2 y 4.8 actualizados (PROY-20):** `contracts/README.md`, `agents.md`, `documents/ESTANDARES.md` (paréntesis de SEG-5), `documents/SMOKE_MULTIGAME.md` (`:112`) y `documents/STATUS.md` (baselines y H14). Menciones restantes de 1.83 / 1.84 / 1.86.0 / PV 142 / PV 146: justificadas (historia rotulada con su PV, la fixture del grupo D, o filas históricas de `STATUS.md`).
- **Regla P-1:** **editada** con el texto aprobado por el owner (D-20261228-01).
- **Snippet de STATUS usado** (las dos filas de 4.8, ya insertadas):

```
| re-medición de #73 sobre la PV 147 @ `feature/issue-73-multigame`, CLI `1.86.1-a303423c9359`, Node `v26.13.0`, 2026-12-28 | gates de `contracts`/`scripts`/`app` sobre la CLI y el lock de #94 | 🟢 `sui move` 0 warnings / 0 lints / **309 tests PASS**; bytecode de los 4 módulos idéntico entre 1.86.0 y 1.86.1; `Move.lock`, `Published.toml` y `testnet.json` sin delta; `node --test` **173/173**; `app` lint 0 / typecheck 0 / **2138 tests en 97 archivos** / bundle `index-Bqk2BeEe.js` 963.25 kB (963 258 B); `deploy-image` justificado: contexto sin cambios desde `C′`; `npm audit` completo 13 (producción 0); testnet PV 147 (época 1328) |
| localnet aislada G-1 y G-2 @ `feature/issue-73-multigame`, v1 con `1.83.0-16d2dc1e05ed` y red y upgrade con `1.86.1-a303423c9359` (PV 147 medida), 2026-12-28 | ensayo de upgrade, costo, reglas del nodo, SEG-5, clique caliente y fixtures | (el texto completo de la fila, con los costos, los dos puntos de presupuesto, el reintento, el upgrade desde el saldo de dirección, `S1`/`S2`, las reglas del nodo, SEG-5, el grupo D y `sui start`, está en el anexo 4.2b: es el diff de `documents/STATUS.md`) |
```

### Datos para la compuerta (M-11; `documents/COMPUERTA_PREUPGRADE_MULTIGAME.md` no se edita: lo regenera el MID para C″)

1. **Línea base y SHA de los binarios** (parte 1, anexos 1.1a-1.1c): CLI de la red y del upgrade `1.86.1-a303423c9359`, binario sha256 `2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c`, tgz `9a632333…` (= `ci.yml:24` y el `digest` del asset del release); cliente de v1 `1.83.0-16d2dc1e05ed`, sha256 `29e1beb96434d0d2e00642929dbab1d8813039b80c3eb514bbae2751fb2648fa`; los hashes de 1.84.0 y 1.86.0 y de los tgz de 1.83.0 y 1.86.0 están completos en los anexos 1.1a y 1.1b. HEAD de partida de esta parte `d66bff6`; el último commit de contrato (`C″`, `ebeefc1`) no cambió; **ningún archivo fuera de documentos cambió en esta parte** (`git diff --stat` = solo documentos).
2. **Upgrade (G-1 y G-2, PV 147):** versión 1 → 2 con el mismo `UpgradeCap` (`version` 2, `policy` 0, `package` = el paquete nuevo), **24 `typeOrigins` (13 del ID original + 11 del upgrade)** iguales a la cadena por CLI y por `SuiGrpcClient`, `House` intacta (`version` "1", `fee_rate`, `fees_collected` sin cambio por el upgrade), `check` = `2 despliegue(s)…`, `Move.lock`/`Published.toml`/`testnet.json` sin delta (partes 2 y 3, anexos 2.6-2.7 y 3.4). El pubfile queda con `toolchain-version = "1.86.1"`. Paquetes de G-2 (génesis desechable): v1 `0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b`, v2 `0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd`, sandbox v3 `0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f`.
3. **Identidad de bytecode (1.2b, parte 1):** `coinflip` 670 B `ad956b0b72d1b468f45f327c1b3c630a60cc17be92d7c4b947f4d2a1578b4e84`; `duel` 4818 B `035b82c27ef7d951db6f3916a0412f48987e8a77b86bc5bb3b00d235565f2ad8`; `game` 2479 B `477c83e52942f83e88d6cbbf4d6087b6f32cd886b0d985a1fac740b939a7a9ab`; `house` 1794 B `326b82e8323b96fceb7ddb0750230212d503cc8609fc66143796793ab132e17a`: iguales con la 1.86.1, la 1.86.0 y `REPORTES_MULTIGAME_146.md:1465-1468`.
4. **SEG-5 (parte 3, anexos 3.5-3.7 y 3.13):** bolsa A 2 y 2 con `gasUsed` idéntico 1 000 000 / 6 399 200 / 4 924 308 (neto 2 474 892); umbral idéntico entre resultados: bolsa B de 16 partidas, **16 de 16 fallan con `InsufficientGas` a neto − 1 (2 474 891) y 16 de 16 tienen éxito a neto (2 474 892)** (7 ganó el creador, 9 el aceptante); atacante `[SplitCoins, accept, fees_collected]` rechazado en la validación de entrada (sin digest, sin cobro, saldo igual), control `[SplitCoins, accept, TransferObjects]` aceptado; cota de `ListEvents`: 10 responde, 11 `INVALID_ARGUMENT`, prefijo responde; **clique caliente** AT-1/AT-2/AT-3 `InvalidArgumentToPrivateEntryFunction` en el comando 1, 0 eventos, gas 1 000 000 / 5 236 400 / 5 235 876, D1 `Active` con `stake` 20 000 000, y CT-1 éxito; `create` bruto 4 397 200 (abierta) / 4 640 400 (invitación) y `accept` bruto 7 399 200 / 7 642 400 / 8 387 200 (3 comandos), todos **< 10 000 000** (`CREATE_GAS_RESERVE_MIST` `app/src/sui/createGame.ts:8` y `ACCEPT_GAS_RESERVE_MIST` `app/src/sui/acceptGame.ts:13`). Conservación: `pot == payout + fee` en las 28 resoluciones con comisión; `fees_collected` 27 600 000.
5. **`duel-clock`:** **justificada, no recapturada** (M-9, 3b-min (i)-(iv)); conserva su PV de origen (146) y la identidad de bytecode de los 4 módulos con la 1.86.1 está verificada (punto 3).
6. **C2 y C4 re-medidos en la PV 147 (H-5), con su `gasUsed` contra la fixture** (parte 3, anexo 3.10): C2 `claim_timeout` por un tercero → `TimedOut`, ganó A, pot 20 000 000 / fee 1 000 000 / payout 19 000 000, `gasUsed` 1 000 000 / 6 399 200 / 5 235 876 (= `claimTimeoutByThirdParty`); C4 `refund_stalled` tras plazo + gracia → `Expired`, `refund_each` 10 000 000, sin comisión, `gasUsed` 1 000 000 / 5 616 400 / 3 708 429 (= `refundStalledOnePendingAfterGrace`); el dry run prematuro abortó `duel`/23.
7. **Presupuesto, reintento y error temprano, separados:** *medido en #73:* 1 060 000 000 rechazado al firmar (mínimo 1 061 000 000; sin digest ni cobro); 1 100 000 000 falla con `InsufficientGas` y cobra 1 061 000 262; el reintento con el pubfile viejo (`PackageIDDoesNotMatch` en el comando 1) cobra 1 061 000 262. *Según el fuente del tag, no medido:* el cargo previo a un error temprano (PV 147). *Inferido, no medido:* el tramo "desde el neto".
8. **Formas de juntar monedas medidas (2.8b):** `merge-coin` 2 976 000 MIST y PTB `--merge-coins gas "[@ID]" --gas-coin "@ID"` 1 988 000 MIST.
9. **Upgrade pagado desde el saldo de dirección (2.8c, H-15), `E`/`R`/`B` contra la corrida con moneda:** `E` 1 146 667 363 = `E` 1 146 667 363; `B` 1 147 667 363 = 1 147 667 363; cómputo 1 061 000 000 = 1 061 000 000; `R` 1 145 679 363 contra 1 145 679 462 (−99); `gasData.payment` vacío; salida con `effects.accumulatorEvents` (clave nueva) y `payment` de largo 0. **No medido:** `sui client upgrade` en testnet, el caso mixto y la cuenta real del owner.
10. **Costo y saldo:** `S1` 1,40 SUI y `S2` 2,55 SUI en una sola fuente; PV 146 → PV 147: ninguna diferencia; `gasData.price` 1000 = `referenceGasPrice`.
11. **Qué NO se re-midió, con su PV de origen:** C1, C3, C5, C6, C7, C8 y `duel-clock` (PV 142 y 146; `REPORTES_MULTIGAME_146.md:239-253`); los grupos A/B/C de fixtures (`game-reads`, `game-tx`, `house-admin`, `localnet.deployment.json`, `Published.localnet.toml`): justificados con el control cruzado por tipo de la fila 18 de la parte 3 (cómputo y `storageCost` de `createOpen`, `createInvite`, `cancel` y `accept` contra `game-tx`, de `update_fee_rate` contra `updateFeeRate` de `house-admin`: 1 000 000 / 3 807 600), conservan `1.86.0-dea419e6261a`/PV 146; `duel-reads` y `duel-tx` (grupo D) conservan `1.86.0-dea419e6261a`/PV 146 por M-9.
12. **Transacciones y partidas que hicieron falta:** bolsa A = **4 transacciones** (D_ACC1, DA2, DA3, DA4: 2 y 2), tope 20; bolsa B = **16 partidas** (DA5 a DA20), mínimo 10, tope 20.
13. **P-1:** **editada** (Q-8) con el texto aprobado por el owner (D-20261228-01); no queda pendiente.

## Anexos (salidas completas, en el orden de los pasos)

Índice: **4.0** arranque y guardas (C-2) · **4.1e** P-1 verbatim y localizador · **4.1f** diff completo de `contracts/README.md` · **4.1g** línea de la CLI, vallas y `--check` · **4.2** búsqueda de `pre-vuelo` · **4.2b** diff de los otros cuatro archivos · **4.3** diff de `ci.yml` · **4.4** aritmética de `S1` y `S2` · **4.5a-4.5g** gates de `contracts` · **4.5h-4.5o** gates de `app` · **4.6, 4.6b** decisión de `check-deploy-image.sh` · **4.7a** controles finales · **4.8, 4.8b** PTB de la parte 3 · **4.9a-4.9c** V-7 final · **4.10** los 4 greps de §R-6, el control de direcciones y las guardas sobre el reporte armado (corridos antes de anexar 4.10).
$ bash <scratchpad>/c2-147-4.sh
{"sha256_scripts":"capture.sh, forma.sh, audit_dev.sh (completo)"}
a60728ef3ca450ef67fdbab7b3c9723c0bae65a22f16192efe43467bbb23e396  <scratchpad>/capture.sh
1f367e0b8341964ecea9163e37985e6d000ff0c410dce5952738d9c4612a7e7d  <scratchpad>/forma.sh
dff8ab1afa2d028547da1e06ca14ff5c8fcf302dc8a804919cc18e9e1f83697c  <scratchpad>/audit_dev.sh
{"head_esperado":"d66bff6867d6b943080e79c1e0cfc3efb06f54c6"}
d66bff6867d6b943080e79c1e0cfc3efb06f54c6
feature/issue-73-multigame
0
0
{"origin_master_esperado":"11dc6bf (sin fetch)"}
11dc6bf40caa62133b4d2eba8e52c61e35de4c83
 154 files changed, 51492 insertions(+), 530 deletions(-)
{"origin_master_es_ancestro_de_HEAD":true}
4e14f1e Merge master into feature/issue-73-multigame (the #85 toolchain: Sui CLI 1.86.0, Move.lock on PV 146)
bec5f25 ci: bump the Sui CLI to 1.86.0 and repin Move.lock to the PV 146 framework (#85)
8616695 test: drop the unused mut from 19 house test scenarios (#85)
{"herramientas":"node y CLI"}
v26.13.0
sui 1.86.1-a303423c9359
{"puertos":"19000 libre; 9000 ajeno contra la linea base"}
0
{"puerto_9000_ajeno":"igual que la linea base de la parte 3"}
{"guarda_de_sui":"stat, ls, 12 hex de client.yaml, du de .move"}
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
1
1
ef12fd09615f
229136	<HOME real>/.move
{"procesos_sui_vivos":"cuenta"}
0
exit=1
$ bash -c cd <repo> && /usr/bin/grep -n 'debe ser la PV del framework' contracts/README.md; /usr/bin/grep -c 'menor o igual que la PV máxima de la CLI fijada' contracts/README.md; /usr/bin/grep -cFxf <scratchpad>/p1-texto-147-4.txt contracts/README.md; git diff -U0 -- contracts/README.md | /usr/bin/grep -n '^@@' | head -40; git diff -U0 -- contracts/README.md | /usr/bin/grep -c '^-.*protocolVersion. debe ser la PV del framework'
1
1
5:@@ -18 +18 @@ código discrepan, manda el código y se corrige la tabla en el mismo PR (`agent
8:@@ -598,0 +599,6 @@ determinista: dos capturas seguidas dan el mismo archivo salvo `_meta.capturedAt
15:@@ -603 +609 @@ determinista: dos capturas seguidas dan el mismo archivo salvo `_meta.capturedAt
18:@@ -654 +660,2 @@ ningún ajuste; avisos esperados: dos `WC09014`, por el `&mut TxContext` de `acc
22:@@ -984,4 +991,5 @@ SEG-5 e INV-D1 dependen de **dos reglas del protocolo de Sui**; cada una lleva l
32:@@ -989,3 +997,4 @@ SEG-5 e INV-D1 dependen de **dos reglas del protocolo de Sui**; cada una lleva l
40:@@ -997,2 +1006,3 @@ seguir. También del protocolo (no del contrato): la cota de 10 literales por fi
46:@@ -1168 +1178,2 @@ independiente (runbook "Upgrade", paso 7).
50:@@ -1236,4 +1247 @@ curl -fsSL -X POST -H 'content-type: application/json' \
56:@@ -1468 +1476 @@ UCAP="$(jq -r .upgradeCapId deployments/testnet.json)"
59:@@ -1486,28 +1494,60 @@ UCAP="$(jq -r .upgradeCapId deployments/testnet.json)"
148:@@ -1526,4 +1566,5 @@ fallo y no se sigue. En particular:
158:@@ -1566 +1607 @@ Debe mostrar **solo** `published-at`, `version` y `toolchain-version` (la forma
161:@@ -1619 +1660 @@ escritos.
164:@@ -1658,2 +1699,2 @@ viejo (`PackageIDDoesNotMatch`). Llevan la cuenta efímera de la misma génesis
169:@@ -1670 +1711 @@ Fixtures del script de upgrade (#73, TASK-4), de una misma localnet aislada y de
1
exit=0
$ git -C <repo> diff -U0 -- contracts/README.md
diff --git a/contracts/README.md b/contracts/README.md
index 6f09009..6948a83 100644
--- a/contracts/README.md
+++ b/contracts/README.md
@@ -18 +18 @@ código discrepan, manda el código y se corrige la tabla en el mismo PR (`agent
-| `scripts/*.test.mjs`, `scripts/fixtures/` | Tests (`node --test`) y salidas reales de la CLI 1.86.0 en una localnet desechable |
+| `scripts/*.test.mjs`, `scripts/fixtures/` | Tests (`node --test`) y salidas reales de la CLI 1.86.1 en una localnet desechable |
@@ -598,0 +599,6 @@ determinista: dos capturas seguidas dan el mismo archivo salvo `_meta.capturedAt
+Las tres se capturaron con la CLI `1.86.0` (PV 146) y **siguen así por diseño**: la re-medición de la PV 147 (`HANDOFF_MULTIGAME_147`,
+2026-12-28) capturó `duel-reads` y `duel-tx` dos veces en una génesis nueva de la `1.86.1` y las comparó con estas (mismas claves y
+formas, mismos largos de arreglo, mismo orden de eventos, mismo gas por tipo en las 12 transacciones ejecutadas y mismos textos de
+error tras normalizar los ID): sin diferencia sustantiva, así que no se recapturaron y su `_meta.suiCliVersion` conserva
+`1.86.0-dea419e6261a` (las cifras de gas de estas fixtures son "medidas con la PV 146"; `duel-clock` no se recapturó).
+
@@ -603 +609 @@ determinista: dos capturas seguidas dan el mismo archivo salvo `_meta.capturedAt
-| `app/scripts/capture-duel-clock.mjs` | `fixtures/duel-clock.localnet.json` | **Sandbox**, recapturada con la PV 146 / CLI 1.86.0 en #73 (TASK-3b): `_meta.sandbox = true` y `_meta.sandboxConstants` (`SANDBOX_CONTROL_8_ID`, `SANDBOX_CONTROL_8_TURN_MS`, `SANDBOX_CLAIM_GRACE_MS`). Descubre el juego por los eventos con el literal **prefijo** de `DuelCreated` |
+| `app/scripts/capture-duel-clock.mjs` | `fixtures/duel-clock.localnet.json` | **Sandbox**, recapturada con la PV 146 / CLI 1.86.0 en #73 (TASK-3b; no se recapturó con la PV 147; verificada la identidad de bytecode de los 4 módulos de producción con la 1.86.1 en #73): `_meta.sandbox = true` y `_meta.sandboxConstants` (`SANDBOX_CONTROL_8_ID`, `SANDBOX_CONTROL_8_TURN_MS`, `SANDBOX_CLAIM_GRACE_MS`). Descubre el juego por los eventos con el literal **prefijo** de `DuelCreated` |
@@ -654 +660,2 @@ ningún ajuste; avisos esperados: dos `WC09014`, por el `&mut TxContext` de `acc
-`CLAIM_GRACE_MS` que la copia de `duel.move` ya no usa) y el diff de las tres ediciones de la copia de `duel.move`. **Solo de ensayo:
+`CLAIM_GRACE_MS` que la copia de `duel.move` ya no usa; **compiló sin ajustes con la CLI `1.86.1` en #73 (147)**, con los mismos tres
+avisos) y el diff de las tres ediciones de la copia de `duel.move`. **Solo de ensayo:
@@ -984,4 +991,5 @@ SEG-5 e INV-D1 dependen de **dos reglas del protocolo de Sui**; cada una lleva l
-   Medida con la **PV 146 (CLI `1.86.0`) en #73** (re-medición del handoff `HANDOFF_MULTIGAME_146`, 2026-12-15): el PTB atacante
-   `[accept, house::fees_collected]` da `Commands following a command with Random can only be TransferObjects or MergeCoins`, en el dry
-   run y también enviado con presupuesto explícito (sin digest, saldo de la moneda de gas sin cambio); el control
-   `[SplitCoins, accept, TransferObjects]` se acepta.
+   Medida con la **PV 147 (CLI `1.86.1`) en #73** (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28; la medición anterior, con la
+   PV 146 y la CLI `1.86.0` el 2026-12-15, dio el mismo resultado): el PTB atacante `[SplitCoins, accept, house::fees_collected]` (el
+   `SplitCoins` arma la apuesta del `accept`) da `Client specified an invalid argument … Commands following a command with Random can
+   only be TransferObjects or MergeCoins`, en el dry run y también enviado con presupuesto explícito (sin digest, saldo de la moneda de
+   gas sin cambio); el control `[SplitCoins, accept, TransferObjects]` se acepta.
@@ -989,3 +997,4 @@ SEG-5 e INV-D1 dependen de **dos reglas del protocolo de Sui**; cada una lleva l
-   secuencia como `FailedTransaction`**, con gas cobrado y sin efectos (no la descarta el nodo sin cobrar). Medida con la **PV 146
-   (CLI `1.86.0`) en #73**, con un sandbox `testgame` reconstruido en la TASK-3b, 3b.4 (fuente en "Sandbox de reloj: fuente de
-   referencia"): `[collect_part, <entry privada de duel sobre el mismo duelo>, pay_part]` con `claim_timeout`, `refund_stalled` y
+   secuencia como `FailedTransaction`**, con gas cobrado y sin efectos (no la descarta el nodo sin cobrar). Medida con la **PV 147
+   (CLI `1.86.1`) en #73** (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28; con la PV 146 y la CLI `1.86.0`, el 2026-12-15, el mismo
+   resultado), con el sandbox `testgame` extraído de este README (fuente en "Sandbox de reloj: fuente de referencia") y desplegado en
+   la TASK-3b, 3b.4: `[collect_part, <entry privada de duel sobre el mismo duelo>, pay_part]` con `claim_timeout`, `refund_stalled` y
@@ -997,2 +1006,3 @@ seguir. También del protocolo (no del contrato): la cota de 10 literales por fi
-PV 146 (CLI `1.86.0`) en #73** (2026-12-15): 10 literales responden, 11 dan `INVALID_ARGUMENT` (`filter contains 11 literals; at most
-10 are allowed`) y el literal `eventType` sin parámetros de tipo (prefijo) también responde.
+PV 147 (CLI `1.86.1`) en #73** (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28; con la PV 146, el 2026-12-15, el mismo resultado):
+10 literales responden, 11 dan `INVALID_ARGUMENT` (`filter contains 11 literals; at most 10 are allowed`) y el literal `eventType`
+sin parámetros de tipo (prefijo) también responde.
@@ -1168 +1178,2 @@ independiente (runbook "Upgrade", paso 7).
-  `PackageIDDoesNotMatch` pagando el cargo de la PV 143, ≈ 1,06 SUI según el PR 28637; no medido en #73) o si el `chain-id` del
+  `PackageIDDoesNotMatch` en el comando 1 y paga el cargo de la PV 143: **medido en #73 con la PV 147, 1 061 000 262 MIST**, ≈ 1,06 SUI;
+  el `E` del upgrade, 1 146 667 363, está en U2.5) o si el `chain-id` del
@@ -1236,4 +1247 @@ curl -fsSL -X POST -H 'content-type: application/json' \
-`protocolVersion` debe ser la PV del framework de `Move.lock` (`documents/STATUS.md` → Toolchain → Framework). Si es
-mayor: **no publicar** y avisar al orquestador. Antes hay que subir la CLI a un release `testnet` cuya PV máxima la
-cubra (`ci.yml`, tests y fixtures de `scripts/`), repinear el lock, re-medir los gates y repetir el ensayo en la localnet
-aislada, todo en un PR. El dry run no lo detecta: la CLI solo avisa con más de 2 versiones de diferencia.
+`protocolVersion` debe ser **menor o igual que la PV máxima de la CLI fijada** (`MAX_PROTOCOL_VERSION` del release `testnet-v<SUI_VERSION>`; la PV máxima de la CLI fijada está en `documents/STATUS.md` → Toolchain) y el job `framework-drift` de la CI tiene que decir "lock al día". **El lock puede estar en una PV menor que la de testnet:** el `manifest.json` de la CLI solo tiene una entrada cuando el framework cambia y la CLI pinea el piso (el último framework con PV ≤ la de testnet; por ejemplo la 146 con testnet en la 147; el valor vigente está en `documents/STATUS.md` → Toolchain → Framework). Si la PV de testnet es **mayor que el máximo de la CLI**, o el job avisa "CLI atrasada" o lock atrasado: **no publicar** y avisar al orquestador. Antes hay que subir la CLI a un release `testnet` cuya PV máxima la cubra (`ci.yml`, tests y fixtures de `scripts/`), verificar o repinear el lock, re-medir los gates y repetir el ensayo en la localnet aislada, todo en un PR. El dry run no lo detecta: la CLI solo avisa con más de 2 versiones de diferencia.
@@ -1468 +1476 @@ UCAP="$(jq -r .upgradeCapId deployments/testnet.json)"
-   (`MAX_PROTOCOL_VERSION`; la CLI `1.86.0` cubre la PV 146). Si es mayor: **no se sigue**, es otro task de toolchain.
+   (`MAX_PROTOCOL_VERSION`; la CLI `1.86.1` cubre la PV 147). Si es mayor: **no se sigue**, es otro task de toolchain.
@@ -1486,28 +1494,60 @@ UCAP="$(jq -r .upgradeCapId deployments/testnet.json)"
-5. **Saldo de gas de la cuenta del owner ≥ 1,40 SUI en una sola moneda de gas** (`suio gas`; no se pega). Desde la PV 143 publicar
-   o upgradear cobra un **cargo por comando `Publish`/`Upgrade`**: 1 SUI + 0,01 SUI por módulo + 0,01 SUI por dependencia (notas del
-   release `testnet-v1.85.1` y PR 28637 de MystenLabs/sui), incluido en el `computationCost`, en MIST fijos e **independiente del
-   precio de gas**. Medido en la localnet aislada con la **PV 146** (CLI `1.86.0`, #73): el upgrade de la v1 a la v2 (4 módulos y 2
-   dependencias: cargo de 1 060 000 000 MIST) da cómputo 1 061 000 000 + almacenamiento 87 301 200 − reembolso, es decir, dry run
-   **`E` = 1 146 667 363 MIST** (`Gas estimado: 1146667363 MIST.`), real **`R` = 1 145 679 462** y presupuesto que fija la CLI
-   **`B` = 1 147 667 363** (= `E` + 1 000 000; con el precio 1000 son 1000 veces el precio de gas o una constante: con un solo
-   precio no se distinguen); con la PV 142 había sido ≈ 87 000 000 MIST (`E` 86 667 363, `B` 87 667 363). Saldo mínimo =
-   ⌈ máx(`B`, `E`, `R`) × 1,2 ⌉ = 1 377 200 836 MIST, redondeado al alza a 0,05 SUI = **1,40 SUI** (el precio de gas de testnet,
-   `referenceGasPrice` 1000 en la época 1314, es el de la localnet: no sube el factor). Se pide **en una sola moneda** por prudencia:
-   la CLI acepta varias con `--gas`, pero este runbook no depende de eso; si el saldo está repartido en varias monedas, se juntan
-   antes. **No se pasa un `--gas-budget` manual** (`publish.mjs upgrade` deja que la CLI fije `B`). Si alguna vez hiciera falta,
-   tiene que ser **al menos el `B` del dry run de U3**, nunca solo el cargo: el umbral de un presupuesto es el costo **neto** (≈ `R`),
-   no el bruto (la CLI fija `B` por debajo del costo bruto y el upgrade tiene éxito), así que uno menor que el neto se queda sin gas
-   y, según el PR 28637 (no medido en #73), **se pierde el presupuesto entero**; usar al menos `B` es la cota práctica, con margen. Y,
-   según el mismo PR (no medido en #73), **un upgrade enviado que falla paga igual el cargo entero** (≈ 1,06 SUI, aunque el comando
-   no llegue a correr); los dry runs no ejecutan nada en la cadena ni cobran. Por eso 1,40 SUI cubre **un** intento enviado y no un
-   reintento: tras un upgrade fallido se repone el saldo (≥ 1,40 SUI en una moneda) antes de volver a intentar. Si el upgrade necesita más de 1 SUI y el
-   faucet de testnet da menos por solicitud: se piden varias respetando los límites del servicio (no se anota ninguna cifra del
-   faucet: no hay una verificada) y se juntan en una moneda con `sui client merge-coin --primary-coin <ID> --coin-to-merge <ID>`
-   (necesita además una **tercera** moneda para pagar su gas, distinta de las dos que junta) o, con solo dos monedas, con un PTB que
-   junte sobre la moneda de gas, `--merge-coins gas "[<ID>]"` (la forma general es `--merge-coins <INTO_COIN> <[COIN OBJECTS]>`; las
-   dos formas existen en la ayuda de la CLI `1.86.0`, vista en la localnet aislada y sin red, y conviene un `--dry-run` antes de
-   ejecutar), o se consigue SUI de testnet por otra vía; el upgrade no se intenta con menos. Es una cota con margen: **la cifra que
-   manda es la del dry run del paso U3** (`Gas estimado: N MIST`); si ese `N` más el margen de la CLI (`B` − `E` = 1 000 000 MIST con
-   el precio 1000) supera el saldo, se vuelve a este paso. Con un saldo insuficiente, la CLI elige una moneda que cubra el presupuesto o falla sin
-   enviar (comportamiento del cliente, **no medido en #73**): aun así U4 no se prueba "a ver si alcanza", el saldo se verifica
-   antes; con margen se evita reintentar.
+5. **Saldo de gas de la cuenta del owner, en una sola fuente** (una moneda de gas **o** el saldo de dirección; `suio gas` muestra las
+   dos; no se pega ni se anota): **`S1` = 1,40 SUI como mínimo para un intento** y **`S2` = 2,55 SUI recomendado** (un intento y un
+   reintento). Desde la PV 143 publicar o upgradear cobra un **cargo por comando `Publish`/`Upgrade`**: 1 SUI + 0,01 SUI por módulo +
+   0,01 SUI por dependencia (notas del release `testnet-v1.85.1` y PR 28637 de MystenLabs/sui), incluido en el `computationCost`, en
+   MIST fijos e **independiente del precio de gas**.
+   - **Medido en #73 con la PV 147** (CLI `1.86.1`, localnet aislada, 2026-12-28; con la PV 146 y la CLI `1.86.0`, las mismas cifras,
+     ninguna diferencia): el upgrade de la v1 a la v2 (4 módulos y 2 dependencias: cargo `P` de 1 060 000 000 MIST) da cómputo
+     1 061 000 000 (= 1 000 000 + `P`) + almacenamiento 87 301 200 − reembolso, es decir, dry run **`E` = 1 146 667 363 MIST**
+     (`Gas estimado: 1146667363 MIST.`), real **`R` = 1 145 679 462** y presupuesto que fija la CLI **`B` = 1 147 667 363** (= `E` +
+     1 000 000; con el precio 1000 son 1000 veces el precio de gas o una constante: con un solo precio no se distinguen); con la PV 142
+     había sido ≈ 87 000 000 MIST (`E` 86 667 363, `B` 87 667 363). El precio de gas de esas transacciones (1000) es el
+     `referenceGasPrice` de testnet leído el 2026-12-28 (época 1327): no sube el factor.
+   - **`S1`** = ⌈ máx(`B`, `E`, `R`) × 1,2 ⌉ = ⌈ 1 147 667 363 × 1,2 ⌉ = 1 377 200 836 MIST, redondeado al alza a 0,05 SUI = **1,40 SUI**.
+     **`S2`** = `S1` + máx(`B`, costo medido de un reintento fallido, 1 061 000 262 MIST) = 1,40 + 1,147667363 SUI, redondeado al alza a
+     0,05 SUI = **2,55 SUI**. Con solo **monedas de gas**, una **sola** moneda de al menos esa cifra: la CLI acepta varias con `--gas`,
+     pero este runbook no depende de eso; si el saldo está repartido en varias monedas, se juntan antes (abajo).
+   - **Upgrade pagado desde el saldo de dirección** (medido en #73 con `test-upgrade` en la localnet aislada, 2.8c): una cuenta **sin
+     monedas de gas** y con 5 000 000 000 MIST de saldo de dirección (se reprodujo la configuración de poco saldo de dirección, no la
+     cuenta real del owner, cuyo saldo no se cifra) hizo el upgrade sin `--gas` ni `--gas-budget`: con éxito, `gasData.payment` vacío
+     (lo paga el nodo desde el saldo de dirección), `E` = 1 146 667 363
+     (igual que el dry run con moneda), `B` = 1 147 667 363, cómputo 1 061 000 000 y **`R` = 1 145 679 363** (99 MIST menos que con
+     moneda: storage 86 313 200 y reembolso 1 633 837, contra 87 301 200 y 2 621 738; la diferencia de 99 MIST no se explicó); el saldo
+     de dirección bajó exactamente `R`. **No se midió:** la salida de `sui client upgrade` pagado desde el saldo de dirección **en
+     testnet** (solo `test-upgrade` en localnet; la salida así pagada trae `payment` vacío y `effects.accumulatorEvents`, y `publish.mjs upgrade`
+     no se corrió con esa vía: `parseUpgradeOutput` lee las dos formas, el resto no se probó), el caso **mixto** (monedas y saldo de
+     dirección a la vez) y la cuenta real del owner.
+   - **Precedencia (según el fuente del tag `testnet-v1.86.1`, no medida en el caso mixto):** si el saldo de dirección cubre el
+     presupuesto, la CLI lo usa **aunque haya monedas**; si no, usa las monedas; las dos fuentes **no se suman** para un upgrade. Lo
+     medido son los dos casos puros (con moneda; sin monedas y con saldo de dirección suficiente).
+   - **El presupuesto, en tres tramos** (medido en #73 con la PV 147 con `test-upgrade --gas-budget` en el upgrade de 4 módulos y 2
+     dependencias; **no se pasa un `--gas-budget` manual**: `publish.mjs upgrade` deja que la CLI fije `B`):
+     (i) **por debajo de `P` + 1 000 000 = 1 061 000 000**: se rechaza antes de firmar, sin digest y sin cobro (medido con
+     1 060 000 000: `Gas selection failed … Error checking transaction input objects: Gas budget: 1060000000 is lower than min:
+     1061000000`; el saldo no cambió); (ii) **entre ese mínimo y el costo neto** (≈ `R`, 1 145 679 462; no el bruto: la CLI fija `B` por
+     debajo del costo bruto y el upgrade tiene éxito): **se envía, falla con `InsufficientGas` y cobra 1 061 000 262 MIST** (cómputo
+     1 061 000 000 + storage neto 262), **no el presupuesto entero** (medido con 1 100 000 000; no se midió otro presupuesto de ese
+     tramo, así que el cobro no se extiende a todo él); (iii) **desde el neto**: el upgrade tiene éxito (inferido del éxito con `B` >
+     `R`; **no se midió como tramo**). Si alguna vez hiciera falta un presupuesto manual, tiene que ser **al menos el `B` del dry run
+     de U3**, nunca solo el cargo ni nada por debajo de lo medido arriba; los dry runs no ejecutan nada en la cadena ni cobran.
+   - **Un reintento fallido** (medido en #73 con la PV 147): reintentar el upgrade con el `Published.toml` viejo da `PackageUpgradeError {
+     upgrade_error: PackageIDDoesNotMatch { … } } in command 1`, con digest, y **cobró 1 061 000 262 MIST** (el mismo cobro que el
+     tramo (ii), con el presupuesto que armó la CLI). Por eso `S1` cubre **un** intento enviado y `S2` un intento y un reintento: tras
+     un upgrade fallido se repone el saldo antes de volver a intentar. **El error temprano** (según el fuente del tag, **no medido en
+     #73**): el `lib.rs` del tag `testnet-v1.86.1` anota, para la PV 147, que también se cobra el cargo previo a las transacciones con
+     un error temprano (`Charge the pre-execution charge to transactions with an early error`); no se midió qué error temprano alcanza
+     a un upgrade ni cuánto cobraría.
+   - **Juntar monedas** (solo si el owner tiene su saldo en **objetos moneda** repartidos; con el saldo de dirección no hace falta).
+     Si el upgrade necesita más de 1 SUI y el faucet de testnet da menos por solicitud: se piden varias respetando los límites del
+     servicio (no se anota ninguna cifra del faucet: no hay una verificada) y se juntan en una moneda. Las dos formas se **ejecutaron**
+     en #73 con la CLI `1.86.1` en la localnet aislada: (1) `sui client merge-coin --primary-coin <ID> --coin-to-merge <ID> --gas <ID>`
+     (necesita además una **tercera** moneda para pagar su gas, distinta de las dos que junta): con éxito, **2 976 000 MIST** de gas
+     (cómputo 1 000 000 + storage 1 976 000); (2) con solo dos monedas, un PTB que junta sobre la moneda de gas, `sui client ptb
+     --merge-coins gas "[@<ID>]" --gas-coin "@<ID de gas>"`: con éxito, **1 988 000 MIST** (cómputo 1 000 000 + storage 988 000),
+     con un `--dry-run` previo. Los IDs y `--gas-coin` llevan `@`: sin él en `--gas-coin`, el PTB no se armó (sin transacción). La forma
+     general `--merge-coins <INTO_COIN> <[COIN OBJECTS]>` sale de la ayuda de la CLI (`ptb --help`, vista sin red), no de una
+     ejecución. Si no alcanza, se consigue SUI de testnet por otra vía; el upgrade no se intenta con menos.
+   - Es una cota con margen: **la cifra que manda es la del dry run del paso U3** (`Gas estimado: N MIST`); si ese `N` más el margen
+     de la CLI (`B` − `E` = 1 000 000 MIST con el precio 1000) supera el saldo, se vuelve a este paso. Con un saldo insuficiente, la CLI
+     elige una moneda que cubra el presupuesto o falla sin enviar (comportamiento del cliente, **no medido en #73**): aun así U4 no se
+     prueba "a ver si alcanza", el saldo se verifica antes; con margen se evita reintentar.
@@ -1526,4 +1566,5 @@ fallo y no se sigue. En particular:
-- **Cota de control sobre el `Gas estimado` (`N`): STOP si `N` difiere de `E` = 1 146 667 363 MIST en más de 0,02 SUI (20 000 000
-  MIST).** No se sigue a U4 y se avisa al orquestador. El costo es determinista para el mismo bytecode, la misma PV y el mismo
-  paquete base (tres mediciones en la localnet con la misma cifra), así que un `N` lejos de `E` es la última señal barata, antes de
-  algo irreversible, de que cambió el bytecode, la PV, el framework o el paquete base. El margen cubre el reembolso de la moneda de
+- **Cota de control sobre el `Gas estimado` (`N`): STOP si `N` difiere de `E` = 1 146 667 363 MIST (medido con la PV 147, CLI
+  `1.86.1`, en #73) en más de 0,02 SUI (20 000 000 MIST).** No se sigue a U4 y se avisa al orquestador. El costo es determinista para
+  el mismo bytecode, la misma PV y el mismo paquete base (la misma cifra en las mediciones de la localnet con la PV 146 y con la PV
+  147; con el pago desde el saldo de dirección el dry run dio la misma), así que un `N` lejos de `E` es la última señal barata, antes
+  de algo irreversible, de que cambió el bytecode, la PV, el framework o el paquete base. El margen cubre el reembolso de la moneda de
@@ -1566 +1607 @@ Debe mostrar **solo** `published-at`, `version` y `toolchain-version` (la forma
-registra ni se reintenta** (un reintento con el `Published.toml` viejo falla con `PackageIDDoesNotMatch` y paga el cargo completo de la PV 143, ≈ 1,06 SUI): se busca
+registra ni se reintenta** (un reintento con el `Published.toml` viejo falla con `PackageIDDoesNotMatch` y paga el cargo completo de la PV 143: 1 061 000 262 MIST, medidos en #73 con la PV 147): se busca
@@ -1619 +1660 @@ escritos.
-  `Published.toml` viejo, un segundo `upgrade` **falla con `PackageIDDoesNotMatch` y paga el cargo completo de la PV 143 (≈ 1,06 SUI según el PR 28637; no medido en #73)**, y no crea la versión 3 (antes de cualquier nuevo intento, volver a U2.5: saldo ≥ 1,40 SUI en una moneda); si
+  `Published.toml` viejo, un segundo `upgrade` **falla con `PackageIDDoesNotMatch` y paga el cargo completo de la PV 143 (1 061 000 262 MIST, ≈ 1,06 SUI; medido en #73 con la PV 147)**, y no crea la versión 3 (antes de cualquier nuevo intento, volver a U2.5: saldo ≥ `S1` = 1,40 SUI en una sola fuente, una moneda de gas o el saldo de dirección; `S2` = 2,55 SUI si se quiere margen para otro reintento); si
@@ -1658,2 +1699,2 @@ viejo (`PackageIDDoesNotMatch`). Llevan la cuenta efímera de la misma génesis
-destruida. Son historia de la 1.84.0 y no se recapturan; la forma se verificó igual con la 1.86.0 en #73 (2.8), contra un upgrade
-real de la génesis de esa re-medición: mismas claves, salvo los **largos de array** de `effects.created` (la fixture de ensayo trae
+destruida. Son historia de la 1.84.0 y no se recapturan; la forma se verificó igual con la 1.86.0 (PV 146) y con la 1.86.1 (PV 147) en
+#73 (2.8 de cada re-medición), contra un upgrade real de la génesis de esa re-medición: mismas claves, salvo los **largos de array** de `effects.created` (la fixture de ensayo trae
@@ -1670 +1711 @@ Fixtures del script de upgrade (#73, TASK-4), de una misma localnet aislada y de
-publicado con la CLI `1.83.0`; el upgrade, con la `1.86.0`, agrega `duel` y `coinflip` a la `House` real, no a un
+publicado con la CLI `1.83.0`; el upgrade, con la `1.86.1` (PV 147), agrega `duel` y `coinflip` a la `House` real, no a un
exit=0
$ bash -c cd <repo> && /usr/bin/grep -n 'sui 1.86.1-a303423c9359' contracts/README.md | cut -c1-160; /usr/bin/grep -c '^```' contracts/README.md; git show HEAD:contracts/README.md | /usr/bin/grep -c '^```'; git diff HEAD --check -- contracts/README.md agents.md documents/ESTANDARES.md documents/SMOKE_MULTIGAME.md documents/STATUS.md | wc -l; /usr/bin/grep -c 'Si es$' contracts/README.md; /usr/bin/grep -n 'Si es' contracts/README.md | cut -c1-120
1225:printf 'n\n' | sui --version            # sui 1.86.1-a303423c9359 (= SUI_VERSION/SUI_COMMIT de ci.yml)
52
52
0
0
1476:   (`MAX_PROTOCOL_VERSION`; la CLI `1.86.1` cubre la PV 147). Si es mayor: **no se sigue**, es otro task de toolcha
exit=0
$ bash -c /usr/bin/grep -rn 'pre-vuelo' . --exclude-dir=node_modules --exclude-dir=.git -I | /usr/bin/grep -vE '^\./documents/(REPORTES|REVISION|HANDOFF|PLAN)'
./documents/DECISIONES.md:221:- **Decisión:** (1) El owner **conserva el `UpgradeCap`** (política de upgrade por defecto, compatible) para upgrades en testnet; se revisa antes de cualquier mainnet. (2) **Hasta cerrar #17** se permite republicar en testnet con IDs nuevos si hace falta un cambio incompatible del contrato (sin usuarios reales), actualizando `contracts/deployments/testnet.json` en el mismo PR; después de #17 rige PROY-10 estricto (solo upgrades compatibles). **Operación de una republicación** (S-4 de la revisión de pre-vuelo de #8): antes de republicar, el owner (a) retira las comisiones de la House vieja con `withdraw_fees` (`contracts/README.md` → "Retiro de comisiones"); (b) cancela sus partidas `Pending` del paquete viejo y avisa a los demás creadores que cancelen las suyas por CLI contra el paquete viejo (`cancel_game`, y `reject_game` si los invitaron), porque esas funciones de la v1 siguen invocables para siempre pero la app nueva no lista las partidas del paquete viejo; (c) conserva el `HouseCap` y el `UpgradeCap` viejos (lo que entre después a la House vieja solo sale con ese cap). Una republicación es una publicación nueva: lleva su autorización explícita, su pre-vuelo (H13) y el runbook de `contracts/README.md` → "Uso en testnet". Como el script y la CLI rechazan publicar si ya existen `deployments/testnet.json` o `[published.testnet]`, el PR de la republicación define cómo retirarlos; los IDs viejos quedan en el historial de git y en `STATUS.md` → "Despliegues". (3) Inmediatamente después de publicar, y antes de crear partidas o anunciar el juego, el owner ejecuta `update_fee_rate` con su `HouseCap` a **200 bps (2 % del pozo)** y lo verifica leyendo la House (D-20261030-11, consecuencia a vigilar).
./documents/DECISIONES.md:312:- **Consecuencia a vigilar:** con fee por defecto 0 y D-20261030-06 §3 (el `Game` copia el fee al crear), las partidas creadas entre la publicación y el primer `update_fee_rate` quedan con comisión 0. El pre-vuelo/post-vuelo de #8 debe ajustar el fee antes de anunciar el juego.
./documents/SMOKE_MULTIGAME.md:110:| P2 | **TASK-6 ejecutada por el owner** con el runbook de `contracts/README.md`, "Uso en testnet → Upgrade" (U0-U8): pre-vuelo (PV de testnet ≤ la de la CLI; `UpgradeCap` con los valores esperados), dry run, upgrade en **un solo PTB**, `git diff` de `Published.toml` (**solo** `published-at`, `version` y `toolchain-version`), registro, `check` y verificación independiente (U7: `typeOrigins` del json = cadena) | el owner entrega `deployments/testnet.json` y `Published.toml` **sin editar** y los digests (U8); si el `git diff` de `Published.toml` trae otra cosa, STOP sin registrar | ⏳ |
./documents/STATUS.md:170:| H13 | toolchain | testnet en PV `140` (medida 2026-10-30, época 1269; `05ad86a3e86c522deea116f80dc2bf2309a53363` para 140) y el lock en el piso de 139 (`719fb29…`). La CLI no repinea ni avisa por sí sola (solo con `update-deps`, al cambiar las dependencias del manifest, con un digest de dependencia distinto o con otro `-e`; publish solo compara la CLI con la red). Desde #3, el job `framework-drift` lo avisa en cada run (informativo). Desde #7, `publish.mjs` exige la CLI de `ci.yml` (`SUI_VERSION`/`SUI_COMMIT`) para testnet, falla si el dry run cambia `Move.lock` ("repin pendiente") y registra `frameworkRev` en el json | ✅ repinado el 2026-11-03 (#8, TASK-1), época 1273, PV 140: `cd contracts && printf 'n\n' \| sui move update-deps -e testnet` llevó `[pinned.testnet.MoveStdlib]` y `[pinned.testnet.Sui]` de `719fb29…` a `05ad86a3…` (= clave `140` del manifest de `testnet-v1.83.0`; `manifest_digest` sin cambios); gates re-medidos (Baselines). La CLI 1.83.0 cubre la PV 140 y no se sube. El aviso del `framework-drift` desaparece ("lock al día"; lo verifica la CI del PR #48). Antes de publicar, el owner vuelve a medir la PV (runbook de #8): si es ≥ 141, subir la CLI y repinear de nuevo. Publicado con PV 140 (época 1273) el 2026-11-04 (#8). **2026-11-19:** testnet en PV **142** (época 1288); `framework-drift` avisa "CLI atrasada" (run 44590519441). No afecta al paquete publicado ni al MVP; un upgrade o una republicación exigen antes subir la CLI y repinear. ✅ **2026-11-19 (#75)**: CLI 1.84.0 (PV máx 142), lock repineado a `e6f43880…` (PV 142, época 1289); `framework-drift` sin "CLI atrasada" (pre-vuelo local; confirmado por la CI del PR #79: run 44680891923, `framework-drift` sin avisos). El paquete publicado (#8) sigue compilado con 1.83.0 (`Published.toml:10`) y un upgrade lo escribe con la 1.84.0. ✅ **2026-12-14 (#85)**: testnet pasó a la PV **146** (época 1313 al medirse el 2026-12-13 y de nuevo el 2026-12-14); CLI 1.86.0 (PV máx 146), lock repineado a `2177079a…`; `framework-drift` sin "CLI atrasada" ni lock atrasado (pre-vuelo local; lo confirma la CI del PR). El paquete publicado (#8) sigue compilado con 1.83.0 (`Published.toml:10`) y un upgrade lo escribe con la 1.86.0. ✅ **2026-12-19 (#94)**: testnet pasó a la PV **147** (época 1319 al medirse el 2026-12-19, al arrancar y al terminar); CLI 1.86.1 (PV máx 147); el manifest no trae entrada 147 y `update-deps -e testnet` deja el lock **sin delta** en `2177079a…` (piso de la 146); el texto del job `framework-drift` corrido en local: lock al día y sin "CLI atrasada"; confirmado por la CI del PR #95 (run 50567425000, `framework-drift` sin avisos ni anotaciones; el *step summary* no se puede leer por la API, solo en la web). El paquete publicado (#8) sigue compilado con 1.83.0 (`Published.toml:10`) y un upgrade lo escribe con la 1.86.1 |
exit=0
$ git -C <repo> diff -U0 -- agents.md documents/ESTANDARES.md documents/SMOKE_MULTIGAME.md documents/STATUS.md
diff --git a/agents.md b/agents.md
index d98b564..f0b0933 100644
--- a/agents.md
+++ b/agents.md
@@ -232,3 +232,3 @@ borradas al cerrar. Nada en `~/.sui/`.
-   `sui start` 1.83, 1.84, 1.86.0 y 1.86.1 salen con código 144 ante SIGTERM; el harness marca el comando como fallido: es esperado, lo que
-   vale es que `kill -0` falle. Con un puerto distinto de 9000, también que `ss -ltn | grep -c ':<puerto> '` dé 0 (el puerto
-   queda libre) y que el 9000 siga como estaba (el servicio de otro proyecto no se toca).
+   `sui start` sale terminado por la señal ante SIGTERM (código 143 o 144 según el arnés); el harness marca el comando como fallido: es
+   esperado. Lo que vale es: `kill -0` falla, con un puerto distinto de 9000 el `ss -ltn | grep -c ':<puerto> '` da 0 (el puerto
+   queda libre), el 9000 sigue como estaba (el servicio de otro proyecto no se toca) y no queda ningún `sui` vivo.
@@ -316 +316 @@ eventos y códigos de abort. La UI los consume desde un único módulo (`app/src
-| Cota de literales de `ListEvents` y literal prefijo | regla del **nodo** (V-4 de TASK-1b, PV 142; medida de nuevo con la PV 146, CLI `1.86.0`, en #73), no del contrato | `MAX_FILTER_LITERALS` = 10 en `app/src/sui/eventScan.ts` (#73, TASK-7b): con 11 literales por filtro el fullnode responde `INVALID_ARGUMENT` (se cuentan literales: un `sender ∧ eventType` son 2), así que `requestOrPruned` parte el filtro en trozos con un cursor cada uno y fusiona por (checkpoint, transacción, evento). El literal `eventType` **sin** parámetros de tipo es un **prefijo** de todas las instanciaciones de `G` (el lobby "Todos" usa uno por evento y la app ignora un `G` desconocido; un juego usa el tag completo); `eventType` exige el ID de **definición** y `emitModule` no se usa. **Se re-verifica en todo task de toolchain que suba la PV** |
+| Cota de literales de `ListEvents` y literal prefijo | regla del **nodo** (V-4 de TASK-1b, PV 142; medida de nuevo con la PV 146, CLI `1.86.0`, y con la **PV 147, CLI `1.86.1`**, en #73: re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28), no del contrato | `MAX_FILTER_LITERALS` = 10 en `app/src/sui/eventScan.ts` (#73, TASK-7b): con 11 literales por filtro el fullnode responde `INVALID_ARGUMENT` (se cuentan literales: un `sender ∧ eventType` son 2), así que `requestOrPruned` parte el filtro en trozos con un cursor cada uno y fusiona por (checkpoint, transacción, evento). El literal `eventType` **sin** parámetros de tipo es un **prefijo** de todas las instanciaciones de `G` (el lobby "Todos" usa uno por evento y la app ignora un `G` desconocido; un juego usa el tag completo); `eventType` exige el ID de **definición** y `emitModule` no se usa. **Se re-verifica en todo task de toolchain que suba la PV** |
diff --git a/documents/ESTANDARES.md b/documents/ESTANDARES.md
index 20f86f2..da5c43f 100644
--- a/documents/ESTANDARES.md
+++ b/documents/ESTANDARES.md
@@ -32 +32 @@
-- **SEG-5 — Aleatoriedad.** Solo `sui::random::Random` (objeto `0x8`) con `RandomGenerator` creado dentro de la función. La función que consume aleatoriedad es `entry` **no `public`** (otro paquete no puede componerla y abortar si pierde) y su camino perdedor no consume más gas que el ganador. Nunca `ctx.epoch()`, timestamps ni IDs como fuente de azar. **Reglas de revisión de `duel` y de todo juego (plan §2.7, R.7):** ningún `#[allow(lint(public_random))]` en `sources/`; ningún struct con un campo `RandomGenerator`; ninguna `public fun` de `duel` ni de un módulo de juego devuelve `Collected` ni recibe `&mut Duel<G>` (el `grep` de CI **excluye las funciones `#[test_only]`**: p. ej. `new_collected_for_testing` es `public fun` y devuelve `Collected`, pero solo se compila en tests; que no entra al bytecode se comprueba con `strings build/battleship/bytecode_modules/duel.mv | grep -c _for_testing` = 0); toda función con `Random` es `entry` con el generador creado adentro; el control de fuga del ensayo de reloj se corre **sin `-i`**. **Dependencias del protocolo de Sui** (medidas con la PV 146 en #73 —restricción posterior a `Random` y clique caliente— y **re-verificadas en cada task de toolchain que suba la PV**; `contracts/README.md`, "Modelo de confianza"): tras el comando de un PTB que usa `Random` solo se admiten `TransferObjects` y `MergeCoins` (el nodo rechaza el resto en la validación de entrada) y una `entry` privada no admite en un PTB un valor del clique de un `Collected` (la transacción queda como `FailedTransaction` con gas cobrado).
+- **SEG-5 — Aleatoriedad.** Solo `sui::random::Random` (objeto `0x8`) con `RandomGenerator` creado dentro de la función. La función que consume aleatoriedad es `entry` **no `public`** (otro paquete no puede componerla y abortar si pierde) y su camino perdedor no consume más gas que el ganador. Nunca `ctx.epoch()`, timestamps ni IDs como fuente de azar. **Reglas de revisión de `duel` y de todo juego (plan §2.7, R.7):** ningún `#[allow(lint(public_random))]` en `sources/`; ningún struct con un campo `RandomGenerator`; ninguna `public fun` de `duel` ni de un módulo de juego devuelve `Collected` ni recibe `&mut Duel<G>` (el `grep` de CI **excluye las funciones `#[test_only]`**: p. ej. `new_collected_for_testing` es `public fun` y devuelve `Collected`, pero solo se compila en tests; que no entra al bytecode se comprueba con `strings build/battleship/bytecode_modules/duel.mv | grep -c _for_testing` = 0); toda función con `Random` es `entry` con el generador creado adentro; el control de fuga del ensayo de reloj se corre **sin `-i`**. **Dependencias del protocolo de Sui** (medidas con la PV 147 en #73 —restricción posterior a `Random` y clique caliente— y **re-verificadas en cada task de toolchain que suba la PV**; `contracts/README.md`, "Modelo de confianza"): tras el comando de un PTB que usa `Random` solo se admiten `TransferObjects` y `MergeCoins` (el nodo rechaza el resto en la validación de entrada) y una `entry` privada no admite en un PTB un valor del clique de un `Collected` (la transacción queda como `FailedTransaction` con gas cobrado).
diff --git a/documents/SMOKE_MULTIGAME.md b/documents/SMOKE_MULTIGAME.md
index bfb1163..a6f6564 100644
--- a/documents/SMOKE_MULTIGAME.md
+++ b/documents/SMOKE_MULTIGAME.md
@@ -112 +112 @@ Localnet (v1 con 1.83.0 `3QLsAYfz6kksS8Q2xBWuWoriGjjGn3dWibsLk3REM9Hw`, `update_
-| P4 | CLI local del owner **= `ci.yml`** (`printf 'n\n' \| sui --version` = `1.86.0-dea419e6261a`) y Node de `.nvmrc` | las dos versiones | ⏳ |
+| P4 | CLI local del owner **= `ci.yml`** (`printf 'n\n' \| sui --version` = `1.86.1-a303423c9359`) y Node de `.nvmrc` | las dos versiones | ⏳ |
diff --git a/documents/STATUS.md b/documents/STATUS.md
index 2b8e80d..e9f4341 100644
--- a/documents/STATUS.md
+++ b/documents/STATUS.md
@@ -55,0 +56,2 @@ json). Una republicación (D-20261103-01 (2)) actualiza esta fila en su PR.
+| re-medición de #73 sobre la PV 147 @ `feature/issue-73-multigame`, CLI `1.86.1-a303423c9359`, Node `v26.13.0`, 2026-12-28 | gates de `contracts`/`scripts`/`app` sobre la CLI y el lock de #94 | 🟢 `sui move` 0 warnings / 0 lints / **309 tests PASS**; bytecode de los 4 módulos idéntico entre 1.86.0 y 1.86.1; `Move.lock`, `Published.toml` y `testnet.json` sin delta; `node --test` **173/173** (los 7 rojos de la fusión eran la CLI de `REAL_SUI_VERSION_OUTPUT` y la fixture de upgrade); `app` lint 0 / typecheck 0 / **2138 tests en 97 archivos** / bundle `index-Bqk2BeEe.js` 963.25 kB (963 258 B); `deploy-image` justificado: contexto sin cambios desde `C′`; `npm audit` completo 13 (producción 0); testnet PV 147 (época 1328) |
+| localnet aislada G-1 y G-2 @ `feature/issue-73-multigame`, v1 con `1.83.0-16d2dc1e05ed` y red y upgrade con `1.86.1-a303423c9359` (PV 147 medida), 2026-12-28 | ensayo de upgrade, costo, reglas del nodo, SEG-5, clique caliente y fixtures | 🟢 cliente 1.83.0 contra el nodo 1.86.1: anda (aviso de PV 140 contra 147, sin error); **costo del upgrade** estimado 1 146 667 363, real 1 145 679 462, presupuesto 1 147 667 363 MIST (publicar 1 087 246 000; sandbox de 5 módulos: real 1 162 367 462, presupuesto 1 164 355 363), igual que con la PV 146; reintento fallido cobra 1 061 000 262; presupuesto bajo: 1 060 000 000 rechazado al firmar, sin cobro, 1 100 000 000 falla con `InsufficientGas` y cobra 1 061 000 262; upgrade pagado desde el saldo de dirección con éxito (`payment` vacío, `R` 1 145 679 363; medido con `test-upgrade` en localnet: la salida de `sui client upgrade` en testnet no se midió); saldo propuesto `S1` 1,40 / `S2` 2,55 SUI (una sola fuente); reglas del nodo con la PV 147: restricción posterior a `Random` igual, cota de literales 10, clique caliente igual (con el sandbox `testgame`); SEG-5: gas por resultado igual en 2/2, umbral idéntico (2 474 892) en 16 partidas, `create`/`accept` brutos 4 397 200 / 7 399 200 contra 10 000 000; grupo D no sustantivo: no se recapturó (justificado, con C2 y C4 re-medidos); `sui start` sale terminado por señal (143 o 144 según el arnés); puerto 19000, 9000 ajeno intacto; cierre limpio |
@@ -171 +173 @@ mismos conteos por archivo.
-| H14 | toolchain | `sui start` 1.83, 1.84, 1.86.0 y 1.86.1 salen con código **144** ante SIGTERM (cierre de la localnet aislada); el harness del agente marca el comando como fallido (TASK-4 de #9, 2026-11-02; la 1.84 se midió en #75, 2026-11-20, la 1.86.0 en #85, 2026-12-14, en las 9 génesis, y la 1.86.1 en #94, 2026-12-19, en las 3 génesis). | ✅ Documentado en `agents.md` §3, paso 7: es esperado; lo que vale es que `kill -0` falle |
+| H14 | toolchain | `sui start` sale terminado por señal ante SIGTERM (código **143 o 144** según el arnés; lo que vale es: `kill -0` falla, el 19000 libre, el 9000 ajeno igual y ningún `sui` vivo) (cierre de la localnet aislada); el harness del agente marca el comando como fallido (TASK-4 de #9, 2026-11-02; la 1.84 se midió en #75, 2026-11-20, la 1.86.0 en #85, 2026-12-14, en las 9 génesis, y la 1.86.1 en #94, 2026-12-19, en las 3 génesis). | ✅ Documentado en `agents.md` §3, paso 7: es esperado; lo que vale es que `kill -0` falle |
exit=0
$ bash -c git diff origin/master -- .github/workflows/ci.yml; git diff origin/master -- .github/workflows/ci.yml | /usr/bin/grep -cE '^[+-][^+-]'; git diff origin/master --stat -- .github/workflows/ci.yml; git status --porcelain --untracked-files=all -- .github | wc -l
diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
index 0746ef9..ec3f5b7 100644
--- a/.github/workflows/ci.yml
+++ b/.github/workflows/ci.yml
@@ -243,12 +243,12 @@ jobs:
           if ! is_int "$CLI_MAX_PV"; then
             warn "no se pudo leer MAX_PROTOCOL_VERSION de la CLI ${SUI_VERSION}"
           elif [ "$TESTNET_PV" -gt "$CLI_MAX_PV" ]; then
-            warn "CLI atrasada: testnet en PV ${TESTNET_PV}, la CLI ${SUI_VERSION} llega a ${CLI_MAX_PV} (pre-vuelo #8, paso 1)"
+            warn "CLI atrasada: testnet en PV ${TESTNET_PV}, la CLI ${SUI_VERSION} llega a ${CLI_MAX_PV} (hace falta un task de toolchain: subir la CLI de ci.yml y repinear Move.lock)"
           fi
 
           if [ "$LOCK_REV" != "$EXPECTED_REV" ]; then
-            verdict="lock atrasado: repinear en el pre-vuelo de #8"
-            warn "Move.lock en PV ${LOCK_PV:-?} (${LOCK_REV:0:12}); el framework vigente en testnet (PV ${TESTNET_PV}) es el de PV ${EXPECTED_PV} (${EXPECTED_REV:0:12}): repinear en el pre-vuelo de #8 (paso 2)"
+            verdict="lock atrasado: repinear con un task de toolchain (sui move update-deps -e testnet)"
+            warn "Move.lock en PV ${LOCK_PV:-?} (${LOCK_REV:0:12}); el framework vigente en testnet (PV ${TESTNET_PV}) es el de PV ${EXPECTED_PV} (${EXPECTED_REV:0:12}): repinear con un task de toolchain (sui move update-deps -e testnet, como #75 y #85)"
           else
             verdict="lock al día"
           fi
6
 .github/workflows/ci.yml | 6 +++---
 1 file changed, 3 insertions(+), 3 deletions(-)
0
exit=0
$ bash s1s2-147-4.sh
{
  "max_B_E_R": 1147667363,
  "por_1_2_al_alza_MIST": 1377200836,
  "en_SUI": 1.377200836,
  "S1_SUI_al_alza_a_0_05": 1.4000000000000001,
  "max_B_costo_del_reintento": 1147667363,
  "S1_mas_max_SUI": 2.5476673630000004,
  "S2_SUI_al_alza_a_0_05": 2.5500000000000003,
  "B_menos_E": 1000000,
  "R_menos_R_dir": 99
}
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && cd <repo>/contracts && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 move build -e testnet --warnings-are-errors
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && cd <repo>/contracts && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 move build -e testnet --lint --warnings-are-errors
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
exit=0
$ bash -c test "$(sha256sum <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 | cut -d' ' -f1)" = 2eff15ea8100faedc607e0c51783a0d5904fa6cd92a11a59feadd3388a12ae6c && cd <repo>/contracts && printf 'n\n' | <HOME real>/.local/share/suiup/binaries/testnet/sui-v1.86.1 move test -e testnet --warnings-are-errors
INCLUDING DEPENDENCY MoveStdlib
INCLUDING DEPENDENCY Sui
BUILDING battleship
Running Move unit tests
[ PASS    ] battleship::coinflip_tests::test_accept_acceptor_wins_pays_payout_and_fee
[ PASS    ] battleship::game_tests::test_accept_by_creator_on_cancelled_game_reports_self_play
[ PASS    ] battleship::coinflip_tests::test_accept_creator_wins_pays_payout_and_fee
[ PASS    ] battleship::game_tests::test_accept_by_creator_on_own_invite_reports_self_play
[ PASS    ] battleship::coinflip_tests::test_accept_from_old_package_aborts_before_the_draw
[ PASS    ] battleship::game_tests::test_accept_by_other_on_cancelled_invite_reports_not_invited
[ PASS    ] battleship::house_tests::test_add_fees_accumulates_balance
[ PASS    ] battleship::house_tests::test_add_fees_rejects_wrong_version
[ PASS    ] battleship::coinflip_tests::test_accept_from_other_house_version_aborts_before_the_draw
[ PASS    ] battleship::game_tests::test_accept_from_old_package_aborts_in_fee_collection
[ PASS    ] battleship::house_tests::test_fee_rate_rejects_wrong_version
[ PASS    ] battleship::house_tests::test_fees_collected_rejects_wrong_version
[ PASS    ] battleship::house_tests::test_init_sends_single_house_cap_to_publisher
[ PASS    ] battleship::game_tests::test_accept_huge_pot_needs_u128_intermediate
[ PASS    ] battleship::coinflip_tests::test_accept_huge_pot_needs_u128_intermediate
[ PASS    ] battleship::house_tests::test_init_shares_exactly_one_house_with_defaults
[ PASS    ] battleship::house_tests::test_max_bet_rejects_wrong_version
[ PASS    ] battleship::game_tests::test_accept_invite_by_invitee_resolves
[ PASS    ] battleship::coinflip_tests::test_accept_invite_by_invitee_resolves
[ PASS    ] battleship::house_tests::test_migrate_bumps_version_and_emits_event
[ PASS    ] battleship::house_tests::test_migrate_rejects_current_version
[ PASS    ] battleship::game_tests::test_accept_max_bet_with_max_fee_does_not_overflow
[ PASS    ] battleship::house_tests::test_migrate_rejects_house_newer_than_package
[ PASS    ] battleship::coinflip_tests::test_accept_max_bet_with_max_fee_does_not_overflow
[ PASS    ] battleship::house_tests::test_min_bet_rejects_wrong_version
[ PASS    ] battleship::game_tests::test_accept_open_game_acceptor_wins_pays_payout_and_fee
[ PASS    ] battleship::house_tests::test_transfer_house_cap_moves_cap_and_emits_event
[ PASS    ] battleship::house_tests::test_transferred_cap_lets_new_holder_administer
[ PASS    ] battleship::game_tests::test_accept_open_game_creator_wins_pays_payout_and_fee
[ PASS    ] battleship::house_tests::test_update_bet_limits_accepts_equal_min_and_max
[ PASS    ] battleship::coinflip_tests::test_accept_never_leaves_duel_active
[ PASS    ] battleship::house_tests::test_update_bet_limits_rejects_min_above_max
[ PASS    ] battleship::duel_tests::test_activate_accepts_each_valid_first_to_move
[ PASS    ] battleship::game_tests::test_accept_rejects_cancelled_game
[ PASS    ] battleship::house_tests::test_update_bet_limits_rejects_wrong_version
[ PASS    ] battleship::duel_tests::test_activate_atomic_aborts_with_house_of_other_version
[ PASS    ] battleship::house_tests::test_update_bet_limits_rejects_zero_min
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_cancelled_duel
[ PASS    ] battleship::house_tests::test_update_bet_limits_sets_limits_and_emits_event
[ PASS    ] battleship::game_tests::test_accept_rejects_game_of_older_version
[ PASS    ] battleship::house_tests::test_update_fee_rate_accepts_max_fee
[ PASS    ] battleship::house_tests::test_update_fee_rate_rejects_fee_above_max
[ PASS    ] battleship::game_tests::test_accept_rejects_higher_stake
[ PASS    ] battleship::house_tests::test_update_fee_rate_rejects_wrong_version
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_duel_of_older_version
[ PASS    ] battleship::duel_tests::test_activate_atomic_collects_fee_and_pay_conserves_funds
[ PASS    ] battleship::house_tests::test_update_fee_rate_sets_rate_and_emits_event
[ PASS    ] battleship::house_tests::test_version_reads_house_with_wrong_version
[ PASS    ] battleship::game_tests::test_accept_rejects_house_of_newer_version
[ PASS    ] battleship::duel_tests::test_activate_atomic_invite_by_invitee
[ PASS    ] battleship::house_tests::test_withdraw_fees_rejects_empty_house
[ PASS    ] battleship::house_tests::test_withdraw_fees_rejects_wrong_version
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_higher_stake
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_cancelled_duel
[ PASS    ] battleship::house_tests::test_withdraw_fees_returns_all_fees_and_emits_event
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_clocked_duel
[ PASS    ] battleship::game_tests::test_accept_rejects_lower_stake
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_duel_of_older_version
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_lower_stake
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_higher_stake
[ PASS    ] battleship::game_tests::test_accept_rejects_non_invited
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_lower_stake
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_non_invited
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_non_invited
[ PASS    ] battleship::game_tests::test_accept_rejects_other_house
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_other_house
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_other_house
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_own_duel
[ PASS    ] battleship::game_tests::test_accept_rejects_own_game
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_own_duel
[ PASS    ] battleship::duel_tests::test_activate_atomic_rejects_resolved_duel
[ PASS    ] battleship::coinflip_tests::test_accept_rejects_resolved_duel
[ PASS    ] battleship::game_tests::test_accept_rejects_resolved_game
[ PASS    ] battleship::duel_tests::test_activate_atomic_reports_stake_before_has_clock
[ PASS    ] battleship::coinflip_tests::test_accept_reports_house_before_authz
[ PASS    ] battleship::duel_tests::test_activate_atomic_state_inside_tx_has_zero_mask_and_pending_fee_taken
[ PASS    ] battleship::game_tests::test_accept_reports_house_before_authz
[ PASS    ] battleship::duel_tests::test_activate_invite_by_invitee
[ PASS    ] battleship::game_tests::test_accept_reports_state_before_stake
[ PASS    ] battleship::duel_tests::test_activate_joins_stake_and_sets_clock_state
[ PASS    ] battleship::game_tests::test_accept_reports_version_before_authz
[ PASS    ] battleship::coinflip_tests::test_accept_reports_house_version_before_house_and_authz
[ PASS    ] battleship::duel_tests::test_activate_rejects_active_duel
[ PASS    ] battleship::game_tests::test_accept_reports_version_before_house
[ PASS    ] battleship::duel_tests::test_activate_rejects_cancelled_duel
[ PASS    ] battleship::duel_tests::test_activate_rejects_clockless_duel
[ PASS    ] battleship::coinflip_tests::test_accept_reports_state_before_stake
[ PASS    ] battleship::game_tests::test_accept_rounds_fee_down_on_indivisible_pot
[ PASS    ] battleship::duel_tests::test_activate_rejects_duel_of_older_version
[ PASS    ] battleship::duel_tests::test_activate_rejects_first_to_move_above_both
[ PASS    ] battleship::game_tests::test_accept_uses_fee_rate_copied_at_creation
[ PASS    ] battleship::coinflip_tests::test_accept_rounds_fee_down_on_indivisible_pot
[ PASS    ] battleship::duel_tests::test_activate_rejects_higher_stake
[ PASS    ] battleship::game_tests::test_accept_with_max_fee_charges_ten_percent
[ PASS    ] battleship::duel_tests::test_activate_rejects_house_of_newer_version
[ PASS    ] battleship::coinflip_tests::test_accept_uses_fee_rate_copied_at_creation
[ PASS    ] battleship::duel_tests::test_activate_rejects_invalid_first_to_move
[ PASS    ] battleship::coinflip_tests::test_accept_with_max_fee_charges_ten_percent
[ PASS    ] battleship::duel_tests::test_activate_rejects_lower_stake
[ PASS    ] battleship::duel_tests::test_activate_rejects_non_invited
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_by_invitee_resolves
[ PASS    ] battleship::duel_tests::test_activate_rejects_other_house
[ PASS    ] battleship::game_tests::test_accept_with_random_reaches_both_outcomes
[ PASS    ] battleship::duel_tests::test_activate_rejects_own_duel
[ PASS    ] battleship::game_tests::test_accept_with_random_resolves_and_conserves_funds
[ PASS    ] battleship::duel_tests::test_activate_reports_authz_before_state
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_maps_draw_to_the_players_per_seed
[ PASS    ] battleship::game_tests::test_accept_with_zero_fee_pays_whole_pot
[ PASS    ] battleship::duel_tests::test_activate_reports_house_before_authz
[ PASS    ] battleship::game_tests::test_cancel_by_other_on_cancelled_game_reports_not_creator
[ PASS    ] battleship::game_tests::test_cancel_invite_game_by_creator
[ PASS    ] battleship::game_tests::test_cancel_refunds_full_stake_and_emits_event
[ PASS    ] battleship::duel_tests::test_activate_reports_house_version_first
[ PASS    ] battleship::game_tests::test_cancel_refunds_regardless_of_versions
[ PASS    ] battleship::duel_tests::test_activate_reports_no_clock_before_bad_mask
[ PASS    ] battleship::game_tests::test_cancel_rejects_cancelled_game
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_reaches_both_outcomes
[ PASS    ] battleship::duel_tests::test_activate_reports_stake_before_no_clock
[ PASS    ] battleship::game_tests::test_cancel_rejects_invitee
[ PASS    ] battleship::game_tests::test_cancel_rejects_other_address
[ PASS    ] battleship::duel_tests::test_activate_reports_state_before_stake
[ PASS    ] battleship::game_tests::test_cancel_rejects_rejected_game
[ PASS    ] battleship::duel_tests::test_activate_reports_version_before_house
[ PASS    ] battleship::coinflip_tests::test_accept_with_random_resolves_and_conserves_funds
[ PASS    ] battleship::game_tests::test_cancel_rejects_resolved_game
[ PASS    ] battleship::duel_tests::test_cancel_by_other_on_cancelled_duel_reports_not_creator
[ PASS    ] battleship::game_tests::test_create_accepts_bet_equal_to_max_bet
[ PASS    ] battleship::game_tests::test_create_accepts_bet_equal_to_min_bet
[ PASS    ] battleship::duel_tests::test_cancel_invite_duel_by_creator
[ PASS    ] battleship::game_tests::test_create_copies_fee_rate_at_creation
[ PASS    ] battleship::duel_tests::test_cancel_refunds_full_stake_and_emits_event
[ PASS    ] battleship::coinflip_tests::test_accept_with_zero_fee_pays_whole_pot
[ PASS    ] battleship::game_tests::test_create_invite_game_stores_opponent
[ PASS    ] battleship::duel_tests::test_cancel_refunds_regardless_of_versions
[ PASS    ] battleship::game_tests::test_create_open_game_stores_fields_and_emits_event
[ PASS    ] battleship::game_tests::test_create_rejects_bet_above_max
[ PASS    ] battleship::duel_tests::test_cancel_rejects_active_duel
[ PASS    ] battleship::game_tests::test_create_rejects_bet_below_min
[ PASS    ] battleship::duel_tests::test_cancel_rejects_cancelled_duel
[ PASS    ] battleship::game_tests::test_create_rejects_house_with_wrong_version
[ PASS    ] battleship::game_tests::test_create_rejects_self_invite
[ PASS    ] battleship::duel_tests::test_cancel_rejects_invitee
[ PASS    ] battleship::game_tests::test_create_reports_bet_error_before_self_invite
[ PASS    ] battleship::duel_tests::test_cancel_rejects_other_address
[ PASS    ] battleship::coinflip_tests::test_cancel_and_reject_refund_coinflips_regardless_of_versions
[ PASS    ] battleship::duel_tests::test_claim_timeout_aborts_with_house_of_other_version
[ PASS    ] battleship::game_tests::test_fees_from_two_games_accumulate_and_withdraw_exactly
[ PASS    ] battleship::duel_tests::test_claim_timeout_after_refund_stalled_aborts_not_active
[ PASS    ] battleship::game_tests::test_games_of_same_creator_are_independent
[ PASS    ] battleship::game_tests::test_reject_by_other_on_cancelled_invite_reports_not_invited
[ PASS    ] battleship::duel_tests::test_claim_timeout_between_collect_and_pay_aborts_not_expired
[ PASS    ] battleship::coinflip_tests::test_cancel_and_reject_work_on_coinflip_duels
[ PASS    ] battleship::game_tests::test_reject_refunds_creator_and_emits_event
[ PASS    ] battleship::duel_tests::test_claim_timeout_by_the_pending_player_still_pays_the_rival
[ PASS    ] battleship::game_tests::test_reject_refunds_regardless_of_versions
[ PASS    ] battleship::coinflip_tests::test_create_accepts_bet_equal_to_max_bet
[ PASS    ] battleship::game_tests::test_reject_rejects_cancelled_game
[ PASS    ] battleship::game_tests::test_reject_rejects_creator
[ PASS    ] battleship::duel_tests::test_claim_timeout_by_third_party_pays_the_rival_not_the_caller
[ PASS    ] battleship::coinflip_tests::test_create_accepts_bet_equal_to_min_bet
[ PASS    ] battleship::game_tests::test_reject_rejects_open_game
[ PASS    ] battleship::game_tests::test_reject_rejects_other_address
[ PASS    ] battleship::coinflip_tests::test_create_copies_fee_rate_at_creation
[ PASS    ] battleship::game_tests::test_reject_rejects_resolved_game
[ PASS    ] battleship::coinflip_tests::test_create_invite_duel
[ PASS    ] battleship::coinflip_tests::test_create_makes_clockless_pending_duel_and_emits_event
[ PASS    ] battleship::coinflip_tests::test_create_rejects_bet_above_max
[ PASS    ] battleship::duel_tests::test_claim_timeout_pays_acceptor_when_creator_pending
[ PASS    ] battleship::coinflip_tests::test_create_rejects_bet_below_min
[ PASS    ] battleship::coinflip_tests::test_create_rejects_house_with_wrong_version
[ PASS    ] battleship::coinflip_tests::test_create_rejects_self_invite
[ PASS    ] battleship::coinflip_tests::test_fees_from_coinflip_and_legacy_game_accumulate_in_same_house
[ PASS    ] battleship::duel_tests::test_claim_timeout_pays_creator_when_acceptor_pending
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_both_pending
[ PASS    ] battleship::coinflip_tests::test_fees_from_two_coinflips_accumulate_and_withdraw_exactly
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_broken_stake
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_clockless_duel
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_duel_of_older_version
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_not_active
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_one_ms_before_deadline
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_one_ms_before_deadline_when_acceptor_pending
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_other_house
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_claim_timeout_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_both_pending_before_broken_stake
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_house_version_first
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_no_clock_before_version_mismatch
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_not_expired_before_both_pending
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_version_mismatch_before_wrong_house
[ PASS    ] battleship::duel_tests::test_claim_timeout_reports_wrong_house_before_not_expired
[ PASS    ] battleship::duel_tests::test_claim_timeout_still_succeeds_after_grace
[ PASS    ] battleship::duel_tests::test_claim_timeout_stores_timed_out_state_and_event
[ PASS    ] battleship::duel_tests::test_claim_timeout_succeeds_at_deadline
[ PASS    ] battleship::duel_tests::test_clock_helper_sets_exact_timestamp_with_sender_change
[ PASS    ] battleship::duel_tests::test_collect_aborts_in_fee_collection_with_house_of_other_version
[ PASS    ] battleship::duel_tests::test_collect_by_player_out_of_turn_succeeds
[ PASS    ] battleship::duel_tests::test_collect_passes_one_ms_before_deadline
[ PASS    ] battleship::duel_tests::test_collect_rejects_after_deadline
[ PASS    ] battleship::duel_tests::test_collect_rejects_at_deadline
[ PASS    ] battleship::duel_tests::test_collect_rejects_broken_stake
[ PASS    ] battleship::duel_tests::test_collect_rejects_clockless_duel
[ PASS    ] battleship::duel_tests::test_collect_rejects_duel_of_older_version
[ PASS    ] battleship::duel_tests::test_collect_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_collect_rejects_invitee_that_did_not_accept
[ PASS    ] battleship::duel_tests::test_collect_rejects_not_active
[ PASS    ] battleship::duel_tests::test_collect_rejects_other_house
[ PASS    ] battleship::duel_tests::test_collect_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_collect_rejects_third_party
[ PASS    ] battleship::duel_tests::test_collect_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_collect_reports_deadline_before_version
[ PASS    ] battleship::duel_tests::test_collect_reports_house_before_broken_stake
[ PASS    ] battleship::duel_tests::test_collect_reports_not_active_before_not_player
[ PASS    ] battleship::duel_tests::test_collect_reports_not_player_before_deadline
[ PASS    ] battleship::duel_tests::test_collect_reports_version_mismatch_before_wrong_house
[ PASS    ] battleship::duel_tests::test_collect_reports_version_mismatch_for_house_of_newer_version
[ PASS    ] battleship::duel_tests::test_collect_then_pay_resolves_by_play_and_conserves_funds
[ PASS    ] battleship::duel_tests::test_create_accepts_bet_equal_to_max_bet
[ PASS    ] battleship::duel_tests::test_create_accepts_bet_equal_to_min_bet
[ PASS    ] battleship::duel_tests::test_create_copies_fee_rate_and_turn_ms
[ PASS    ] battleship::duel_tests::test_create_invite_duel_stores_opponent
[ PASS    ] battleship::duel_tests::test_create_open_duel_stores_fields_and_emits_event
[ PASS    ] battleship::duel_tests::test_create_rejects_bet_above_max
[ PASS    ] battleship::duel_tests::test_create_rejects_bet_below_min
[ PASS    ] battleship::duel_tests::test_create_rejects_control_255
[ PASS    ] battleship::duel_tests::test_create_rejects_house_with_wrong_version
[ PASS    ] battleship::duel_tests::test_create_rejects_invalid_control
[ PASS    ] battleship::duel_tests::test_create_rejects_self_invite
[ PASS    ] battleship::duel_tests::test_create_reports_bet_error_before_self_invite
[ PASS    ] battleship::duel_tests::test_create_reports_bet_too_high_before_self_invite
[ PASS    ] battleship::duel_tests::test_create_reports_self_invite_before_control
[ PASS    ] battleship::duel_tests::test_create_reports_version_before_bet
[ PASS    ] battleship::duel_tests::test_create_sets_turn_ms_for_each_control
[ PASS    ] battleship::duel_tests::test_duels_of_different_games_are_independent
[ PASS    ] battleship::duel_tests::test_duels_of_same_creator_are_independent
[ PASS    ] battleship::duel_tests::test_fee_is_charged_only_when_resolving
[ PASS    ] battleship::duel_tests::test_fee_is_floor_of_pot_times_rate
[ PASS    ] battleship::duel_tests::test_fee_is_floor_of_pot_times_rate_when_settling_by_play
[ PASS    ] battleship::duel_tests::test_fee_rate_copied_at_creation_is_the_one_charged
[ PASS    ] battleship::duel_tests::test_fee_with_max_bet_and_max_fee_does_not_overflow
[ PASS    ] battleship::duel_tests::test_fee_with_max_bet_and_max_fee_does_not_overflow_when_settling_by_play
[ PASS    ] battleship::duel_tests::test_fees_from_duel_and_game_accumulate_in_same_house
[ PASS    ] battleship::duel_tests::test_pay_pays_acceptor_when_index_is_one
[ PASS    ] battleship::duel_tests::test_pay_pays_creator_when_index_is_zero
[ PASS    ] battleship::duel_tests::test_pay_rejects_bad_winner_index
[ PASS    ] battleship::duel_tests::test_pay_rejects_collected_of_other_duel
[ PASS    ] battleship::duel_tests::test_pay_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_pay_rejects_not_active
[ PASS    ] battleship::duel_tests::test_pay_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_pay_reports_not_active_before_bad_winner_index
[ PASS    ] battleship::duel_tests::test_pay_reports_wrong_duel_before_not_active
[ PASS    ] battleship::duel_tests::test_record_move_passes_one_ms_before_deadline
[ PASS    ] battleship::duel_tests::test_record_move_phase_close_resets_deadline_even_if_closer_moves_next
[ PASS    ] battleship::duel_tests::test_record_move_rejects_after_deadline
[ PASS    ] battleship::duel_tests::test_record_move_rejects_at_deadline
[ PASS    ] battleship::duel_tests::test_record_move_rejects_clockless_duel
[ PASS    ] battleship::duel_tests::test_record_move_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_above_three
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_both_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_other_than_rem_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_other_than_rem_when_rem_is_creator
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_zero_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_zero_or_above_three
[ PASS    ] battleship::duel_tests::test_record_move_rejects_next_zero_when_closing_a_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_not_active
[ PASS    ] battleship::duel_tests::test_record_move_rejects_player_outside_to_move
[ PASS    ] battleship::duel_tests::test_record_move_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_record_move_rejects_second_commit_in_simultaneous_phase
[ PASS    ] battleship::duel_tests::test_record_move_rejects_third_party
[ PASS    ] battleship::duel_tests::test_record_move_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_record_move_reports_deadline_before_mask
[ PASS    ] battleship::duel_tests::test_record_move_reports_deadline_before_phase_mismatch
[ PASS    ] battleship::duel_tests::test_record_move_reports_not_active_before_not_player
[ PASS    ] battleship::duel_tests::test_record_move_reports_not_player_before_not_your_turn
[ PASS    ] battleship::duel_tests::test_record_move_reports_not_your_turn_before_deadline
[ PASS    ] battleship::duel_tests::test_record_move_same_player_continuing_also_resets_deadline
[ PASS    ] battleship::duel_tests::test_record_move_simultaneous_phase_first_a_keeps_deadline
[ PASS    ] battleship::duel_tests::test_record_move_simultaneous_phase_first_b_keeps_deadline
[ PASS    ] battleship::duel_tests::test_record_move_turn_handoff_resets_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_both_pending_rejects_one_ms_before_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_both_pending_succeeds_after_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_by_third_party_pays_only_the_players
[ PASS    ] battleship::duel_tests::test_refund_stalled_charges_no_fee
[ PASS    ] battleship::duel_tests::test_refund_stalled_one_pending_rejects_one_ms_before_grace
[ PASS    ] battleship::duel_tests::test_refund_stalled_one_pending_succeeds_at_deadline_plus_grace
[ PASS    ] battleship::duel_tests::test_refund_stalled_pays_the_rest_of_the_stake_to_the_acceptor
[ PASS    ] battleship::duel_tests::test_refund_stalled_refunds_both_after_grace_with_one_pending
[ PASS    ] battleship::duel_tests::test_refund_stalled_refunds_both_when_both_pending_at_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_both_pending_before_deadline
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_clockless_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_expired_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_not_active
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_one_pending_before_grace
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_resolved_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_rejects_timed_out_duel
[ PASS    ] battleship::duel_tests::test_refund_stalled_works_with_house_of_other_version
[ PASS    ] battleship::duel_tests::test_reject_by_other_on_cancelled_invite_reports_not_invited
[ PASS    ] battleship::duel_tests::test_reject_refunds_creator_and_emits_event
[ PASS    ] battleship::duel_tests::test_reject_refunds_regardless_of_versions
[ PASS    ] battleship::duel_tests::test_reject_rejects_cancelled_duel
[ PASS    ] battleship::duel_tests::test_reject_rejects_creator
[ PASS    ] battleship::duel_tests::test_reject_rejects_open_duel
[ PASS    ] battleship::duel_tests::test_reject_rejects_other_address
[ PASS    ] battleship::duel_tests::test_simultaneous_phase_then_turns_then_claim_timeout
[ PASS    ] battleship::duel_tests::test_stake_is_two_bets_after_activate
[ PASS    ] battleship::duel_tests::test_surrender_out_of_turn_before_deadline_resolves
[ PASS    ] battleship::duel_tests::test_terminal_states_hold_no_stake
[ PASS    ] battleship::duel_tests::test_turn_based_game_runs_to_resolution_by_collect_and_pay
[ PASS    ] battleship::duel_tests::test_turn_ms_is_never_changed_by_record_move
Test result: OK. Total tests: 309; passed: 309; failed: 0
exit=0
$ cmp <repo>/contracts/Move.lock <scratchpad>/Move.lock.antes
exit=0
$ git -C <repo>/contracts diff --exit-code -- Move.lock Published.toml deployments/testnet.json
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && node --version && cd <repo>/contracts && node --test scripts/*.test.mjs
v26.13.0
✔ parsePublishOutput extrae IDs, versión, digest y timestamp del fixture real (4.504919ms)
✔ parsePublishOutput no depende de la posición en objectChanges (0.655174ms)
✔ parsePublishOutput rechaza una transacción que no terminó en success (0.776712ms)
✔ parsePublishOutput rechaza una salida sin objeto published (0.492597ms)
✔ parsePublishOutput rechaza dos Houses creadas (0.665289ms)
✔ parsePublishOutput rechaza una salida sin HouseCap (0.423175ms)
✔ parsePublishOutput rechaza una salida sin UpgradeCap (0.445519ms)
✔ parsePublishOutput rechaza una House de otro paquete (0.411767ms)
✔ parsePublishOutput rechaza una House no compartida (0.540728ms)
✔ parseDryRunOutput sobre el fixture real: ok, gas estimado y los cuatro IDs (0.656761ms)
✔ parseDryRunOutput da ok = false si el status no es success o falta un objeto (0.764171ms)
✔ buildDeployment arma los 14 campos en orden y validateDeployment lo acepta (1.866047ms)
✔ SEG-3: ningún valor del json armado es una dirección de cuenta del fixture (0.869118ms)
✔ validateDeployment: falta schemaVersion (0.292066ms)
✔ validateDeployment: falta network (0.264782ms)
✔ validateDeployment: falta chainId (0.287311ms)
✔ validateDeployment: falta packageId (0.191449ms)
✔ validateDeployment: falta originalPackageId (0.190179ms)
✔ validateDeployment: falta packageVersion (0.178497ms)
✔ validateDeployment: falta upgradeCapId (0.184139ms)
✔ validateDeployment: falta houseId (0.158576ms)
✔ validateDeployment: falta houseCapId (0.150502ms)
✔ validateDeployment: falta publishTxDigest (0.189173ms)
✔ validateDeployment: falta publishTimestamp (0.170017ms)
✔ validateDeployment: falta sourceCommit (0.208327ms)
✔ validateDeployment: falta suiCliVersion (0.145413ms)
✔ validateDeployment: falta frameworkRev (0.130892ms)
✔ validateDeployment rechaza: clave desconocida (0.300573ms)
✔ validateDeployment rechaza: ID corto (0.181246ms)
✔ validateDeployment rechaza: ID en mayúsculas (0.187389ms)
✔ validateDeployment rechaza: testnet con chain id ajeno (0.978651ms)
✔ validateDeployment rechaza: localnet con el chain id de testnet (0.223331ms)
✔ validateDeployment rechaza: localnet con el chain id de mainnet (0.155499ms)
✔ validateDeployment rechaza: sourceCommit null en testnet (0.149178ms)
✔ validateDeployment rechaza: network mainnet (0.161613ms)
✔ validateDeployment rechaza: publishTimestamp sin milisegundos (0.179659ms)
✔ validateDeployment rechaza: publishTimestamp sin Z (0.159289ms)
✔ validateDeployment: opcional registrado ausente es válido y con formato malo es error (0.500372ms)
✔ parsePublishedToml lee cada campo del fixture real (0.870587ms)
✔ parsePublishedToml rechaza una línea inesperada con su número (0.430874ms)
✔ parsePublishedToml rechaza: clave desconocida, con su número de línea (0.346093ms)
✔ parsePublishedToml rechaza: clave duplicada, con su número de línea (0.171885ms)
✔ parsePublishedToml rechaza: sección duplicada, con su número de línea (0.165435ms)
✔ parsePublishedToml rechaza: sección incompleta, con su número de línea (0.176997ms)
✔ parsePublishedToml rechaza: build-config que no es tabla en línea, con su número de línea (0.166147ms)
✔ parsePublishedToml rechaza: entero mal formado, con su número de línea (0.136564ms)
✔ parsePublishedToml rechaza: texto sin comillas, con su número de línea (0.128953ms)
✔ checkConsistency: igual ⇒ [] y cada campo distinto ⇒ una diferencia (0.637717ms)
✔ readFrameworkRev lee el rev de [pinned.testnet.Sui] del Move.lock del repo (0.377003ms)
✔ redactAddresses oculta direcciones y deja intactos digests y texto sin hex (0.244181ms)
✔ normalizeId rellena, pasa a minúsculas y rechaza lo que no es hex (0.206619ms)
✔ parseUpgradeOutput_with_the_test_upgrade_shape: ID nuevo, versión, digest, timestamp y UpgradeCap del upgrade real (0.414953ms)
✔ parseUpgradeOutput_with_the_test_upgrade_shape no depende de la posición en objectChanges ni devuelve cuentas (0.708936ms)
✔ parseUpgradeOutput rechaza lo que no es un upgrade registrable (sin success, sin published, dos, sin UpgradeCap mutado) (1.415003ms)
✔ parseUpgradeOutput rechaza la salida de una publicación (versión 1 y sin UpgradeCap mutado) (0.271301ms)
✔ parseUpgradeDryRunOutput_with_the_test_upgrade_shape: ok, gas estimado y los IDs simulados (0.975025ms)
✔ parseTypeOriginsOutput (fixture real de object --json): 24 tipos con IDs a 64 hex, house y game en el original (1.712454ms)
✔ parseTypeOriginsOutput: ordenado por (módulo, nombre) con texto plano y determinista (dos corridas, mismo resultado) (1.446556ms)
✔ parseTypeOriginsOutput: un ID no normalizado (corto, mayúsculas) se normaliza a 0x + 64 hex (0.701655ms)
✔ parseTypeOriginsOutput: tabla vacía, ausente, entrada mal formada, par repetido, paquete o versión ajenos ⇒ mensaje claro (1.789351ms)
✔ parseTypeOriginsOutput: dos tipos del mismo módulo con definingId distintos se conservan (S-2) (0.563834ms)
✔ buildUpgradeDeployment: el upgrade real sobre el despliegue base da exactamente el json de la fixture (1.23403ms)
✔ buildUpgradeDeployment: solo cambian los campos de "versión vigente"; la publicación original no se toca (0.242782ms)
✔ SEG-3: el json del upgrade no trae ninguna dirección de cuenta de la salida de la CLI (1.13683ms)
✔ buildUpgradeDeployment: un segundo upgrade (v2 → v3) suma una entrada y reemplaza typeOrigins (0.635962ms)
✔ buildUpgradeDeployment: versión que no es la siguiente (p. ej. registrar dos veces el mismo upgrade) o UpgradeCap ajeno ⇒ error (0.530382ms)
✔ validateDeployment acepta el testnet.json actual (sin upgrades ni typeOrigins, packageVersion 1) y el json real del upgrade (0.816264ms)
✔ validateDeployment: con packageVersion > 1, upgrades y typeOrigins son obligatorios (0.824714ms)
✔ validateDeployment rechaza upgrades mal formado (2.451818ms)
✔ validateDeployment rechaza typeOrigins mal formado (1.199571ms)
✔ validateDeployment: un par (módulo, nombre) repetido rechaza; dos entradas del mismo módulo con definingId distintos se aceptan (S-2) (0.816126ms)
✔ validateDeployment: un definingId ajeno, o un tipo de house/game con otro ID, rechaza (2.250964ms)
✔ validateDeployment: upgrades no consecutivo, último packageId ≠ packageId o última versión ≠ packageVersion rechazan (1.112797ms)
✔ checkConsistency_with_the_test_upgrade_shape: Published.toml de un upgrade (versión 2) coincide; el viejo no (0.348913ms)
✔ parsePubfile_with_the_test_upgrade_shape: el pubfile efímero antes y después de test-upgrade (1.123476ms)
✔ parsePubfile rechaza una entrada incompleta o una línea que no entiende, con su número (0.846194ms)
✔ runSui invoca sin shell, con n por stdin, maxBuffer de 64 MiB, cwd contracts/ y el SUI_CONFIG_DIR validado (4.047103ms)
✔ runSui invoca cada vector permitido (3.153371ms)
✔ runSui rechaza sin invocar todo vector fuera de la lista blanca (1.31266ms)
✔ allowlist (#73): los vectores de upgrade y object se aceptan; un vector parecido se rechaza (1.402294ms)
✔ upgradeCliArgs: testnet = upgrade, localnet = test-upgrade con el pubfile; con y sin dry run; siempre dentro de la lista blanca (0.411705ms)
✔ runSui no invoca sin un configDir validado (0.308412ms)
✔ publishCliArgs: ambas redes, con y sin dry run, siempre dentro de la lista blanca (0.319816ms)
✔ runGit solo admite status --porcelain y rev-parse HEAD, sin shell y en contracts/ (0.502257ms)
✔ parseCliArgs: subcomandos y opciones válidos (1.645468ms)
✔ parseCliArgs rechaza subcomando inválido, opción desconocida o ajena al subcomando y --yes/--force/-y (1.293149ms)
✔ main: uso inválido ⇒ exit 2; guarda de argumentos ⇒ exit 1 (sin invocar la CLI) (2.101338ms)
✔ main: --out con --network testnet ⇒ exit 1 sin leer la config ni invocar la CLI (0.820835ms)
✔ main: con un Node que no es el de .nvmrc ⇒ exit 1 y el mensaje, antes de los argumentos, la config y la CLI (0.82936ms)
✔ checkNodeVersion: el major de Node debe ser el de .nvmrc (1.509396ms)
✔ checkNodeVersion: el .nvmrc real del repo acepta el Node que corre los tests (la CI usa .nvmrc) (0.256164ms)
✔ isEntryPoint: import.meta.main si es boolean; si no, realpath de argv[1] contra el del módulo (0.421437ms)
✔ checkPublishArgs: red válida y --pubfile-path obligatorio en localnet y prohibido en testnet (0.262296ms)
✔ checkPublishArgs y checkOutArg: --out prohibido en testnet (también vacío) y admitido en localnet (0.309253ms)
✔ checkConfigDirGuard rechaza config ausente, relativa, inexistente, sin client.yaml o dentro de ~/.sui (1.335442ms)
✔ checkConfigDirGuard acepta una config propia y devuelve su realpath (0.248373ms)
✔ checkConfigDirGuard: una excepción de fs ⇒ SUI_CONFIG_DIR inválido con solo su código, sin ruta ni mensaje original (0.930338ms)
✔ checkNetworkGuard: env activo distinto ⇒ error sin consultar el chain id (0.338126ms)
✔ checkNetworkGuard: chain id según la red (0.38358ms)
✔ readCliJson y chainIdFromCli leen la salida --json de active-env y chain-identifier (0.539744ms)
✔ redactConfigDir: realpath y valor original ⇒ <SUI_CONFIG_DIR>, la ruta más larga primero, sin tocar el resto (0.322668ms)
✔ readCliJson, formatCliFailure e interpretCliRun: el stderr de la CLI sale sin la ruta de la config ni direcciones (0.737922ms)
✔ checkCliVersion compara con SUI_VERSION/SUI_COMMIT de ci.yml (0.801956ms)
✔ checkTestnetPreconditions: árbol sucio, json o entrada existentes ⇒ error (1.14726ms)
✔ checkLockUnchanged: testnet distinto ⇒ error; localnet distinto ⇒ aviso; igual ⇒ ok (0.203417ms)
✔ confirmación: solo en testnet sin dry run; sin TTY o sin "testnet" aborta (0.332904ms)
✔ confirmación: ninguna variable de entorno la omite (0.373065ms)
✔ resolveRecordMeta: usa meta.json si existe (0.31045ms)
✔ resolveRecordMeta: sin meta.json exige los flags (0.366369ms)
✔ resolveRecordMeta: red o chain id incoherentes con --network ⇒ error (0.302468ms)
✔ checkDeployments: sin archivos ni Published.toml ⇒ 0 despliegues (0.383771ms)
✔ checkDeployments: localnet válido sin entrada en Published.toml (1.271098ms)
✔ checkDeployments: testnet sin Published.toml ⇒ error (1.042762ms)
✔ checkDeployments: entrada de Published.toml sin json ⇒ error (0.245245ms)
✔ checkDeployments: nombre de archivo distinto de network ⇒ error (0.300377ms)
✔ checkDeployments: json inválido ⇒ error (0.411513ms)
✔ checkDeployments: testnet coherente con su [published.testnet]; una diferencia ⇒ error (1.202069ms)
✔ checkDeployments: json que no es un objeto ⇒ error legible, sin TypeError (H3) (0.298503ms)
✔ checkDeployments: Published.toml con formato inválido ⇒ error con su línea (0.253017ms)
✔ fixtures/localnet.deployment.json = buildDeployment del fixture con los valores fijos (0.33122ms)
✔ formatSummary: los 14 campos y el siguiente paso con el prefijo guardado, sin direcciones de cuentas (1.378618ms)
✔ formatSummary (m-2): en testnet las dos líneas de comando se pegan tal cual (bash -n, sin ejecutar) (12.894935ms)
✔ formatCliFailure: digest de stderr, stderr redactado con y sin 0x y consejo fijo tras publicar (0.371872ms)
✔ formatCliFailure: sin publicación real (dry run, record) no aconseja buscar el digest; sin dir no lo nombra (0.222771ms)
✔ formatCliFailure (H-1): estado ≠ 0 con el digest solo en stdout ⇒ solo la línea del digest y el motivo (0.231994ms)
✔ formatCliFailure (H-1): digests distintos en stderr y stdout ⇒ gana el de stderr (0.181718ms)
✔ formatCliFailure (H-1): estado ≠ 0 sin digest ⇒ sin línea Digest, con la línea del motivo (0.163522ms)
✔ interpretCliRun (H-1): estado 0 con stdout no JSON ⇒ no se mira el stdout (ni digest ni motivo) (0.351061ms)
✔ formatPostPublishFailure: directorio temporal, digest y receta de record, sin direcciones (H2) (0.340691ms)
✔ interpretCliRun: estado ≠ 0, stdout que no parsea o forma inválida ⇒ solo la ruta, nunca el stdout (0.539663ms)
✔ interpretCliRun: salida real ⇒ el resultado del parser (0.379763ms)
✔ parseCliArgs: upgrade, record --upgrade y las combinaciones inválidas (1.513023ms)
✔ checkPublishArgs con command upgrade: mismas reglas de red, --pubfile-path y --out, con el mensaje de la Receta U (0.44321ms)
✔ main (#73): flags solo-localnet en testnet, pubfile ausente en localnet y record --upgrade sin --type-origins ⇒ exit 1; --type-origins sin --upgrade ⇒ exit 2 (3.924433ms)
✔ main (#73): upgrade en testnet, con o sin --dry-run, sin SUI_CONFIG_DIR sale con 1 en la guarda de config, antes de cualquier CLI (1.190907ms)
✔ checkConfirmation: el verbo de la acción cambia el mensaje, no la regla (sin TTY o sin "testnet" aborta) (0.448205ms)
✔ formatCliFailure con retryAdvice propio: el consejo del upgrade reemplaza al de la publicación (0.143273ms)
✔ checkUpgradeBase: sin json base, inválido o de otra red ⇒ error claro (el upgrade no inventa ni publica) (1.860582ms)
✔ checkUpgradePreconditions: testnet exige árbol limpio, [published.testnet] y un json base coherente con él (0.99781ms)
✔ checkPubfileGuard (Receta U): source.local = contracts/ sigue; otra ruta aborta con el mensaje de la receta y sin editar nada (1.570046ms)
✔ checkPubfileGuard: el pubfile tiene que ser el del despliegue base (otra génesis o un upgrade que el json no registró) (0.519139ms)
✔ checkUpgradeChain: el json base y el pubfile son de la cadena del env activo (0.262962ms)
✔ parseUpgradeRaw: el upgrade real se interpreta; un error de la CLI o una salida sin cambio de paquete ("digest inexistente") fallan claro (1.538769ms)
✔ formatUpgradeSummary y formatPostUpgradeFailure: IDs y digests públicos, los pasos que siguen y ninguna dirección de cuenta (0.640958ms)
✔ upgrade en localnet, variante A (--out): escribe solo ahí el json de la fixture, con los vectores previstos y nada prohibido (4.507488ms)
✔ upgrade en localnet, variante B (sin --out): reescribe contracts/deployments/localnet.json con upgrades y typeOrigins (3.989507ms)
✔ upgrade en localnet con árbol sucio: sourceCommit null (como publish); los campos base se conservan y solo cambia la versión vigente (2.593925ms)
✔ upgrade en localnet con --dry-run: dry run ok, sin upgrade real, sin json y sin confirmación (1.390324ms)
✔ upgrade: sin deployments/<red>.json base aborta con el mensaje claro y sin invocar sui (0.934867ms)
✔ upgrade: un json base que no es JSON válido o es inválido aborta sin invocar sui (0.812059ms)
✔ upgrade (Receta U): con un pubfile cuyo source.local apunta a otra ruta aborta con el mensaje de la receta y sin invocar sui (3.18927ms)
✔ upgrade: un pubfile ya avanzado (el json no registró el upgrade) o de otra génesis aborta antes de pagar gas (1.489845ms)
✔ upgrade: el despliegue base de otra cadena, o un env activo que no es --network, aborta antes del dry run y del upgrade (1.973782ms)
✔ upgrade: la guarda de config rechaza una config ausente o dentro de ~/.sui antes de leer nada o invocar la CLI (0.925831ms)
✔ upgrade: una CLI de otra versión que ci.yml es solo un aviso en localnet y error en testnet (2.968784ms)
✔ upgrade: un dry run con otra versión (el json base no es el estado de la cadena) o un error de compatibilidad ⇒ STOP, nunca --skip-verify-compatibility (3.752142ms)
✔ upgrade: una CLI que falla muestra el stderr sin direcciones ni la ruta de la config, con el consejo del upgrade, y no escribe el json (1.392372ms)
✔ upgrade: si falla la lectura de la tabla de orígenes después del upgrade, el mensaje dice que ya se ejecutó y cómo rearmar con record --upgrade (3.869529ms)
✔ upgrade: el UpgradeCap que avanzó la transacción real tiene que ser el del json base (si no, no se registra) (3.461987ms)
✔ upgrade en testnet con TTY y "testnet": dry run → confirmación → upgrade → lectura de orígenes → json coherente con Published.toml (3.642272ms)
✔ upgrade en testnet: la transacción real va siempre después de la confirmación; sin TTY o con otra respuesta no se envía (13.449125ms)
✔ upgrade en testnet con --dry-run: no pide confirmación, no envía el upgrade real y no escribe nada (1.958145ms)
✔ upgrade en testnet: árbol sucio, sin testnet.json, sin [published.testnet] o un json que no coincide con Published.toml abortan sin invocar sui (2.61825ms)
✔ upgrade en testnet: los flags solo-localnet (--out, --pubfile-path) se rechazan antes de cualquier cosa (0.887704ms)
✔ upgrade en testnet: si Published.toml no cambió como se espera, el json NO se escribe y el mensaje dice STOP, el digest y record --upgrade (8.591165ms)
✔ upgrade en testnet: un dry run que cambia Move.lock es error (repin pendiente, H13) y no se envía el upgrade (1.843345ms)
✔ upgrade en testnet: un error del dry run (p. ej. compatibilidad) corta antes de la confirmación y del upgrade (2.461272ms)
✔ record --upgrade rearma offline el mismo json que escribió upgrade, sin invocar sui, git ni la red (0.867164ms)
✔ record --upgrade: el json es idéntico al de upgrade con los mismos datos (variante A y record) (1.968944ms)
✔ record --upgrade usa el meta.json que dejó upgrade junto a la salida cruda (como record), sin los cuatro flags (0.950103ms)
✔ record --upgrade: argumentos faltantes, base ausente, salida de error de la CLI o sin cambio de paquete ("digest inexistente") fallan claro y sin escribir (4.256541ms)
✔ record --upgrade en testnet: solo escribe si el json coincide con el Published.toml ya existente; si no, STOP sin registrar (1.895583ms)
✔ ningún test ni código de upgrade llega a la CLI real: spawn siempre inyectado y SUI_BIN inexistente en los tests de main (1.802644ms)
ℹ tests 173
ℹ suites 0
ℹ pass 173
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 307.781009
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo>/contracts && node scripts/publish.mjs check
1 despliegue(s) válidos y coherentes con Published.toml
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
 M agents.md
 M contracts/README.md
 M documents/ESTANDARES.md
 M documents/SMOKE_MULTIGAME.md
 M documents/STATUS.md
exit=0
$ git -C <repo> diff --stat
 agents.md                    |   8 +--
 contracts/README.md          | 151 +++++++++++++++++++++++++++----------------
 documents/ESTANDARES.md      |   2 +-
 documents/SMOKE_MULTIGAME.md |   2 +-
 documents/STATUS.md          |   2 +-
 5 files changed, 103 insertions(+), 62 deletions(-)
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && node --version && npm ci
v26.13.0

added 293 packages, and audited 295 packages in 1m

67 packages are looking for funding
  run `npm fund` for details

13 vulnerabilities (10 moderate, 1 high, 2 critical)

To address issues that do not require attention, run:
  npm audit fix

To address all issues, run:
  npm audit fix --force

Run `npm audit` for details.
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit signatures
audited 292 packages in 8s

292 packages have verified registry signatures

143 packages have verified attestations
(use --json --include-attestations to view attestation details)

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit --omit=dev --audit-level=high
found 0 vulnerabilities
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit --json | jq -c .metadata.vulnerabilities
{"info":0,"low":0,"moderate":10,"high":1,"critical":2,"total":13}
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm audit --json | jq -r '.vulnerabilities | to_entries[] | [.key, .value.severity, (.value.isDirect|tostring)] | @tsv' | sort -k2,2 -k1,1
cross-spawn	critical	false
vite	critical	true
parse5	high	false
eslint	moderate	true
@eslint/config-array	moderate	false
minimatch	moderate	false
semver	moderate	false
typescript-eslint	moderate	true
@typescript-eslint/eslint-plugin	moderate	false
@typescript-eslint/parser	moderate	false
@typescript-eslint/typescript-estree	moderate	false
@typescript-eslint/type-utils	moderate	false
@typescript-eslint/utils	moderate	false
exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm run lint -w app

> lint
> eslint . --max-warnings 0

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm run typecheck -w app

> typecheck
> tsc --noEmit -p tsconfig.json && tsc --noEmit -p tsconfig.node.json

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && npm test -w app

> test
> vitest run


 RUN  v5.0.5 <repo>/app


 Test Files  97 passed (97)
      Tests  2138 passed (2138)
   Start at  18:59:11
   Duration  28.69s (environment 59%, tests 15%, import 11%, setup 9%, transform 5%, worker 1%)

Environment  jsdom was created 97 times · 163.94s total, 59% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

exit=0
$ bash -c export PATH=<HOME real>/.nvm/versions/node/v26.13.0/bin:$PATH && cd <repo> && VITE_SUI_NETWORK=testnet npm run build -w app

> build
> vite build

vite v8.3.5 building client environment for production...
transforming...
✓ 628 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.46 kB │ gzip:   0.29 kB
dist/assets/index-CJc1ZLwi.css    0.92 kB │ gzip:   0.45 kB
dist/assets/index-Bqk2BeEe.js   963.25 kB │ gzip: 290.45 kB

[plugin builtin:vite-reporter] 
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 411ms
exit=0
$ bash -c cd <repo>/app/dist/assets && ls -l index-*.js && wc -c index-*.js && sha256sum index-*.js
-rw-rw-r-- 1 <usuario> <usuario> 963258 Dec 28 18:59 index-Bqk2BeEe.js
963258 index-Bqk2BeEe.js
4ac515b35eefad58e30f22616ecade8f8bd1fdac9fe06291f335e62280c9fa00  index-Bqk2BeEe.js
exit=0
$ git -C <repo> status --porcelain --untracked-files=all
 M agents.md
 M contracts/README.md
 M documents/ESTANDARES.md
 M documents/SMOKE_MULTIGAME.md
 M documents/STATUS.md
exit=0
$ git -C <repo> diff --stat
 agents.md                    |   8 +--
 contracts/README.md          | 151 +++++++++++++++++++++++++++----------------
 documents/ESTANDARES.md      |   2 +-
 documents/SMOKE_MULTIGAME.md |   2 +-
 documents/STATUS.md          |   2 +-
 5 files changed, 103 insertions(+), 62 deletions(-)
exit=0
$ bash -c cd <repo> && git diff --name-only 6f89dc3c3ae762348c189e9a8165cfc11d2983b8 -- Dockerfile .dockerignore .npmrc .nvmrc package.json package-lock.json app contracts/scripts/publish.mjs contracts/scripts/deployment.mjs contracts/Published.toml contracts/deployments/testnet.json ':(exclude)app/scripts'; git ls-files --others --exclude-standard -- app ':(exclude)app/scripts'
exit=0
$ bash -c cd <repo> && git diff --name-only 6f89dc3c3ae762348c189e9a8165cfc11d2983b8 -- Dockerfile .dockerignore .npmrc .nvmrc package.json package-lock.json app contracts/scripts/publish.mjs contracts/scripts/deployment.mjs contracts/Published.toml contracts/deployments/testnet.json ':(exclude)app/scripts' | wc -l
0
exit=0
$ bash -c cd <repo> && git ls-files --others --exclude-standard -- app ':(exclude)app/scripts' | wc -l
0
exit=0
$ git -C <repo> cat-file -t 6f89dc3c3ae762348c189e9a8165cfc11d2983b8
commit
exit=0
$ bash final-147-4.sh
{"control_anti_fuga":"3b.7 otra vez (sin -i): lineas agregadas del arbol de trabajo y del ciclo"}
0
0
{"git_diff_exit_code_sources_tests":0}
0
0
{"sin_cambios_en_fuentes_tests_lock_y_testnet_json":true}
testnet.json
{"busqueda_de_valores_viejos_de_G1":"git grep -F -f viejo-g1-patrones.txt, fuera de documents y dentro (por archivo)"}
contracts/README.md:603:`1.86.0-dea419e6261a` (las cifras de gas de estas fixtures son "medidas con la PV 146"; `duel-clock` no se recapturó).
contracts/fixtures/duel-clock.localnet.json:9:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/duel-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-reads.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/game-tx.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/fixtures/house-admin.localnet.json:3:    "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/deployment.test.mjs:43:const SUI_CLI_VERSION = '1.86.0-dea419e6261a';
contracts/scripts/fixtures/localnet.deployment.json:14:  "suiCliVersion": "1.86.0-dea419e6261a",
contracts/scripts/publish.test.mjs:69:  suiCliVersion: '1.86.0-dea419e6261a',
      6 documents/COMPUERTA_PREUPGRADE_MULTIGAME.md
     10 documents/HANDOFF_MULTIGAME_146.md
      7 documents/HANDOFF_MULTIGAME_147.md
     62 documents/REPORTES_MULTIGAME_146.md
    264 documents/REPORTES_MULTIGAME_147.md
      2 documents/REVISION_HANDOFF_MULTIGAME_146_v1.md
      1 documents/REVISION_HANDOFF_MULTIGAME_147_v1.md
      7 documents/STATUS.md
{"busqueda_1_6":"1.86.0 | dea419e6261a | PV 146 | PV146 | 29e4faac en lo vigente que esta tarea toco (con contexto)"}
agents.md:82:Sui CLI `1.86.1` (release `testnet`) vía `suiup` en `~/.local/bin` (antes `1.86.0`, 2026-12-14, `1.84.0`, 2026-11-19 y `1.83.0`, 2026-10-30, que siguen instaladas; STATUS H1, sección Toolchain).
agents.md:316:| Cota de literales de `ListEvents` y literal prefijo | regla del **nodo** (V-4 de TASK-1b, PV 142; medida de nuevo con la PV 146, CLI `1.86.0`, y con la **PV 147, CLI `1.86.1`**, en #73: re-medición de `HANDOFF_MULT
contracts/README.md:599:Las tres se capturaron con la CLI `1.86.0` (PV 146) y **siguen así por diseño**: la re-medición de la PV 147 (`HANDOFF_MULTIGAME_147`,
contracts/README.md:603:`1.86.0-dea419e6261a` (las cifras de gas de estas fixtures son "medidas con la PV 146"; `duel-clock` no se recapturó).
contracts/README.md:609:| `app/scripts/capture-duel-clock.mjs` | `fixtures/duel-clock.localnet.json` | **Sandbox**, recapturada con la PV 146 / CLI 1.86.0 en #73 (TASK-3b; no se recapturó con la PV 147; verificada la identidad de 
contracts/README.md:658:El `testgame.move` **tal como compiló** con la CLI `1.86.0` en #73 (TASK-3b de `HANDOFF_MULTIGAME_146`; compiló como se propuso, sin
contracts/README.md:992:   PV 146 y la CLI `1.86.0` el 2026-12-15, dio el mismo resultado): el PTB atacante `[SplitCoins, accept, house::fees_collected]` (el
contracts/README.md:998:   (CLI `1.86.1`) en #73** (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28; con la PV 146 y la CLI `1.86.0`, el 2026-12-15, el mismo
contracts/README.md:1006:PV 147 (CLI `1.86.1`) en #73** (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28; con la PV 146, el 2026-12-15, el mismo resultado):
contracts/README.md:1499:   - **Medido en #73 con la PV 147** (CLI `1.86.1`, localnet aislada, 2026-12-28; con la PV 146 y la CLI `1.86.0`, las mismas cifras,
contracts/README.md:1568:  el mismo bytecode, la misma PV y el mismo paquete base (la misma cifra en las mediciones de la localnet con la PV 146 y con la PV
contracts/README.md:1699:destruida. Son historia de la 1.84.0 y no se recapturan; la forma se verificó igual con la 1.86.0 (PV 146) y con la 1.86.1 (PV 147) en
27:| Sui CLI | `sui 1.86.1-a303423c9359` (release `testnet`, publicado el 2026-12-15; PV máxima de la CLI: **147**), `suiup 0.1.1`, binarios en `~/.local/bin`; 
28:| CI | `.github/workflows/ci.yml`, `ubuntu-24.04`, `SUI_VERSION 1.86.1` / `SUI_COMMIT a303423c9359` = local (#3, D-20261030-13; #75; #85; #94). Al subir de v
32:| Framework | `std`/`sui` implícitas; fijados por `Move.lock` v4 a `2177079a531428cdd05fc726d1fe539ea82ca34c`, el piso de la PV **146** (repin de #85 el 2026
53:| toolchain @ `feature/issue-94-toolchain-1861` (#94), CLI `1.86.1-a303423c9359`, Node `v26.13.0`, 2026-12-19 | `ci.yml` (`SUI_VERSION`/`SUI_COMMIT`, SHA-256
54:| localnet aislada @ `feature/issue-94-toolchain-1861` (#94), CLI `1.86.1-a303423c9359`, 2026-12-19 | recaptura de `contracts/scripts/fixtures/*` y `contract
56:| re-medición de #73 sobre la PV 147 @ `feature/issue-73-multigame`, CLI `1.86.1-a303423c9359`, Node `v26.13.0`, 2026-12-28 | gates de `contracts`/`scripts`/
57:| localnet aislada G-1 y G-2 @ `feature/issue-73-multigame`, v1 con `1.83.0-16d2dc1e05ed` y red y upgrade con `1.86.1-a303423c9359` (PV 147 medida), 2026-12-
58:| re-medición de #73 @ `feature/issue-73-multigame`, CLI `1.86.0-dea419e6261a`, Node `v26.13.0`, 2026-12-15 | gates de `contracts`/`scripts`/`app` sobre la C
59:| localnet aislada G-1 y G-2 @ `feature/issue-73-multigame`, v1 con `1.83.0-16d2dc1e05ed` y red y upgrade con `1.86.0-dea419e6261a`, 2026-12-15 | ensayo de u
60:| toolchain @ `feature/issue-85-toolchain-1860` (#85), CLI `1.86.0-dea419e6261a`, Node `v26.13.0`, 2026-12-14 | `ci.yml` (`SUI_VERSION`/`SUI_COMMIT`, SHA-256
61:| localnet aislada @ `feature/issue-85-toolchain-1860` (#85), CLI `1.86.0-dea419e6261a`, 2026-12-14 | recaptura de `contracts/scripts/fixtures/*` y `contract
62:| app + deploy-image @ `feature/issue-85-toolchain-1860` (#85), Node `v26.13.0`, 2026-12-14 | gates de `app`, `check-deploy-image.sh . 8090` | 🟢 293 paquetes
160:| H1 | toolchain | ✅ 2026-10-30: `suiup` 0.1.1 en `~/.local/bin`; **Sui CLI `1.83.0-16d2dc1e05ed`** (release `testnet`, default). Node 20/22/26 vía nvm. Reg
172:| H13 | toolchain | testnet en PV `140` (medida 2026-10-30, época 1269; `05ad86a3e86c522deea116f80dc2bf2309a53363` para 140) y el lock en el piso de 139 (`7
173:| H14 | toolchain | `sui start` sale terminado por señal ante SIGTERM (código **143 o 144** según el arnés; lo que vale es: `kill -0` falla, el 19000 libre,
202:| #85 (Sui CLI 1.86.0 y `Move.lock` a la PV 146: testnet estaba en la PV 146 y la CLI 1.84.0 solo cubre la 142) | ✅ 2026-12-14 | PR #92 mergeado (`a3cdaa2`,
203:| #94 (Sui CLI 1.86.1 para la PV 147 y `Move.lock` verificado: testnet pasó a la PV 147 y la CLI 1.86.0 solo cubre la 146) | ✅ 2026-12-19 | PR #95 mergeado 
205:| Siguiente | ⏳ | MVP cerrado (tag `v0.1.0`). En curso: #73 (plataforma multijuego, PR #83 en borrador: plan v1.3.1 y handoff v1.2 aprobados por el MAYOR, 1
299:| #85 Sui CLI 1.86.0, `Move.lock` a la PV 146, 19 `mut` sin uso quitados de `house_tests.move`, fixtures recapturadas (puerto 19000) y docs | #92 → `a3cdaa2
300:| #94 Sui CLI 1.86.1 para la PV 147, `Move.lock` verificado sin delta (piso de la PV 146), bytecode idéntico y docs; sin fixtures nuevas | #95 → `68eb0d9` |
{"guarda_de_sui":"stat, ls, 12 hex de client.yaml, stash, du de .move, procesos sui"}
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
1
1
ef12fd09615f
0
229136	<HOME real>/.move
0
0
{"puerto_9000_ajeno":"igual que la linea base"}
 M agents.md
 M contracts/README.md
 M documents/ESTANDARES.md
 M documents/SMOKE_MULTIGAME.md
 M documents/STATUS.md
 agents.md                    |   8 +--
 contracts/README.md          | 151 +++++++++++++++++++++++++++----------------
 documents/ESTANDARES.md      |   2 +-
 documents/SMOKE_MULTIGAME.md |   2 +-
 documents/STATUS.md          |   4 +-
 5 files changed, 105 insertions(+), 62 deletions(-)
exit=0
$ sed -n 19p;23p <SMOKE_DIR>/steps-3.3.sh
suic ptb --split-coins gas '[10000000]' --assign s --move-call "$PKG2::coinflip::accept" "@$DATK" "@$HOUSE" s.0 @0x8 --move-call "$PKG2::house::fees_collected" "@$HOUSE" --gas-coin "@$GASB" --dry-run > "$SMOKE_DIR/tx/atk-dry.out.txt" 2> "$SMOKE_DIR/tx/atk-dry.err.txt"
suic ptb --split-coins gas '[10000000]' --assign s --move-call "$PKG2::coinflip::accept" "@$DATK" "@$HOUSE" s.0 @0x8 --move-call "$PKG2::house::fees_collected" "@$HOUSE" --gas-coin "@$GASB" --gas-budget 50000000 --summary > "$SMOKE_DIR/tx/atk-sent.out.txt" 2> "$SMOKE_DIR/tx/atk-sent.err.txt"
exit=0
$ sed -n 5p <SMOKE_DIR>/steps-3.3b.sh
txr cf-DATK-control "$B" "$GASB" - --split-coins gas '[10000000, 1000000]' --assign s --move-call "$PKG2::coinflip::accept" "@$DATK" "@$HOUSE" s.0 @0x8 --transfer-objects '[s.1]' "@$B"
exit=0
$ sed -n 4p;8p;11p;12p <SMOKE_DIR>/steps-3b4.sh
TG="$PK3::testgame::Testgame"
txr d1-create "$A" "$GASA" - --split-coins gas '[10000000]' --assign s --move-call "$PK3::testgame::create" "@$HOUSE" s.0 none 7u8; txs d1-create
txr d1-accept "$B" "$GASB" - --split-coins gas '[10000000]' --assign s --move-call "$PK3::testgame::accept" "@$D1" "@$HOUSE" s.0 1u8; txs d1-accept; evs d1-accept
txr d2-create "$B" "$GASB" - --split-coins gas '[10000000]' --assign s --move-call "$PK3::testgame::create" "@$HOUSE" s.0 none 7u8; txs d2-create
exit=0
$ sed -n 24p;28p;33p;36p;47p <SMOKE_DIR>/steps-3b4.sh
txr at1 "$B" "$GASB" 50000000 --move-call "$PK3::testgame::collect_part" "@$D1" "@$HOUSE" --assign c --move-call "$PK3::duel::claim_timeout<$TG>" "@$D1" "@$HOUSE" --move-call "$PK3::testgame::pay_part" "@$D1" c 0u8
txr at2 "$B" "$GASB" 50000000 --move-call "$PK3::testgame::collect_part" "@$D1" "@$HOUSE" --assign c --move-call "$PK3::duel::refund_stalled<$TG>" "@$D1" --move-call "$PK3::testgame::pay_part" "@$D1" c 0u8
suic ptb --move-call "$PK3::testgame::collect_part" "@$D1" "@$HOUSE" --assign c --move-call "$PK3::duel::cancel<$TG>" "@$D1" --move-call "$PK3::testgame::pay_part" "@$D1" c 0u8 --gas-coin "@$GASB" --gas-budget 50000000 --dry-run > "$SMOKE_DIR/tx/at3-dry.out.txt" 2> "$SMOKE_DIR/tx/at3-dry.err.txt"
txr at3 "$B" "$GASB" 50000000 --move-call "$PK3::testgame::collect_part" "@$D1" "@$HOUSE" --assign c --move-call "$PK3::duel::cancel<$TG>" "@$D1" --move-call "$PK3::testgame::pay_part" "@$D1" c 0u8
txr ct1 "$B" "$GASB" 50000000 --move-call "$PK3::testgame::collect_part" "@$D1" "@$HOUSE" --assign c --move-call "$PK3::duel::cancel<$TG>" "@$D2" --move-call "$PK3::testgame::pay_part" "@$D1" c 0u8
exit=0
$ sed -n 33p <SMOKE_DIR>/steps-3b3.sh
suic ptb --move-call "$PK3::duel::refund_stalled<$TG>" "@$C4D" --gas-coin "@$GASC" --dry-run > "$SMOKE_DIR/tx/c4-premature.out.txt" 2> "$SMOKE_DIR/tx/c4-premature.err.txt"
exit=0
$ sed -n 17,27p;59,69p <SMOKE_DIR>/lib.sh
txr() {
  local name="$1" who="$2" coin="$3" budget="$4"
  shift 4
  local extra=()
  [ "$budget" != "-" ] && extra=(--gas-budget "$budget")
  act_as "$who" || return 97
  suic ptb "$@" --gas-coin "@$coin" "${extra[@]}" --summary > "$SMOKE_DIR/tx/$name.sum.txt" 2> "$SMOKE_DIR/tx/$name.err.txt"
  local code=$?
  # El digest sale del resumen ("Digest: <d>") o, si la transaccion se ejecuto y fallo, de "Error executing transaction '<d>'".
  LAST=$(/usr/bin/grep -ohE "(Digest:[[:space:]]+|Error executing transaction ')[A-Za-z0-9]+" "$SMOKE_DIR/tx/$name.sum.txt" "$SMOKE_DIR/tx/$name.err.txt" | head -n1 | sed -E "s/^.*[ ']//")
  if [ -n "$LAST" ]; then
# cfnew <NOMBRE> <creador> <moneda> <opponent: none | some(@<direccion>)> [presupuesto]: crea un coinflip (apuesta 10 000 000)
# y guarda el ID del Duel en ids.env como $NOMBRE. La transaccion se llama cf-<NOMBRE>-create.
cfnew() {
  txr "cf-$1-create" "$2" "$3" "${5:--}" --split-coins gas '[10000000]' --assign s --move-call "$PKG2::coinflip::create" "@$HOUSE" s.0 "$4" || return $?
  idset "$1" "$(cre "cf-$1-create" '::duel::Duel<')"
}

# cfacc <nombre de tx> <ID del duelo> <firmante> <moneda> <presupuesto|->: acepta un coinflip (PTB de 2 comandos con Random al final).
cfacc() {
  txr "$1" "$3" "$4" "$5" --split-coins gas '[10000000]' --assign s --move-call "$PKG2::coinflip::accept" "@$2" "@$HOUSE" s.0 @0x8
}
exit=0
$ sed -n 14p <SMOKE_DIR>/steps-3.4d.sh
    cfacc "cf-$nm-accept" "${!nm}" "$B" "$GASB" -
exit=0
$ sed -n 17,18p <SMOKE_DIR>/steps-3.4e.sh
  cfacc "cf-$nm-lo" "${!nm}" "$B" "$GASB" "$((NET - 1))"
  cfacc "cf-$nm-hi" "${!nm}" "$B" "$GASB" "$NET"
exit=0
$ /usr/bin/grep -E ^export (PKG|PKG2|PK3|HOUSE|DATK|DOPEN|DINV2|DA5|DA20|D1|D2|C2D|C4D|UPCAP)= <SMOKE_DIR>/ids.env
export PKG=0x48d9b0106785471451605a9d21843733794447b8cfba40308d16204a0e5c356b
export HOUSE=0xc5c0bca92742344023104d73989a966bfb3948b58e4b8a451ed93f736dd49985
export UPCAP=0x1cb05960767f18f544a1a62143e9eb1e68c14761d92f02c97836416ecc77df03
export PKG2=0xdbaa8b44ab3bfeac41331e933388ed4982d74bb27fa245a448d5c71f72da85bd
export DOPEN=0x680f7b123b422a4f574b1d1f4b2cef80276ba9368c4765e006a9b5bc4f1ced97
export DA5=
export DA20=
export DA5=0x93959336ebe0c091a01a133ab1e33f666d614298aadce7dcaaae97be906c9b7b
export DA20=0xeed2292edf0698800eecb0e2e70155fcf183d699b2f4464856f82975387ead9c
export DINV2=0x69d77df5c085fc076921311e7877d9996765cc89a5dc814edaef101cffcff112
export DATK=0x3a332a3251335b8d4f0c0a2b9135c9e51edb9b6769cea0cbd53ec5beb7a2787a
export PK3=0x12bfd5d3ad8d2608e5423ae14b05014558e27ad23f84bf66763d38c3ed0bb84f
export C2D=0x4aa3280e02a70ab6f5b60d7f5c11ca80a7fd81a4a6c73590863955770e9e601d
export C4D=0x1e9dd2ce39ed51b6e7e87ac38432ca68cca48be2c7db154df9c308739cf5923a
export D1=0x3360acb7b62aca8f12cb795e40a04a4ffdc42e74c1a9a887e5106351e18c4f34
export D2=0xc34bced0877bf617f83ab90b74e23997e7420b09ce24e4cba2c4354c8a36036d
exit=0
$ sed -n 28,31p g2-147/lib.sh
    suic --json tx-block "$LAST" > "$SMOKE_DIR/tx/$name.json" || return 98
  fi
  return $code
}
exit=0
$ curl -fsS -X POST -H content-type: application/json -d {"query":"{ epoch { epochId protocolConfigs { protocolVersion } } }"} https://graphql.testnet.sui.io/graphql
{"data":{"epoch":{"epochId":1328,"protocolConfigs":{"protocolVersion":147}}}}exit=0
$ curl -fsS -X POST -H content-type: application/json -d {"query":"{ epoch { referenceGasPrice } }"} https://graphql.testnet.sui.io/graphql
{"data":{"epoch":{"referenceGasPrice":"1000"}}}exit=0
$ gh api repos/MystenLabs/sui/releases/tags/testnet-v1.86.1 --jq [.draft,.prerelease,.published_at]
[false,false,"2026-12-15T20:01:35Z"]
exit=0
$ gh api repos/MystenLabs/sui/releases?per_page=30 --jq [.[] | select(.tag_name | startswith("testnet-v")) | [.tag_name,.draft,.prerelease,.published_at]] | .[0:5]
[["testnet-v1.86.1",false,false,"2026-12-15T20:01:35Z"],["testnet-v1.86.0",false,false,"2026-12-08T19:19:11Z"],["testnet-v1.85.2",false,false,"2026-12-01T20:26:34Z"],["testnet-v1.85.1",false,false,"2026-11-24T22:28:43Z"],["testnet-v1.84.1",false,false,"2026-11-17T20:35:31Z"]]
exit=0
$ bash -c wc -c <scratchpad>/lib147.rs <scratchpad>/lib147.final.rs <scratchpad>/manifest147.json <scratchpad>/manifest147.final.json; cmp <scratchpad>/lib147.rs <scratchpad>/lib147.final.rs; cmp <scratchpad>/manifest147.json <scratchpad>/manifest147.final.json
300900 <scratchpad>/lib147.rs
300900 <scratchpad>/lib147.final.rs
107340 <scratchpad>/manifest147.json
107340 <scratchpad>/manifest147.final.json
816480 total
exit=0
$ bash -c sed -nE 's/^const MAX_PROTOCOL_VERSION: u64 = ([0-9]+);.*/\1/p' <scratchpad>/lib147.final.rs | head -n 1; jq -r '[keys[] | tonumber] | max' <scratchpad>/manifest147.final.json; jq -r '.["147"]' <scratchpad>/manifest147.final.json; jq -r '.["146"].git_revision' <scratchpad>/manifest147.final.json
147
146
null
2177079a531428cdd05fc726d1fe539ea82ca34c
exit=0
$ bash r6-147-4.sh <scratchpad>/tmp-rep-147-4.txt
{"grep1_40_a_64_hex_sobre_el_reporte":"lineas y valores distintos"}
41
29
{"grep2_0x_8_o_mas_hex_sobre_el_reporte":"lineas y valores distintos"}
15
14
{"grep3_claves_rutas_usuario_sobre_el_reporte":"lineas que acierta (se listan abajo)"}
{"grep4_hash_abreviado_sobre_el_reporte":"lineas"}
0
{"rastros_de_ejecucion_accidental":"command not found (lineas); Cannot run genesis|sui_config|Address already in use (lineas, listadas)"}
1
28:- Puertos y guardas al arrancar: 19000 libre (conteo 0), 9000 ajeno igual a la línea base de la parte 3 (`diff` sin salida), `~/.sui/sui_
91:- Guardas: `~/.sui` idéntico (`client.yaml` 244 B, mtime `2026-10-30 17:52:52.515735237 -0500`, `ef12fd09615f`, 1 archivo en `sui_config`
138:- Guarda de `~/.sui/sui_config/` (solo `stat`, `ls`, 12 hex de `sha256sum`; nunca `cat`): al arrancar (anexo 4.0), tras la edición y los
170:- **Lanzado en segundo plano en esta parte:** nada (ninguna localnet, ningún monitor, ningún `sui start`). `pgrep -c -x sui` = 0; 19000 
176:- Guardas sobre este borrador: `grep -c 'command not found'` y `/usr/bin/grep -nE 'Cannot run genesis|sui_config|Address already in use'
232:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
1252:2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
{"lineas_del_diff_git_diff_U0":"total, y lineas + que aciertan cada grep (1: 40-64 hex; 2: 0x y 8+ hex; 3: claves/rutas; 4: hash abreviado)"}
209
0
0
0
0
{"archivos_nuevos_en_el_repo":"git ls-files --others --exclude-standard"}
0
{"control_de_direcciones_C7":"solo conteos; conjuntos G-2 (5) y G-2+anteriores (20)"}
5
20
0
0
     31 0
31
0
0
5
{"guarda_de_sui":"stat, ls, 12 hex de client.yaml, du de .move, stash, procesos sui, puertos"}
2026-10-30 17:52:52.515735237 -0500 244 <HOME real>/.sui/sui_config/client.yaml
1
1
ef12fd09615f
229136	<HOME real>/.move
0
0
0
{"puerto_9000_ajeno":"igual que la linea base"}
exit=0


---

## Parte 4 — notas del orquestador tras la revisión del MID

El MID revisó la parte 4 (texto completo más abajo, "Parte 4 — revisión del MID"): **PASA CON CAMBIOS** (0 🔴, 0 🟠, 1 🟡, 7 🔵). Confirmó por su cuenta que 4.1 a 4.9 están completos, que ningún STOP aplicaba, que cada afirmación nueva del README tiene respaldo y rótulo correcto (ningún dato inferido presentado como medido ni ninguna medida de la 1.83.0 presentada como de la 1.86.1), que P-1 es literalmente el texto aprobado, que `check-deploy-image.sh` está bien justificado y que el reporte, los 32 anexos y los dos commits tienen **0** direcciones (conjuntos de 20 y de 5). El texto del DEV no se edita; lo que sigue se declara aquí.

- **P4-1 🟡 (C-3, no declarado por el DEV).** `c2-147-4.sh:21` (el script de arranque, anexo 4.0) corrió `printf 'n\n' | sui --version` con el **nombre** `sui` y **sin** la comprobación del hash del binario en el mismo comando, y el reporte dice (en "Branch y árbol de partida") que se comprobó "en el mismo comando de cada `sui move`" sin mencionarlo. **Se declara.** La versión impresa es `sui 1.86.1-a303423c9359` (la esperada), el sha256 completo del binario se verificó en la parte 1 y en cada `sui move` de los anexos 4.5a a 4.5c, `~/.sui` quedó idéntico (`ef12fd09615f`) y es el **único** caso: el orquestador buscó el nombre `sui` desnudo en todos los comandos de la transcripción del DEV y en los scripts `*-147-*.sh` y no hay otro. No se repite la medida. La auditoría mecánica del orquestador (punto 1 de la nota de la parte 4) buscaba solo la ausencia de `printf 'n\n' |`; **desde la próxima parte también busca un `sui` fuera de una línea con `sha256sum`**.
- **P4-2 y P4-4 🔵 ("según el arnés").** Era una causa que nadie midió. El orquestador **corrigió el texto vigente**: `agents.md:232` y `documents/STATUS.md` (H14 y la fila de la localnet) ya no dicen "según el arnés"; dicen que el código es 143 o 144, que fue **144** en las medidas de #75, #85 y #94 y 144 en G-1 y 143 en G-2 de #73, y que **la causa de la diferencia no se midió** ni se atribuye a la CLI. La fila 26 del reporte del DEV ("el texto ya lo dice así, sin atribuirlo a una versión") queda como la escribió el DEV: el texto vigente ya no atribuye ninguna causa.
- **P4-3 🔵 (STATUS, fila 1).** La fila conserva el paréntesis del snippet del handoff ("los 7 rojos de la fusión eran la CLI de `REAL_SUI_VERSION_OUTPUT` y la fixture de upgrade"), que es más completo que el "Snippet de STATUS usado" que pegó el DEV; el archivo es el fiel al handoff. El `npm audit` completo en **13** (y no 12) es el *high* `parse5`, una dependencia transitiva de **desarrollo** (parte 1, 1.5); producción sigue en 0.
- **P4-5 🔵 (fuente de la precedencia).** El orquestador agregó al README el nombre de las funciones del fuente del tag que respaldan la precedencia (`select_gas` de `sui-rpc-api` y `select_gas_with_fullnode`) y que se leyeron al preparar el handoff de la re-medición, no en la TASK-4; sigue rotulada "no medida en el caso mixto".
- **P4-6 🔵 (`exit=1` al final del anexo 4.0).** Es el `pgrep` sin coincidencias (cero procesos `sui`), no un error del arranque.
- **P4-7 🔵 (A-7).** La nota de la fila P6 de `SMOKE_MULTIGAME.md` ya no cita una etiqueta que ningún anexo muestra: dice que `sui client gas` muestra el saldo de dirección aparte de las monedas (en JSON, `addressMistBalance` y `addressSuiBalance`).
- **P4-8 🔵 (higiene).** Los 12 espacios finales están dentro de salidas pegadas literalmente (no se tocan); el script `jq` del anexo 4.4 solo comprueba la aritmética de los valores medidos que recibe (las cifras coinciden con las partes 2 y 3); la diferencia de 99 MIST se calcula y su causa no se midió, como dice el README.
- **Para la regeneración de la compuerta (apartado (G) del MID).** El MID dice que los datos de las partes 1 a 4 **alcanzan sin volver a medir**, con estas salvedades que la compuerta nueva tiene que rotular: la fila 15 (`_for_testing`) va "por identidad de bytecode, no re-medido con la 1.86.1" (ninguna parte corre `strings`); la fila 13 (sondas de compilación de `Collected`, V-14) sigue siendo de la 1.84.0; la CI sobre el head final no está todavía; la autorización D-20261215-01 está obsoleta; las cifras viejas ("≥ 1,40 SUI en una sola moneda", "≈ 1,06 SUI no medido", "≈ 2,5 SUI") se reemplazan por `S1` 1,40 y `S2` 2,55 SUI en una sola fuente y el cobro medido de 1 061 000 262 MIST; y se declaran **no medidos**: el caso mixto, `sui client upgrade` pagado desde el saldo de dirección en testnet, el cargo previo a un error temprano de la PV 147, el tramo "desde el neto" y la selección de varias monedas de la 1.86.1.
- **Borrados.** El MID ya no necesita los crudos de la parte 4 ni el `<SMOKE_DIR>` de G-2; la lista de borrados (decisión (f) de la nota anterior) puede ir al dueño. Los **conjuntos de direcciones** (`direcciones-*.txt`) se conservan hasta revisar la compuerta regenerada, porque el control C-7 de ese archivo los usa; se borran con el resto de la lista cuando el dueño lo autorice.

---

## Parte 4 — revisión del MID (transcrita sin editar)

# Revisión del MID: parte 4 del reporte del DEV (TASK-4 de `HANDOFF_MULTIGAME_147`) y las ediciones de documentos

Rol: MID. Árbol revisado: HEAD `c3f2e5b` (limpio), con `5b5cdc7` (ediciones de documentos del DEV y del orquestador) y `c3f2e5b` (nota del orquestador, reporte del DEV y la fila P6 de `SMOKE_MULTIGAME.md`). El último commit de contrato sigue siendo `ebeefc1` (C″). Solo lectura: `git diff/show/log`, `grep`, `jq`, `sed -n`, `stat`, `wc`, `cmp`. No corrí gates, ni `sui`, ni nada contra testnet; no edité ningún archivo del repo.

## Veredicto

**PASA CON CAMBIOS.** La TASK-4 está completa, no hay STOP sin levantar, las cifras del README coinciden con lo medido en las partes 2 y 3 y los rótulos "medido en #73" / "según el fuente del tag, no medido" / "inferido" están bien puestos. El cambio que pido es **uno** (🟡 P4-1: una violación de C-3 no declarada, de bajo riesgo real) y se resuelve con una nota del orquestador, sin tocar el README ni los anexos. El resto son sugerencias.

| Severidad | Cantidad | Hallazgos |
|---|---|---|
| 🔴 BLOCKER | 0 | |
| 🟠 MAJOR | 0 | |
| 🟡 MINOR | 1 | P4-1 |
| 🔵 SUGERENCIA | 7 | P4-2 a P4-8 |

---

## Respuestas por pregunta

### (A) ¿Se hizo todo 4.1 a 4.9? ¿Algún STOP? ¿Algo a medias o cambiado sin declarar?

- **4.1 a 4.9 completos.** 4.1: 16 hunks en `contracts/README.md` (20 `Edit` del DEV: 559, 563-570, 576-580, 582-585, 588-589 en el índice de herramientas de la transcripción), todos en pasajes que el handoff nombra (§6, `:243-252`). 4.2: `agents.md` (dos ediciones), `ESTANDARES.md:32`, `SMOKE_MULTIGAME.md:112` (P4). 4.3: `git diff origin/master -- .github/workflows/ci.yml` = 3 inserciones y 3 borrados en un solo hunk `@@ -243,12 +243,12 @@`, sin ediciones nuevas (el archivo no se toca desde `d66bff6`); `actionlint` no se corre, como manda 4.3. 4.4: costo y saldo (anexo 4.4 y reporte `:6242-6258`). 4.5: gates completos (anexos 4.5a-4.5o). 4.6: `check-deploy-image.sh` justificado. 4.7: controles finales (anexo 4.7a). 4.8: STATUS (dos filas, H14, "Siguiente"). 4.9: V-7 final (anexos 4.9a-4.9c) y "Datos para la compuerta" (`:6320-6334`, 13 puntos).
- **STOP.** Ninguno aplicaba. S-1 (PV distinta de 147): no, PV 147 en la época 1328 (anexo 4.8b, consulta a la API pública, `referenceGasPrice` 1000). S-2 (release posterior o `lib.rs`/manifest distintos): no, `cmp` de `lib.rs` (300 900 B) y `manifest.json` (107 340 B) contra los de 1.3 sale idéntico; `MAX_PROTOCOL_VERSION` 147; la entrada "147" del manifest es `null`; la lista de releases `testnet-v*` empieza en `testnet-v1.86.1` (publicado 2026-12-15) sin nada posterior. S-9 y S-10 (gates y bytecode): 309 PASS / 0 FAIL, 173/173, `check` verde, `npm audit --omit=dev --audit-level=high` = "found 0 vulnerabilities". Un STOP de "fuera de §6" tampoco: ver (D).
- **`check-deploy-image.sh` justificado.** Rehice los dos comandos de 4.6 contra el árbol de trabajo (solo lectura): 0 y 0. El pathspec es exactamente la lista blanca del `.dockerignore` (`package.json`, `package-lock.json`, `.npmrc`, `.nvmrc`, `app/`, `contracts/scripts/{publish,deployment}.mjs`, `contracts/Published.toml`, `contracts/deployments/testnet.json`) y `git log 6f89dc3..HEAD` sobre esas rutas está vacío; `6f89dc3` (C′) es ancestro de HEAD. El bundle `index-Bqk2BeEe.js` (963 258 B, sha256 `4ac515b3…fa00`) es el de la 1.5 (`REPORTES_MULTIGAME_147.md:80` y `:1466`). El DEV lo declara como "justificado, no corrido", bien rotulado.
- **V-7 final (4.9) cumple.** PV 147, época 1328 (la 1.3 dio 1327; el cambio de época está declarado y el orquestador lo escribió en U2.5 como "épocas 1327 y 1328, el mismo precio"), sin release posterior a 1.86.1, `lib.rs` y manifest idénticos a 1.3.
- **Desviaciones declaradas** (`:6265-6270`): la lista está completa salvo **un** punto: ver P4-1 (C-3 con `sui --version`).

### (B) Fidelidad de los documentos a lo medido

Revisé cada afirmación nueva del README contra las partes 2 y 3 y contra el fuente que el handoff cita. Resultado: **todas tienen respaldo y rótulo correcto**; ninguna medición de la 1.83.0 se presenta como de la 1.86.1; ninguna inferencia se presenta como medida.

U2.5 (`contracts/README.md:1494-1553`):
- **E/R/B/P.** `:1499-1503`: P = 1 060 000 000 (4 módulos y 2 dependencias), cómputo 1 061 000 000, almacenamiento 87 301 200, `E` 1 146 667 363, `R` 1 145 679 462, `B` 1 147 667 363 (= `E` + 1 000 000). Coinciden con la parte 2 (`:2191-2197`) y con el anexo 4.4. La fórmula `1 SUI + 0,01 SUI por módulo + 0,01 SUI por dependencia` (`:1496-1498`) se atribuye al release y al PR 28637 (fuente, no medición) y el valor P se rotula "medido en #73". La frase "con el precio 1000 son 1000 veces el precio de gas o una constante: con un solo precio no se distinguen" es honesta.
- **Sandbox de 5 módulos:** `E` 1 163 355 363, `R` 1 162 367 462, `B` 1 164 355 363: coinciden con la parte 3 (`P` = 1 070 000 000).
- **S1 y S2 (recalculados).** S1 = ⌈máx(`B`, `E`, `R`) × 1,2⌉ = ⌈1 147 667 363 × 1,2⌉ = ⌈1 377 200 835,6⌉ = 1 377 200 836 MIST → 1,40 SUI (múltiplo de 0,05 al alza). S2 = S1 + máx(`B`, 1 061 000 262) = 1,40 + 1,147667363 = 2,547667363 → 2,55 SUI. Ambas, "en una sola fuente" (una moneda **o** el saldo de dirección), `:1494-1495` y `:1507-1509`. Coinciden con el anexo 4.4 y con la decisión (a) del orquestador. Nota: el script `jq` del anexo 4.4 trae los valores medidos escritos a mano (solo aritmética, ver P4-8).
- **Tres tramos del presupuesto** (`:1523-1531` en la numeración del bloque): (i) por debajo de 1 061 000 000: rechazado al firmar, sin digest y sin cobro (medido con `test-upgrade --gas-budget` 1 060 000 000; texto en `REPORTES_MULTIGAME_147.md:2112` y `:3642-3645`); (ii) entre el mínimo y el neto: `InsufficientGas`, cobra **1 061 000 262** = 1 061 000 000 + 2 622 000 − 2 621 738 (medido con 1 100 000 000, **un solo punto**; el README lo dice y "no extiende el cobro a todo el tramo", exactamente lo que pidió F-2 de la nota del orquestador de la parte 2); (iii) desde el neto: éxito, rotulado "inferido del éxito con `B` > `R`; **no se midió como tramo**". Correcto.
- **Reintento fallido** (`PackageUpgradeError { PackageIDDoesNotMatch }` en el comando 1, cobra 1 061 000 262, `gasData.budget` 1 062 988 163): coincide con la parte 2 (`:2160-2179`) y con el texto pegado por el orquestador en `:3660` y siguientes.
- **Upgrade pagado desde el saldo de dirección** (`:1511-1517`): ADMIN con 0 monedas y 5 000 000 000 MIST de saldo de dirección, `gasData.payment` vacío, `E` = 1 146 667 363 igual a la corrida con moneda, `B` 1 147 667 363, almacenamiento 86 313 200 y reembolso 1 633 837 contra 87 301 200 y 2 621 738, `R` 1 145 679 363 (−99), saldo bajó exactamente `R`. Verifiqué la resta: 86 313 200 − 87 301 200 = −988 000 y 1 633 837 − 2 621 738 = −987 901, neto −99. El README conserva el límite que pidió F-10: "se midió con `test-upgrade` en la localnet; **no se midió** `sui client upgrade` pagado así en testnet", "se reprodujo la configuración de poco saldo de dirección, no la cuenta real del owner". `parseUpgradeOutput` lee las dos formas (el DEV lo dice y la parte 2 lo midió con `effects.accumulatorEvents`).
- **Precedencia** (`:1526-1529`): rotulada "según el fuente del tag `testnet-v1.86.1`, **no medida en el caso mixto**; medido son los dos casos puros". Correcto como rótulo. Ver P4-5 (la fuente la leyeron el MID y el MAYOR en el handoff, no el DEV en la TASK-4).
- **Error temprano de la PV 147** (`:1543-1545`): "según el fuente del tag, **no medido en #73**" y cita la línea del changelog de `lib.rs` ("Charge the pre-execution charge to transactions with an early error"). Correcto.
- **Dos formas de juntar monedas** (`:1545-1553`): `merge-coin` con tercera moneda = 2 976 000 (1 000 000 + 1 976 000); PTB `sui client ptb --merge-coins gas "[@ID]" --gas-coin "@ID"` = 1 988 000 (1 000 000 + 988 000); `--gas-coin` sin `@` no arma el PTB (texto del error en `REPORTES_MULTIGAME_147.md:3677-3680`). Coinciden con la parte 2. Y el README **no** afirma la selección de varias monedas de la 1.86.1 (F-3): lo deja "comportamiento del cliente, no medido en #73" (`:1559`).
- **U3** (`:1566-1571`): "`E` = 1 146 667 363 (medido con la PV 147, CLI `1.86.1`…)" y la cota de control sobre el `Gas estimado`: correcta. **`:1178`**: el reintento con el pubfile viejo "paga el cargo de la PV 143: medido en #73 con la PV 147, 1 061 000 262 MIST, ≈ 1,06 SUI" (sin el viejo "según el PR 28637; no medido"). **U5** (`:1607`) y **Recuperación** (`:1660`): la misma cifra y el mismo rótulo. Sin contradicción entre U2.5, U3, U5 y Recuperación.
- **Reglas del nodo** (`:985-1008`, "Dependencias del protocolo"): "Medida con la **PV 147** (CLI `1.86.1`) en #73 (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28; con la PV 146 y la CLI `1.86.0`, el 2026-12-15, el mismo resultado)". Coincide con las filas 18 y 19 de la parte 3 (atacante rechazado, control aceptado, cota de `ListEvents` 10/11/prefijo, clique caliente con `InvalidArgumentToPrivateEntryFunction` en el comando 1). Se conserva "se re-verifican en cada task de toolchain que suba la PV".
- **Fixtures del grupo D** (`:599-609`): "las tres se capturaron con la CLI `1.86.0` (PV 146) y **siguen así por diseño**", "las cifras de gas de estas fixtures son 'medidas con la PV 146'", `duel-clock` "no se recapturó con la PV 147; verificada la identidad de bytecode de los 4 módulos". Es exactamente la rama 3b-min (M-9). Verifiqué los hashes de bytecode contra la parte 1 (`:108-111`) y contra `REPORTES_MULTIGAME_146.md:1465-1468`: `coinflip` ad956b0b…, `duel` 035b82c2…, `game` 477c83e5…, `house` 326b82e8…, iguales. Esto cierra la brecha de M-9 (ii) que dejé abierta en la revisión de la parte 3.
- **Sandbox** (`:658-661`): "compiló sin ajustes con la CLI `1.86.1` en #73 (147), con los mismos tres avisos" (dos `WC09014` y un `WC09011`): los tres avisos están en los anexos de la parte 3 (`:5143-5163`).
- **Restos viejos (iv).** Grepeé `contracts/README.md`, `agents.md`, `documents/ESTANDARES.md`, `documents/SMOKE_MULTIGAME.md` y `documents/STATUS.md`:
  - "≥ 1,40 SUI en una moneda", "≈ 1,06 SUI según el PR 28637; no medido", "≈ 2,5 SUI": 0 restos en el README; la única mención del PR 28637 (`:1497`) es la fuente de la fórmula, no un rótulo de medida.
  - Las 17 menciones de `1.86.0` / `PV 146` / `dea419e` en el README son todas **intencionales** y coinciden con la clasificación del DEV en el anexo 4.7a: grupo D (`:599`, `:603`, `:609`), historia de la 1.86.0 en el sandbox (`:658`), "con la PV 146 y la CLI `1.86.0`, el mismo resultado" (`:992`, `:998`, `:1006`, `:1499`, `:1568`, `:1699`).
  - `STATUS.md:204` (la fila larga de #73) conserva "saldo de gas ≥ 0,5 SUI (el dry run de la localnet estimó ≈ 0,087 SUI)", "sin autorización de upgrade" y las cifras de TASK-1a con la CLI 1.84.0: es historia fechada de esa fila y no es un resto de la parte 4. No pido tocarla.
- **Vallas de código:** 52 antes y 52 después (`^```), 0 líneas de valla en el diff, 72 con indentadas (par). Las tablas y listas tocadas (fila `duel-clock` `:609`, bloque U2.5 en viñetas) renderizan sin romperse (solo lectura; revisé que cada fila de tabla conserve el mismo número de columnas).
- **Referencias de línea.** Las que el DEV cita en el reporte coinciden con el árbol: `:985` ("Dependencias del protocolo"), `:1247` (P-1), `:1473` (U2), `:1494-1553` (U2.5), `:1555` (U3), `:1652` (Recuperación). Sin referencias rotas.

### (C) P-1

- El párrafo nuevo en `contracts/README.md:1247` es **literalmente** el texto aprobado: extraje la línea 682 de `git show ef0e8c3:documents/HANDOFF_TOOLCHAIN_147.md` sin el prefijo "> " (1055 caracteres) y `grep -cFx` sobre el README da **1**. El hunk `@@ -1236,4 +1247 @@` reemplaza solo el párrafo viejo de 4 líneas ("`protocolVersion` debe ser la PV del framework de `Move.lock`…"). D-20261228-01 y D-20261228-02 existen en `documents/DECISIONES.md:13-27`.
- U2.1 (`:1476`) conserva su semántica: "la CLI `1.86.1` cubre la PV 147; **si es mayor: no se sigue**". El texto nuevo de P-1 es compatible: la PV de testnet ≤ la `MAX_PROTOCOL_VERSION` de la CLI; el lock puede estar en un piso menor; "no publicar" si testnet > máximo de la CLI o el job dice "CLI atrasada" o "lock atrasado".

### (D) Otros documentos

- **`agents.md:232`.** La extensión autorizada: "`sui start` sale terminado por la señal ante SIGTERM (código 143 o 144 según el arnés); el harness marca el comando como fallido: es esperado. Lo que vale es: `kill -0` falla, con el 9000 el que sea (…) y no queda ningún `sui` vivo." Sustituye la frase vieja "1.83, 1.84, 1.86.0 y 1.86.1 salen con código 144". No lo atribuye a la CLI. Ver P4-2 sobre "según el arnés".
- **`agents.md:316`.** La cota de `ListEvents` pasa a "medida … con la PV 147, CLI `1.86.1`, en #73 (re-medición de `HANDOFF_MULTIGAME_147`, 2026-12-28)". Respaldo: fila 19 de la parte 3.
- **`documents/ESTANDARES.md:32`.** Solo cambia el paréntesis de SEG-5 (el diff por palabras muestra `-146`/`+147`, nada más); las cifras de SEG-5 (4 397 200 / 7 399 200) están en la parte 3.
- **`documents/SMOKE_MULTIGAME.md`.** P4 (`:112`): `1.86.1-a303423c9359` (solo eso cambia). P6 (`:114`, **A-7 redactado por el orquestador**): correcto y honesto. Dice que una cuenta que solo recibió SUI por faucet o por transferencia puede no tener moneda de gas, que la app arma la apuesta con `splitCoins(gas)` (verificado por el orquestador en `app/src/sui/transactions/duel.ts:63,94` y `game.ts:39`), que **no se midió con una cuenta así** (la localnet usó cuentas con monedas), que se verifica en el primer `create` y el primer `accept`, y que un fallo se registra como hallazgo de la app, no del contrato. Un matiz en P4-7.
- **`documents/STATUS.md`.**
  - *Fila 1* (`:56`): 0 warnings / 0 lints / 309 PASS, bytecode idéntico, `node --test` 173/173, app 2138 tests en 97 archivos, bundle 963 258 B, `npm audit` 13 (producción 0), testnet PV 147 (época 1328). Cada cifra está en el reporte (anexos 4.5a-4.5o).
  - *Fila 2* (`:57`): `E`/`R`/`B`, sandbox, reintento, tramos, 2.8c, S1/S2, reglas del nodo con fecha y PV, SEG-5, grupo D, "143 o 144": todas coinciden con el reporte. Dice "(PV 147 medida)" y "medido con `test-upgrade`" donde corresponde.
  - *H14* (`:173`): "sale terminado por señal … (código **143 o 144** según el arnés; lo que vale es: `kill -0` falla, …)": fiel a P3-12 (**no** atribuye el código a una versión). Dos detalles en P4-2.
  - *"Siguiente"* (`:205`, reescrita por el orquestador): es verdadera y completa: la rama integró `master` y se re-midió; falta la revisión del MID y del MAYOR, la compuerta regenerada, la autorización nueva del owner (la anterior, D-20261215-01, ya no vale) y el upgrade con el recorrido de UX por el owner; P-1 editada según D-20261228-01; #98 se integra después (D-20261228-02). Desaparecieron los restos de "la branch de #73 sigue en la 1.86.0" y la cita `contracts/README.md:754-757`.
- **Fuera de §6.** `git diff --stat` de `5b5cdc7` y de `c3f2e5b`: solo `agents.md`, `contracts/README.md`, `documents/ESTANDARES.md`, `documents/SMOKE_MULTIGAME.md`, `documents/STATUS.md` y `documents/REPORTES_MULTIGAME_147.md`. **0 archivos** fuera de `documents/**/*.md` más `agents.md` y `contracts/README.md` (ambos `.md`). `git log -1 -- . ':(exclude)documents' ':(exclude,glob)**/*.md'` = `ebeefc1`. Nada en `contracts/sources`, `tests`, fixtures ni scripts. La única edición fuera de lo escrito en §6 es la extensión autorizada de `agents.md:232`, y las tres del orquestador (fila "Siguiente", "épocas 1327 y 1328" en U2.5 y A-7 de P6), todas declaradas en la nota del orquestador (`:6097-6121`).

### (E) Gates (recontados desde los anexos, no de la prosa)

- `sui move build`, `--lint`, `sui move test`: **309 líneas `[ PASS`**, 0 `FAIL`, "Total tests: 309; passed: 309; failed: 0", **0 avisos**, 0 lints (anexos 4.5a-4.5c). Cada comando muestra `test "$(sha256sum <ruta literal sui-v1.86.1> …)" = 2eff15ea…12ae6c && … printf 'n\n' | <ruta literal> move …` **en el mismo comando** (C-3 cumplido en los `sui move`).
- `node --test`: **173 `✔`, 0 `✖`** (0 fallos, cancelados, omitidos ni todo); `check`: "1 despliegue(s) válidos y coherentes con Published.toml".
- App: `npm ci` (293 paquetes añadidos, 295 auditados), `npm audit signatures` (292 firmados, 143 con atestaciones), **`npm audit --omit=dev --audit-level=high` = "found 0 vulnerabilities"**, lint y typecheck en 0, vitest **97 archivos / 2138 tests**, bundle `index-Bqk2BeEe.js` 963 258 B con el mismo sha256 que 1.5.
- **`npm audit` completo en 13** (`{"info":0,"low":0,"moderate":10,"high":1,"critical":2,"total":13}`; solo de desarrollo: `cross-spawn` y `vite` críticos, `parse5` *high*, el resto *moderate*). El handoff y #94 decían 12. **Está explicado y declarado**: la parte 1 (`:24`, `:38`, `:82`) dice que el *high* nuevo es `parse5` (GHSA-wp8c-jm64-5g84, dependencia transitiva de desarrollo) y que producción sigue en 0; la parte 4 lo vuelve a medir en 13 sin cambio. La fila de STATUS dice "13 (producción 0)" sin nombrar la causa (P4-3).

### (F) Reglas y limpieza

- **Direcciones (solo conteos).** Conjunto de 20 y conjunto de 5: **0 y 0** sobre el tramo de la parte 4 (1456 líneas), **0 y 0** sobre la suma de los 32 `anexo-147-4.*.txt`, **0 y 0** sobre `git show 5b5cdc7` y sobre `git show c3f2e5b`; 0 sobre `README`, `STATUS` y `agents.md`. Controles con dientes (para saber que el conteo detecta): `duel-tx.localnet.json` contra el conjunto de fixtures da 86 y `localnet-upgrade-duel-coinflip.json` contra el de 20 da 10. Los 33 `raw-147-4.*.txt` dan 0 con el conjunto de 5 (esperado: la TASK-4 no abrió ninguna localnet).
- **Patrones.** Nombre de usuario del sistema o del repositorio: 0 y 0 (diff y tramo). `/home/` o `/Users/`: 1 y 1, **la misma línea**, la que cita el patrón de §R-6. Carpetas de sesión del arnés: 1 y 1 (la misma línea). Claves y frases (`suiprivkey`, `mnemonic`, `seed phrase`): 2 en el diff (una línea de contexto de SEG-3 en `ESTANDARES.md` y la cita del patrón) y 1 en el tramo (la cita): todas benignas. Las direcciones abreviadas `xxxx…xxxx`: 0. Palabras de cierre en los mensajes de los dos commits: 0.
- **Espacios finales.** `git diff --check`: 0 en `5b5cdc7`, 12 líneas en `c3f2e5b`, todas dentro de salidas pegadas en los anexos (🔵 P4-8).
- **Transcripción del DEV, TASK-4** (87 `Bash` y 47 `Write`/`Edit`, como cuenta el orquestador): 0 `rm`/`rmdir`/`shred`; 0 escrituras de git (solo `status`, `diff`, `show`, `log` y `stash list`); 0 `sui client`/`keytool` en comandos directos; 0 heredoc; 0 `sed -i`/`tee`/`node -e`/`python -c`; 0 segundo plano; 0 `sudo`/Railway/Chrome/`docker` (las coincidencias de `docker` son los nombres `Dockerfile` y `.dockerignore` del comando de 4.6). Red: solo `curl` por `POST` a la API pública de testnet y `gh api` con `GET` (anexo 4.8b). Las redirecciones a archivos del scratchpad son las declaradas (extracción del texto de P-1, las líneas viejas de U2.5 y las dos copias finales de `lib.rs` y `manifest.json`); `cat anexo >> reporte` arma el reporte.
- **Los deslices de C-13 que el DEV declara están bien contados:** un `echo done` real (llamada 536, la de `c2-147-4.sh`) y dos símbolos sin efecto `echo_=0` (llamadas 621 y 647). **No encontré otro `echo` ni `printf` suelto.** Lo que sí encontré, y no está declarado: P4-1 (C-3).
- **Los diez `*-147-4.sh`:** revisados por patrón (sin `rm`, sin escritura de git, sin `docker`, `suiup`, `sudo`, Railway ni `sui client`); leí completos `c2-147-4.sh` y `gates-contracts-147-4.sh`. El único `sui` de los scripts es `move build/test` con la guarda de hash y `printf 'n\n' |`, **salvo** `sui --version` en `c2-147-4.sh:21` (P4-1).

### (G) ¿Alcanzan "Datos para la compuerta" y las partes 1 a 3 para regenerar `COMPUERTA_PREUPGRADE_MULTIGAME.md` para C″ (`ebeefc1`) sin re-medir?

**Sí, con las salvedades de abajo, que son del MID al regenerar y no un faltante del DEV** (los 13 puntos de `:6320-6334` son exactamente los que pide 4.9 del handoff). No regeneré la compuerta (es otra tarea).

Cubierto con evidencia de PV 147: puntos 1 (línea base y SHA de los binarios), 2 (upgrade, 24 `typeOrigins`, `House`, `UpgradeCap`, sin delta), 3 (bytecode), 4 (SEG-5), 6 (C2 y C4), 8 (gate de app, parte 4), 9 (presupuesto, reintento y error temprano), 12 (sondas de clique caliente), 13 (cota de `ListEvents`), 14 (smoke de testnet con A-7), 16 (tabla de gasto, barrido, reglas del protocolo, upgrade), 17 (grep de §R-6), las tablas de costo y S1/S2 (`:6242-6258`).

Lo que falta o que la compuerta nueva debe decir de otra forma:
1. **Fila 15 (control de `_for_testing` y visibilidad con un `build` de producción de la 1.86.1).** Ninguna de las partes 1 a 4 corre `strings … | grep -c _for_testing` (0 coincidencias en el reporte). Se apoya en la **identidad de bytecode** de los cuatro módulos entre 1.86.1, 1.86.0 y `REPORTES_MULTIGAME_146` (parte 1, `:108-111`; punto 3 de los datos): el bytecode es idéntico, así que la salida del control es idéntica, y el handoff mismo dice que cualquier diferencia habría sido S-3(c). La compuerta nueva debe decir "**por identidad de bytecode, no re-medido con la 1.86.1**", no "CUMPLE con la 1.86.1".
2. **Fila 13 (sondas de compilación de `Collected`):** igual que la compuerta anterior, los mensajes de V-14 son de la 1.84.0; la parte 3 midió el clique caliente con la PV 147 pero no repitió las sondas de compilación. Mantener la "pregunta al MAYOR".
3. **Fila 1 (CI en verde sobre el `H` final):** depende de la CI del PR, que corre después del push; no está en el reporte.
4. **"Huella" de los archivos que no son `.md` en C″:** dato de `git` (C″ = `ebeefc1`, 0 archivos fuera de `documents/**/*.md` cambiados desde entonces); lo regenero yo.
5. **Autorización del owner:** la anterior (D-20261215-01) está obsoleta y la compuerta anterior citaba "≥ 1,40 SUI en una sola moneda", "≈ 1,06 SUI … no medido" y "≈ 2,5 SUI": hay que reemplazarlas por S1 1,40 / S2 2,55 SUI en una sola fuente, el cobro medido 1 061 000 262 y el cuadro "medido / según el fuente / inferido / no medido" de la sección 7 de los datos.
6. **Pendientes que la compuerta debe declarar como no medidos:** el caso mixto (moneda de gas más saldo de dirección), `sui client upgrade` pagado desde el saldo de dirección en testnet, el cargo previo a un error temprano de la PV 147, el tramo "desde el neto" y la selección de varias monedas de la 1.86.1.

### (H) Coherencia y redacción del reporte

- **Sin contradicciones internas** entre el cuerpo del DEV, la tabla de §8, "Datos para la compuerta" y los anexos en cifras ni en rótulos.
- **Citas sin anexo propio.** El DEV declara dos (el texto del rechazo del tramo (i) y el PTB sin `@`) que viven en la parte 2 (`:6274`). **Verificado:** el texto del rechazo está en la tabla de 2.5b (`REPORTES_MULTIGAME_147.md:2112`) y completo, con su línea de contexto, en la nota del orquestador de la parte 2 (`:3636-3645`); el error del PTB sin `@` ("Expected an address", "Addresses or object IDs require the character '@' in front") está en la misma nota (`:3677-3680`) y descrito en `:2157`. La afirmación del orquestador (punto 6 de su nota) es correcta.
- **Tabla de §8 (filas 1 a 26, `:6223-6240`).** Las filas 1 a 11 y 10b coinciden con la tabla que el orquestador completó para la parte 2 (`:3700` y siguientes) y con la parte 1; las filas 12 a 25 remiten a la tabla de la parte 3 (que revisé). **Fila 26:** "PASA, con la diferencia ya declarada del código de `sui start`": PV 147 época 1328, `referenceGasPrice` 1000, sin release posterior, 19000 libre, 9000 ajeno igual, `~/.sui` idéntico (`ef12fd09615f`), `localnet.json` ausente, `pgrep -c -x sui` = 0, ningún `rm`; `sui start` terminó con 144 en G-1 y 143 en G-2. Todo respaldado en los anexos 4.7a y 4.9a-4.9c. Un detalle en P4-4.
- **Afirmaciones sin anexo.** Todos los errores y rechazos que sostienen una conclusión tienen su texto pegado (anexos 4.1e-4.1g para los hunks, 4.8 para los PTB, 4.9 para V-7). Los cuatro puntos "no medido" del reporte (`:6320-6334`, puntos 7 y 9) se rotulan como tales.

---

## Hallazgos

### P4-1 🟡 MINOR: `sui --version` sin la guarda del hash y con el nombre `sui` (C-3), no declarado

- **Dónde.** `c2-147-4.sh:21` (script del scratchpad corrido por `capture.sh`; salida en el anexo 4.0, línea "sui 1.86.1-a303423c9359", reporte `:6339` y siguientes). El DEV declara en `:6152` que "el binario … de hash `2eff15ea…12ae6c` se comprobó **en el mismo comando** de cada `sui move`, anexos 4.5a-4.5c; `printf 'n\n' |` delante de cada `sui`".
- **Qué.** El script ejecuta `printf 'n\n' | sui --version` con el **nombre** `sui` y sin `test "$(sha256sum …)" = …` en el mismo comando. C-3 (`HANDOFF_MULTIGAME_147.md:169`) dice: "Toda invocación de `sui` (también `--version`) lleva `printf 'n\n' |` delante **y** la comprobación del hash en el mismo comando … **no se usa el nombre `sui`**". Lo del `printf 'n\n' |` sí se cumple. La lista de deslices de C-13 (`:6265-6270`) y la frase de `:6152` no lo mencionan. La auditoría mecánica del orquestador (`:6101`, punto 1: "`sui` sin `printf 'n\n' |` delante: 0") busca la ausencia del `printf`, no la ausencia del hash, así que no lo atrapa.
- **Por qué importa.** C-3 viene de una lección de #94: confiar en el nombre `sui` es lo que dejó pasar un binario equivocado una vez. Aquí el riesgo real es **bajo**: la salida (`sui 1.86.1-a303423c9359`) es la esperada, el hash del binario se verificó completo en 1.1 y en cada `sui move` de 4.5a-4.5c (el handoff dice que el `sui` por defecto es un archivo con el mismo hash), y `~/.sui` quedó idéntico (`ef12fd09615f`). Pero la regla es explícita y el reporte afirma lo contrario sin matiz, y un reporte que se transcribe sin editar tiene que traer sus deslices declarados.
- **Propuesta.** Una nota del orquestador (no se edita el texto del DEV) que declare: "El anexo 4.0 corrió `sui --version` con el nombre `sui` sin la guarda de hash (C-3); la versión impresa es la 1.86.1, el hash se verificó completo en 1.1 y en 4.5a-4.5c, y `~/.sui` no cambió. No se repite." No hace falta re-medir. La auditoría del orquestador debería buscar también `sui` fuera de una línea con `sha256sum` (para la próxima parte).

### P4-2 🔵: "según el arnés" y el paréntesis de H14

- **Dónde.** `agents.md:232`, `documents/STATUS.md:173` (H14), `REPORTES_MULTIGAME_147.md:6240` (fila 26).
- **Qué.** (a) El texto nuevo dice "código 143 o 144 **según el arnés**": atribuye la diferencia a una causa (el arnés) que **nadie midió**; lo que se midió es 144 en G-1 y 143 en G-2 de la misma CLI en el mismo equipo (P3-12 recomendó "143 o 144 (cierre por SIGTERM…)" y **sin** atribuir la causa). (b) El paréntesis de H14 sigue listando "la 1.84 se midió en #75, … la 1.86.0 en #85 … y la 1.86.1 en #94" justo detrás de "143 o 144": se puede leer como que esas mediciones dieron 143 o 144 (dieron 144), y no cita la medición de #73 donde apareció el 143.
- **Por qué importa.** Es un texto de referencia que el próximo agente leerá; una causa no medida escrita como hecho se repite.
- **Propuesta.** Quitar "según el arnés" (o "que no se atribuye a la CLI ni a una causa medida") y añadir "(144 en #75, #85 y #94; 143 y 144 en #73)". No bloquea.

### P4-3 🔵: STATUS fila 1 (wording) y la causa del `npm audit` 13

- **Dónde.** `documents/STATUS.md:56`; `REPORTES_MULTIGAME_147.md:6316` ("Snippet de STATUS usado") contra `:6613` (diff real en el anexo 4.2b); parte 1 `:40` y `:220`.
- **Qué.** (a) El archivo trae "(los 7 rojos de la fusión eran la CLI de `REAL_SUI_VERSION_OUTPUT` y la fixture de upgrade)", que **sí** es el texto del snippet del handoff (`HANDOFF_MULTIGAME_147.md:361`), pero el "Snippet de STATUS usado" del reporte (`:6316`) no lo trae, y la parte 1 (`:40`) dice "una única causa" (`REAL_SUI_VERSION_OUTPUT`); el handoff (`:11`, discrepancia 2) explica el segundo acoplamiento (la fixture comparada byte a byte). El archivo es fiel al handoff; es el snippet del reporte el que se acortó. (b) La parte 1 (`:220`) prometió que el snippet diría 13 "con esa causa" (`parse5`); la fila dice solo "13 (producción 0)".
- **Por qué importa.** Trazabilidad menor: quien compare la fila con el reporte ve dos textos distintos.
- **Propuesta.** Una frase en la nota del orquestador ("la fila 1 conserva el paréntesis del snippet del handoff; el 13 es el *high* `parse5` de desarrollo, ver 1.5"). No hace falta tocar STATUS.

### P4-4 🔵: la fila 26 y el tramo "terminó con 144 en G-1 y 143 en G-2"

- **Dónde.** `:6240`.
- **Qué.** La fila 26 dice que el texto "ya lo dice así, sin atribuirlo a una versión", pero con "según el arnés" (P4-2) lo atribuye a una causa. Por lo demás la fila es correcta y completa.
- **Propuesta.** Se resuelve con P4-2.

### P4-5 🔵: la fuente de la precedencia no la releyó el DEV en la TASK-4

- **Dónde.** `contracts/README.md:1526-1529`.
- **Qué.** "Según el fuente del tag `testnet-v1.86.1`" se apoya en la lectura de `select_gas_with_fullnode` que hicieron el MID y el MAYOR en el handoff (M-13, discrepancia 4, v1.1/v1.2); en la TASK-4 el DEV solo trae `lib.rs` y el manifest para S-2. El rótulo es correcto ("no medida en el caso mixto"), pero el README no dice **qué archivo ni qué función** del tag.
- **Propuesta.** Citar en el README el nombre de la función (`select_gas_with_fullnode`) y que se leyó en el tag `testnet-v1.86.1`; así el owner puede ir al fuente si el caso mixto le toca.

### P4-6 🔵: el anexo 4.0 termina con `exit=1` sin explicación

- **Dónde.** Anexo 4.0 (`:6339` y siguientes), línea final.
- **Qué.** El anexo termina en `exit=1`: es el `pgrep -c -x sui` = 0 (sin procesos; `pgrep` devuelve 1 cuando no hay coincidencias), no un error del arranque. No se explica en el texto.
- **Propuesta.** Una frase en la nota del orquestador. Sin consecuencias.

### P4-7 🔵: A-7 cita una etiqueta que ningún anexo muestra

- **Dónde.** `documents/SMOKE_MULTIGAME.md:114` ("`sui client gas` lo muestra como 'address balance'").
- **Qué.** Los anexos muestran los **campos** `addressMistBalance` y `addressSuiBalance` en JSON, no una etiqueta "address balance" en la salida de texto.
- **Propuesta.** Decir "`sui client gas` muestra el saldo de dirección aparte de las monedas (campos `addressMistBalance` y `addressSuiBalance` en JSON)" o quitar las comillas. No cambia lo que el owner tiene que hacer.

### P4-8 🔵: higiene menor

- **Dónde.** `git diff --check` de `c3f2e5b` (12 líneas con espacios finales dentro de salidas pegadas en los anexos); anexo 4.4 (script `jq` con los valores medidos escritos a mano); README `:1515` ("la diferencia de 99 MIST no se explicó").
- **Qué.** (a) Los espacios finales son parte de la salida literal pegada; no se tocan. (b) El script del anexo 4.4 solo comprueba la aritmética de los valores que le pasa (que sí coinciden con los anexos de las partes 2 y 3, que revisé); no recalcula desde los JSON. (c) La diferencia de 99 MIST (almacenamiento −988 000 y reembolso −987 901, neto −99) se calcula pero la causa no se midió; el README lo dice bien ("no se explicó").
- **Propuesta.** Ninguna acción; queda anotado.

---

## Qué le pido al orquestador

1. **Una nota del orquestador** (después del reporte del DEV, como las de las partes 2 y 3) que declare P4-1 (C-3 con `sui --version`) y absorba P4-2 a P4-6 en una o dos frases. No hay que editar ni el README ni los anexos ni el reporte del DEV.
2. Opcional (🔵 P4-2, P4-5, P4-7): tres retoques de redacción en `agents.md:232`, `STATUS.md:173`, `contracts/README.md:1526-1529` y `SMOKE_MULTIGAME.md:114`. Pueden esperar al housekeeping de después del merge si el orquestador prefiere no abrir otro commit antes de la compuerta.
3. **Regenerar `COMPUERTA_PREUPGRADE_MULTIGAME.md` para C″** (`ebeefc1`) es posible con la parte 4 y las partes 1 a 3; ver (G) para lo que la compuerta tiene que rotular distinto (fila 15 por identidad, fila 13, el cuadro de "no medido").
4. La lista de borrados del scratchpad que el orquestador reserva para el dueño (decisión (f)) **no tiene que esperar por mí**: ya no necesito los conjuntos de direcciones ni los crudos de la parte 4.

Propuesta de mensaje de commit para la nota (en inglés, sin palabras de cierre seguidas de un número de issue):

```
docs: add the MID review of part 4 and declare the C-3 slip in the multigame 147 report

The review passes with changes: one MINOR (a bare `sui --version` without the
hash guard in the part-4 startup script) and seven suggestions. No contract,
fixture, script or test file is touched.

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
```

## Lo que no verifiqué

- **No corrí ningún gate ni ningún `sui`**: recontamos los 309 PASS, los 173 `✔`, el 2138 de vitest y los hashes **desde los anexos** (mis conteos son de líneas pegadas, no de una corrida mía).
- **No releí `lib.rs` ni el manifest del tag** ni la función `select_gas_with_fullnode`: el cargo previo a un error temprano y la precedencia se aceptan como "según el fuente del tag, no medido", tal como rotula el README.
- **No leí línea por línea las 1456 líneas del tramo de la parte 4**: conté y busqué por patrones (direcciones, claves, rutas, palabras de cierre), leí completos el reporte del DEV (`:6124-6335`), la nota del orquestador (`:6097-6121`) y los anexos 4.0, 4.4, 4.8b y 4.9; revisé por muestreo y por conteo los de gates (4.5a-4.5o).
- **De los diez `*-147-4.sh`** leí completos dos (`c2-147-4.sh`, `gates-contracts-147-4.sh`); los demás por patrones de comandos prohibidos.
- **No verifiqué** que el render de GitHub de las tablas y listas del README sea el esperado (solo la estructura: 52 vallas, mismas columnas por fila).
- **No verifiqué la CI del PR** sobre el head final (todavía no hay PR actualizado).
- **No revisé** la clasificación completa del anexo 4.7a del DEV más allá de los restos que busqué yo mismo (README, `agents.md`, `ESTANDARES.md`, `SMOKE_MULTIGAME.md`, `STATUS.md`).
- **No verifiqué** la afirmación del orquestador de que las líneas `+` del diff "no traen" valores de 40 a 64 hex (solo conté direcciones y patrones sensibles).

## Controles (solo conteos)

| Control | Resultado |
|---|---|
| Conjunto de 20 direcciones sobre el tramo de la parte 4 (1456 líneas) / conjunto de 5 | 0 / 0 |
| Ídem sobre la suma de los 32 `anexo-147-4.*.txt` | 0 / 0 |
| Ídem sobre `git show 5b5cdc7` y sobre `git show c3f2e5b` | 0 / 0 y 0 / 0 |
| Ídem sobre `contracts/README.md`, `documents/STATUS.md`, `agents.md` (conjunto de 20) | 0, 0, 0 |
| Controles con dientes (`duel-tx.localnet.json` contra el conjunto de fixtures; `localnet-upgrade-duel-coinflip.json` contra el de 20) | 86 y 10 |
| `raw-147-4.*.txt` con el conjunto de 5 | 0 de 33 |
| Nombre de usuario del sistema o del repositorio en diff y tramo | 0 / 0 |
| `/home/` o `/Users/` en diff y tramo | 1 / 1 (la misma línea, el patrón de §R-6) |
| Carpetas de sesión del arnés en diff y tramo | 1 / 1 (la misma línea) |
| `suiprivkey`, `mnemonic`, `seed phrase` en diff y tramo | 2 / 1 (benignas) |
| Direcciones abreviadas `xxxx…xxxx` | 0 |
| Palabras de cierre en los dos commits | 0 |
| `git diff --check` en `5b5cdc7` / `c3f2e5b` | 0 / 12 (salidas pegadas) |
| `[ PASS` / `FAIL` / avisos / lints | 309 / 0 / 0 / 0 |
| `node --test` `✔` / `✖` | 173 / 0 |
| vitest (archivos / tests) | 97 / 2138 |
| `npm audit --omit=dev --audit-level=high` | 0 vulnerabilidades |
| `npm audit` completo (moderate / high / critical / total) | 10 / 1 / 2 / 13 |
| Vallas de código del README antes / después | 52 / 52 |
| Hunks del README | 16 |
| Archivos cambiados fuera de `documents/**/*.md` más `agents.md` y `contracts/README.md` desde `ebeefc1` | 0 |
| Comandos de 4.6 | 0 y 0 |
| `ci.yml` contra `origin/master` | 3 inserciones, 3 borrados, 1 hunk |
| Transcripción del DEV, TASK-4: `rm`/`rmdir`/`shred`; escrituras de git; `sui client` directo; heredoc; `sed -i`/`tee`/`node -e`/`python -c`; segundo plano; `sudo`/Railway/Chrome | 0 en cada uno |
| `echo` a pantalla / símbolos `echo_=` | 1 / 2 (declarados) |
| `sui` por nombre sin guarda de hash | 1 (P4-1, no declarado) |
| Hallazgos | 0 🔴, 0 🟠, 1 🟡, 7 🔵 |

---

## Parte 4 — notas del orquestador tras la revisión del MAYOR de la compuerta

El MAYOR revisó la compuerta regenerada y la evidencia de seguridad de las partes 3 y 4 (texto completo más abajo, "Parte 4 — revisión del MAYOR"): **APPROVE CON CAMBIOS, sin 🔴/🟠 abiertos** (0 🔴, 0 🟠, 3 🟡, 5 🔵), sobre el HEAD `cd86bac59e3b943641356c8a9b2b82973aaa3ce7`. Respondió las seis preguntas: Q-1 mantiene su respuesta (no se repiten las sondas de V-14); Q-2 acepta la fila 15 por identidad de bytecode; Q-3 acepta 3b-min; Q-4 acepta lo no medido del saldo de dirección **con M-1 aplicado**; Q-5 confirma `S1` = 1,40 SUI y `S2` = 2,55 SUI en una sola fuente, los tres tramos y que no se pase `--gas-budget`; Q-6 acepta los deslices de proceso. No pide mediciones nuevas. **Esta revisión no autoriza nada**: la autorización es una entrada nueva de `DECISIONES.md`, del owner, y todavía no existe.

**Lo que el orquestador comprobó por su cuenta antes de aplicar nada** (solo lectura):

- **M-8 (cota de U3).** `E` del sandbox (5 módulos) = 1 163 355 363 contra `E` del upgrade real = 1 146 667 363: diferencia **16 688 000 MIST**, menor que los 20 000 000 de la cota vigente. Cierto: el margen de ±0,02 SUI dejaba pasar un módulo de más.
- **M-1 (U4).** `publish.mjs` imprime `Dry run ok. Gas estimado: … MIST.` (`contracts/scripts/publish.mjs:1188`) y **después** pide la confirmación (`:1199`), sin comparar el número con nada; tampoco lee la PV. El mensaje de fallo trae el digest si la CLI lo imprimió, sin la cifra del cobro (`:512-535`). **La consulta del `UpgradeCap` que propone el MAYOR la corrió también el orquestador** (lectura pública, sin claves, antes de escribir el texto): responde con `version` `"1"`, `policy` 0 y un `previousTransaction` **igual** al `publishTxDigest` de `deployments/testnet.json`.
- **M-3 (los 99 MIST).** En los crudos de este mismo reporte, `nonRefundableStorageFee` es **262** en el upgrade pagado con moneda (`R147:2517`) y **163** en el pagado desde el saldo de dirección (`R147:3004`); en las transacciones que solo reescriben la moneda de gas (`send-funds`) es 99 y su reembolso 987 901 (`R147:2971`), que suman los 988 000 de storage de la moneda. La explicación del MAYOR cuadra con los números. Es una **explicación derivada de los crudos**, no una medición dedicada: el README la rotula así.
- **Sin cambios de código.** `git diff --stat` de lo que se tocó = solo `.md`; la fórmula de `C″` sigue dando `ebeefc126abc1ca4c82e01c2c459e79e92cf904e`.

**Lo que se aplicó (solo documentación):**

- **M-1** → `contracts/README.md`, U4 (`:1602-1627`): qué comparar **antes de escribir `testnet`** (el `Gas estimado` de esa corrida contra la cota de U3 y la PV = 147 releída en otra terminal; nada de mover SUI ni usar el `UpgradeCap` entre U3 y U4), un **STOP si el upgrade falla después de confirmar** (con digest: se envió y cobró ≈ 1,06 SUI, 1 061 000 262 MIST medidos en dos fallos; sin digest: no prueba que no se envió; se lee el `UpgradeCap` por lectura pública), la consulta, y la aclaración de que "un upgrade fallido también actualiza el cap" es **una inferencia** de los crudos (storage 2 622 000 = moneda de gas 988 000 + cap 1 634 000), no una medición. El script **no se tocó**.
- **M-2** → `contracts/README.md`, U1 (`:1462-1463`) y la compuerta (§8, "Qué es el head autorizado"): "fuera de la documentación (`documents/` y archivos `.md`)"; en U1 se dice que el comando ya excluye ambos.
- **M-8** → `contracts/README.md`, cota de U3 (`:1569-1578`): **±0,005 SUI (5 000 000 MIST)**, con el dato del sandbox y la aclaración de que **no es una prueba de identidad** (la barrera de fondo es el `git diff` vacío de U1). La compuerta (§1, fila 7 y §8) cita la cifra nueva. **La entrada de autorización la llevará.** Los textos de `DECISIONES.md` de entradas anteriores (`D-20261215-01`, caduca) y los handoffs y revisiones ya cerrados **no se tocan**: son registro de lo que decían.
- **M-3** → `contracts/README.md` (`:1516-1517`) y la compuerta (§4.3 y limitación 8): la diferencia de 99 MIST es el cargo no reembolsable de la moneda de gas, derivada de los crudos. Ya no dice "no se explicó".
- **M-4, M-5, M-6** → la compuerta: "Ninguno de esos 8 toca…", "el head de la primera compuerta, `3b109f3`" donde decía "el v1 `3b109f3`", y el resultado de la CI (el orquestador lo leyó: sobre `32e366b` y sobre `cd86bac`, los cuatro jobs en `success`; `framework-drift` con 0 anotaciones en los dos; sobre `32e366b` la única anotación del run fue el aviso `OK (positivo)` de `deploy-image`).
- **M-7** (comparar por lectura pública los bytes de los 4 módulos en cadena con los sha256 del punto 4, después de U8) **no se agregó al runbook**: es un dato, no un STOP, y no hay un procedimiento probado; sigue en la compuerta (§6, MAYOR) como opcional.
- Como el README ganó 33 líneas netas (37 agregadas, 4 quitadas), **se corrigieron los punteros de línea del README en la compuerta** (U0-U8 `:1402-1684`, Recuperación `:1686-1713`, U2.1 `:1476-1477`, U2.5 `:1495-1556`, cota de U3 `:1569-1578`, U4 `:1602-1627`, U5 `:1641`, Recuperación `:1693-1695`); los de `R147` no cambian (esta parte se agrega al final). La compuerta lleva una sección nueva (§9) con la lista de lo que cambió después de la revisión del MAYOR, para que quede claro qué texto revisó él y qué texto hay hoy.

**Notas.**

- **El encargo del orquestador al MAYOR decía** que `git diff 3b109f3..C″` estaba vacío en `contracts/sources` **y** `contracts/tests`; para `contracts/tests` no es cierto (`house_tests.move`, 19+/19−, de #85). **La compuerta lo dice bien** (fila 2) y el MAYOR lo detectó; el error fue de la redacción del encargo, no de la compuerta.
- **Higiene del MAYOR** (declarada en su §6): creó su archivo con `Write` y lo corrigió con `Edit` (su archivo, en el scratchpad); no tocó el repo; solo lecturas públicas (`gh api` GET y dos GraphQL de solo lectura). No ejecutó `sui`, `node`, `npm` ni `docker`.
- **Límite que el MAYOR declaró:** no pudo recalcular los sha256 de los `.mv` (las copias `bc147-*` ya no están en el scratchpad); acepta la fila 15 apoyado en el anexo pegado y en que los cuatro valores coinciden con `R146:1465-1468`. No leyó enteros los anexos que no son de seguridad ni de costo.
- **§R-6 sobre su revisión (orquestador):** 40 a 64 hex = 3 valores, los tres SHAs de commit del repo (`32e366b…`, `cd86bac…`, `ebeefc1…`); `0x` de 8 o más = 0; el patrón 3 = 0; el patrón 4 = 0; los siete conjuntos de direcciones (C-7) = 0; usuario, login y nombre de sesión = 0; palabras de cierre con número = 0 en las dos pasadas.
- **Lo que sigue** (el orden del MAYOR, condición 1 a 9): esta nota y los cambios van en un commit solo de documentación; después la PV de testnet medida justo antes, la entrada nueva de `DECISIONES.md` con `C″` completo y **±0,005 SUI**, la CI en verde sobre el `H` que la contenga, y la autorización explícita del owner. **Ningún agente corre nada contra testnet.**

---

## Parte 4 — revisión del MAYOR de la compuerta y de la evidencia de las partes 3 y 4 (transcrita sin editar)

# Revisión del MAYOR: compuerta de pre-upgrade sobre `C″` (CLI 1.86.1 / PV 147) y evidencia de seguridad de las partes 3 y 4

**Refs #73** · PR #83 · Fecha: 2026-12-28 · Revisor: AGENTE MAYOR

- Head de contrato `C″` = `ebeefc126abc1ca4c82e01c2c459e79e92cf904e`
- HEAD revisado = `cd86bac59e3b943641356c8a9b2b82973aaa3ce7` (`H₀` `32e366b276083632e3f8d557a4e0108b28a9a17a` + el commit de la compuerta)
- Abreviaturas: `COMPUERTA` = `documents/COMPUERTA_PREUPGRADE_MULTIGAME.md`; `R147` y `R146` = `documents/REPORTES_MULTIGAME_147.md` y `_146.md`; `README` = `contracts/README.md`.

## Veredicto: APPROVE CON CAMBIOS, sin 🔴/🟠 abiertos

**La compuerta se puede presentar al owner.** El contrato que se congela es el ya revisado, y la evidencia de seguridad de la PV 147 se sostiene en los crudos anexados, no solo en la prosa.

Pido 3 cambios 🟡 (M-1, M-2 y M-8), todos solo de documentación (no mueven `C″`). Tienen que estar en el commit de la entrada de autorización o antes, porque el owner va a ejecutar ese runbook y esa entrada.

**Conteo: 🔴 0 · 🟠 0 · 🟡 3 · 🔵 5.**

---

## 1. Hallazgos

### M-1 🟡 U4 no dice qué mirar antes de escribir `testnet`, ni qué hacer y cuánto se pagó si el envío falla

**Dónde:** `README:1590-1595` (U4), `README:1475` (U2.1), `README:1567` (cota de U3), `README:1660` (Recuperación).

**Problema.** Son tres huecos del mismo paso, el único irreversible:

1. **La cota solo está en U3.** El script no la aplica: imprime `Gas estimado` y sigue. U4 repite el dry run y vuelve a imprimir `N` justo antes de pedir la confirmación, pero el texto no manda compararlo otra vez. Ese segundo `N` es el que corresponde a lo que se va a enviar.
2. **La PV se lee en U2.1 y no se vuelve a mirar.** Si testnet cambia de época y sube a la PV 148 entre U2 y U4, el script no lo detecta (no lee la PV) y la CLI solo avisa con más de 2 versiones de diferencia. Se ejecutaría un upgrade irreversible sobre una PV sin medir.
3. **El cobro no se dice donde ocurre.** Si el upgrade se envía y falla, el mensaje del script trae el digest y "paga gas", sin la cifra (`contracts/scripts/publish.mjs:63-66` y `:512-535`), y U4 remite a Recuperación sin decirla. Si la CLI se corta sin imprimir el digest, el owner no tiene en el runbook una forma directa de saber si hubo envío. La cifra sí está en U2.5, U5 y Recuperación, por eso es 🟡 y no 🟠.

**Propuesta.** Agregar a U4, sin tocar el script:

> **Antes de escribir `testnet`** (el script ya imprimió su segundo dry run): (a) el `Gas estimado` de esta corrida cumple la misma cota de U3 (`E` ± 5 000 000 MIST, según M-8); (b) en otra terminal se repite la lectura de la PV de U2.1 y da **147**. Si algo no cumple, se responde cualquier otra cosa (el script aborta sin enviar) y se avisa al orquestador. Entre U3 y U4 no se mueve SUI de la cuenta ni se usa el `UpgradeCap`.
>
> **Si el upgrade falla después de confirmar: STOP.** Si el mensaje trae "Digest de la transacción", la transacción se envió y cobró ≈ 1,06 SUI (1 061 000 262 MIST en los dos fallos medidos en #73). Si no trae digest, eso **no prueba** que no se haya enviado: se lee el `UpgradeCap` por lectura pública (`version` `"2"` = el upgrade se hizo; `"1"` = no se hizo) y su `previousTransaction`, que da el digest de la última transacción que lo tocó. No se reintenta hasta que el orquestador identifique la causa.

La lectura pública es `{ object(address: "<UCAP>") { previousTransaction { digest effects { status } } asMoveObject { contents { json } } } }`. **La probé hoy en testnet:** responde, el cap está en `version` `"1"`, `policy` 0, y su `previousTransaction` es el `publishTxDigest` de `deployments/testnet.json` (nada lo tocó desde la publicación).

Que un upgrade **fallido** también actualice el cap es una inferencia, no una medición directa. La apoyan los crudos: el storage del fallo (2 622 000) es exactamente la moneda de gas (988 000) más el cap (1 634 000), es decir, los dos se reescribieron.

### M-2 🟡 La compuerta y U1 dicen "fuera de `documents/`" donde la condición real es "fuera de la documentación"

**Dónde:** `COMPUERTA:197` ("Cualquier cambio fuera de `documents/` después de `C″` **invalida la compuerta**"); `README:1462` (U1: "si el `git diff` muestra cualquier archivo fuera de `documents/`").

**Problema.** Leída a la letra, la frase de la compuerta **ya la invalida**: desde `C″` cambiaron `agents.md` y `contracts/README.md`. También impediría aplicar M-1. El comando que manda excluye además `**/*.md`, y la lista de la misma §8 lo dice bien ("fuera de la documentación"). Como la entrada de autorización se redacta a partir de este texto, la ambigüedad pasaría a la condición de validez.

**Propuesta.** En los dos lugares: "fuera de la documentación (`documents/` y archivos `.md`)", y en U1 "si el `git diff` de arriba muestra **cualquier** archivo".

### M-8 🟡 La cota de U3 (± 0,02 SUI) deja pasar un módulo de más

**Dónde:** `README:1567-1573`; `COMPUERTA:26` y `:194`.

**Problema.** La cota existe para detectar, antes de lo irreversible, que se va a subir otro paquete. Las medidas de este ciclo muestran que no lo logra: el paquete del **sandbox** (5 módulos, con `testgame` y las constantes de reloj recortadas) dio `E` = 1 163 355 363, solo **16 688 000 MIST** por encima del upgrade real. Está **dentro** del margen de 20 000 000. El margen lo propuse yo en el ciclo anterior (G-2) y era demasiado ancho.

Es 🟡 y no 🟠 porque la cota es la segunda barrera. La primera es el diff vacío contra `C″`, el árbol limpio que exige el script y la CLI verificada, y con ellas el sandbox no puede estar en `contracts/sources`.

**Propuesta.** Bajar el margen a **0,005 SUI (5 000 000 MIST)** en U3, en U4 (M-1) y en la entrada de autorización. Un módulo de más suma al menos 10 000 000 solo de cargo, así que siempre quedaría fuera. La variación legítima conocida es el reembolso de la moneda de gas, de ≈ 1 000 000, y queda dentro.

### M-3 🔵 Los 99 MIST sí tienen explicación

**Dónde:** `README:1515` ("la diferencia de 99 MIST no se explicó"); `COMPUERTA:95` y `:129`.

Es el cargo no reembolsable del storage de la moneda de gas: 988 000 de storage menos 987 901 de reembolso. Al pagar desde el saldo de dirección no hay moneda que reescribir. Los crudos lo muestran: `nonRefundableStorageFee` es 262 con moneda y 163 sin ella (diferencia 99), y vale 99 en cada `create`, donde el único reembolso es el de la moneda.

**Propuesta:** "corresponde al cargo no reembolsable de la moneda de gas, que no existe en este pago". No cambia ninguna cifra.

### M-4 🔵 Ambigüedad al final de la §3

**Dónde:** `COMPUERTA:50`. "Ninguno toca `contracts/sources`, `contracts/tests`, … `Move.lock`" es verdad para los **8** archivos contra `C′`. Es falso para los **27** contra `3b109f3`, que incluyen `Move.lock` y `contracts/tests/house_tests.move`. **Propuesta:** "Ninguno de esos 8 toca…".

### M-5 🔵 Rótulo "v1" aplicado a dos commits

**Dónde:** `COMPUERTA:20` dice "Contra el v1 `3b109f3`"; la fila 2 llama v1 a `26f2676`. El v1 publicado es `26f2676`; `3b109f3` es el head de la primera compuerta. **Propuesta:** "Contra el head de la primera compuerta, `3b109f3`".

### M-6 🔵 La fila 1 ya se puede cerrar para el HEAD actual

**Dónde:** `COMPUERTA:20`, `:180`. Leí la CI de `cd86bac` (detalle en la §3): verde en los 4 jobs. La condición sigue vigente para el `H` que contenga la entrada.

### M-7 🔵 Dato posterior al upgrade (sigue de mi G-4 anterior)

Después de U8, comparar por lectura pública los bytes de los 4 módulos en cadena con los sha256 de `COMPUERTA:23`. Es un dato, no un STOP.

---

## 2. Respuestas a Q-1…Q-6

**Q-1 (sondas V-14): mantengo mi respuesta, no pido repetirlas.** `Collected` sigue declarado sin abilities (`contracts/sources/duel.move:116`, leído por mí) y el bytecode de `duel` es el mismo. Además, la barrera contra un paquete hostil es el verificador del nodo y no nuestro compilador, y el clique caliente se midió en la PV 147.

**Q-2 (fila 15 por identidad): acepto.** `_for_testing` y las visibilidades son función de los bytes, y los bytes son los mismos. Comprobé que los cuatro sha256 de `R147:1279-1293` son los de `R146:1465-1468`. Sobre aquellos bytes yo mismo corrí `strings` y leí el desensamblado en el ciclo anterior. El rótulo `[ID]` es el correcto. **Límite:** esta vez no pude recalcular los hashes desde los `.mv`, porque las copias ya no están en el scratchpad; me apoyo en el anexo pegado.

**Q-3 (3b-min): acepto.** El fuente y el bytecode no cambiaron. C2 y C4 cubren las dos salidas con reloj que mueven fondos sin la cooperación del rival, y coinciden en gas con `duel-clock`. El dry run prematuro de C4 abortó con el código 23, así que la frontera de tiempo también se ejerció. La parte (iii) es lectura de fuentes y está rotulada así. Si una PV futura toca `Clock` o los objetos compartidos, esta justificación no se hereda.

**Q-4 (saldo de dirección no medido en testnet): acepto, con M-1 aplicado.** `upgrade` y `test-upgrade` comparten en la CLI el mismo comando y la misma selección de gas (lo leí en el fuente del tag en mi revisión v1.1). Los modos de fallo quedan acotados:

| Caso | Qué pasaría | Guarda |
|---|---|---|
| Ninguna fuente alcanza | la CLI falla sin enviar (según el fuente) | verificación de saldo en U2.5 |
| Caso mixto | paga una sola fuente; no hay cobro doble (según el fuente) | `S1`/`S2` "en una sola fuente" |
| La salida tiene una forma no prevista | el upgrade ya se hizo; falla solo el registro | `record --upgrade`, sin repetir el upgrade |

Un matiz que el owner debe conocer: **que U3 pase no prueba que haya saldo**, porque el dry run se simula sin exigirlo. Por eso el saldo se verifica aparte, como ya dice U2.5. A-7 queda como nota de smoke: afecta a la app, no al contrato.

**Q-5 (costo y saldo): confirmo `S1` = 1,40 SUI y `S2` = 2,55 SUI en una sola fuente**, los tres tramos con sus rótulos y que no se pase `--gas-budget`. Recalculé las dos cifras. Además, tras un fallo de 1 061 000 262 MIST, a `S2` le quedan ≈ 1,489 SUI, por encima de `S1`: el reintento está cubierto de verdad.

**Q-6 (proceso): acepto, sin efecto sobre la evidencia.** El `sui --version` sin guarda no produjo ninguna medición. La lectura de la transcripción propia solo recuperó comandos. Los anexos tocados a mano cambiaron rutas y un comentario, no cifras (en esto me apoyo en el MID, que regeneró los 14 de la parte 3).

---

## 3. Qué verifiqué yo y en qué me apoyo

### Verificado por mí (solo lectura)

| Punto | Resultado |
|---|---|
| `git diff C′..C″ -- contracts/sources contracts/tests` | vacío |
| `git diff 3b109f3..C″ -- contracts/sources` | vacío |
| `git diff 3b109f3..C″ -- contracts/tests` | **no** vacío: `house_tests.move`, 19+/19− (de #85). La compuerta lo dice bien (`COMPUERTA:21`); el encargo que recibí lo daba por vacío |
| Huella `C′..C″` no `.md` | 8 archivos, 156+/156−, `697603b0a565f0f8` |
| `C″..HEAD` fuera de documentación | vacío; árbol limpio |
| `26f2676..C″` en `sources` y `tests` | 5 archivos, 5408+/19− |
| Artefactos congelados, contra el fuente | `Duel` con 10 campos; `DuelState` con 6 variantes en el orden declarado; 7 eventos; abort codes 0-25; 4 `entry` y 6 `public(package)` en `duel`; 2 `entry` en `coinflip` |
| P-1 | verbatim: la línea 682 de `ef0e8c3:documents/HANDOFF_TOOLCHAIN_147.md` aparece una vez, idéntica, en `README:1247` |
| Sandbox del README | recalculé el sha256 del bloque: empieza con `38fa6bfea70adf27` |
| CI de `cd86bac` | 4 jobs en `success`; `contracts`: hash de la CLI OK, `sui 1.86.1-a303423c9359`, 309/309 y 173/173; `framework-drift` con 0 anotaciones; la única anotación es el `OK (positivo)` de `deploy-image` |
| Testnet hoy | PV **147**, época 1328, `referenceGasPrice` 1000 |

### Evidencia de seguridad leída por mí en los anexos

No la re-ejecuté: es lectura de las salidas pegadas.

- **SEG-5, bolsa A:** 4 `accept`, 2 y 2, con `gasUsed` idéntico (1 000 000 / 6 399 200 / 4 924 308).
- **SEG-5, bolsa B:** revisé las 16 partidas en los dos anexos. Todas fallan con 2 474 891 y todas pasan con 2 474 892; ganadores 7 y 9. El gasto no revela el resultado.
- **Restricción posterior a `Random`:** el atacante se rechaza en el dry run y enviado, sin digest y con el saldo de la moneda igual; el control se acepta. Los PTB están pegados (`R147:7405-7409`) y son los correctos.
- **`ListEvents`:** 10 literales responden, 11 dan `INVALID_ARGUMENT`, el prefijo responde.
- **Clique caliente:** AT-1, AT-2 y AT-3 fallan en el comando 1 con `InvalidArgumentToPrivateEntryFunction`, 0 eventos, `D1` sigue `Active` con 20 000 000 y `fees_collected` no cambia. CT-1 usa el mismo PTB sobre otro duelo y tiene éxito, así que lo que se rechaza es el clique y no la forma del PTB.
- **C2 y C4:** estados, pagos y gas como dice `COMPUERTA:113`.
- **Costo:** los dos fallos cobraron 1 061 000 262 y la baja de saldo coincide en ambos. En el pago desde el saldo de dirección, `payment` es `[]` y la baja es exactamente `R`.

### Me apoyo en el MID, el DEV o el orquestador

- Los gates locales de la parte 4 (la CI los repite en otra máquina).
- `cmp` de los `.mv` entre CLI.
- La comparación M-9 de las fixtures (437 y 1 254 caminos).
- La regeneración de anexos y los controles de direcciones con sus conjuntos.

### Rótulos de U2.5 (`README:1494-1553`)

Los leí frase por frase: **ninguno presenta como medido lo inferido o lo no medido.** El tramo (i) y el (ii) están como medidos, el (ii) limitado a un punto; el (iii) como inferido; la precedencia y el error temprano, según el fuente; el caso mixto, testnet y el saldo insuficiente, como no medidos. El único ajuste es M-3.

### Limitaciones de la §5

**Acepto las 15.** Las 7 a 11 y la 14 están bien dichas, con el ajuste de M-3 en la 8.

---

## 4. Riesgos que busqué aparte

- **Upgrade irreversible.** Lo que se congela no cambió desde la primera compuerta y no encontré motivo nuevo para reabrirlo. El PTB es atómico: un fallo cuesta gas, pero no deja un estado a medias.
- **Sube la PV antes del upgrade.** Como ya está en 147, "≤ máxima de la CLI" equivale a "= 147". El hueco es la ventana entre U2 y U4: M-1.
- **Error temprano de la PV 147.** Puede cobrar el cargo previo a un upgrade que falle antes de ejecutar (según el fuente). El efecto para el owner es el de un intento fallido y `S2` lo cubre si el monto es similar; el monto no está medido.
- **Cota de U3.** Sirve para las dos fuentes de pago, porque `E` fue igual en ambas, pero el margen actual es demasiado ancho: M-8. Aun con el margen nuevo no es una prueba de identidad: un cambio pequeño de bytecode puede quedar dentro.
- **Cobro sin que el owner lo sepa.** Es el tercer hueco de M-1. No encontré otro camino.

---

## 5. Condiciones vigentes hasta la autorización y el upgrade

1. M-1, M-2 y M-8 aplicados en commits **solo de documentación**; la fórmula de `C″` sigue dando `ebeefc126abc1ca4c82e01c2c459e79e92cf904e`.
2. Entrada **nueva** en `documents/DECISIONES.md` con `C″` completo y el contenido de `COMPUERTA:189-196`, con el margen de U3 de M-8 en lugar de 0,02 SUI. `D-20261215-01` queda anotada como caducada. El veredicto que cita es "APPROVE CON CAMBIOS, sin 🔴/🟠, 2026-12-28".
3. PV de testnet = **147** medida justo antes de pedir la autorización, y otra vez por el owner en U2 y antes de confirmar en U4. Si es mayor: STOP.
4. CI en verde sobre el `H` que contenga la entrada, con `framework-drift` sin anotaciones y la CLI 1.86.1 verificada.
5. `git diff C″..H -- . ':(exclude)documents' ':(exclude,glob)**/*.md'` vacío, y `origin/master` integrado. Si `master` avanza con algo que no sea documentación, se revisa de nuevo.
6. PR #98 sin integrar hasta después del upgrade y del recorrido de UX (`D-20261228-02`).
7. Saldo verificado en una sola fuente: `S1` 1,40 SUI como mínimo, `S2` 2,55 SUI recomendado.
8. Solo el owner ejecuta U0-U8. Ningún agente corre `sui` contra testnet, tampoco con `--dry-run`.
9. Control de cuentas, usuario y login repetido sobre los archivos ya commiteados, incluida esta revisión.

No pido ninguna medición nueva.

---

## 6. Declaraciones

- **Acceso a red:** solo `gh api` GET (check-runs, anotaciones y logs de la CI) y dos lecturas GraphQL públicas de testnet (época y PV; `UpgradeCap`). No ejecuté `sui`, `node`, `npm` ni `docker`.
- **Repo:** no edité, commiteé ni borré nada. El único archivo de esta tarea es este.
- **Herramienta:** el archivo se creó con `Write`; las correcciones posteriores (M-8 y ajustes) se hicieron con `Edit`, no con un segundo `Write`.
- **§R-6 sobre este archivo:** el patrón 1 (40 a 64 hex) acierta en 3 líneas (4 valores), todos SHAs de commit públicos; los patrones 2, 3 y 4 dan 0. Usuario, login y palabras de cierre con número: 0.
- **Alcance de la lectura:** la compuerta, el runbook U0-U8, los reportes del DEV, las notas y las revisiones del MID de las partes 3 y 4 los leí por tramos. De los anexos leí los de seguridad y costo. No leí enteros los demás anexos de las partes 3 y 4 (listados de tests y de `npm`, ayuda de la CLI, capturas de fixtures, diffs de documentos).
- **Fallo en la búsqueda de las copias de bytecode:** intenté leer `bc147-1861` y `bc147-1860` para recalcular los hashes; ya no existen y no se escribió nada.
