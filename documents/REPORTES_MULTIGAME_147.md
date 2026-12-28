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
