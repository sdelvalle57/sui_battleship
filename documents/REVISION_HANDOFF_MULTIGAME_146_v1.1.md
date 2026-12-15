## Veredicto: APPROVE CON CAMBIOS (2026-12-14). Revisión del MAYOR de `documents/HANDOFF_MULTIGAME_146.md` v1.1. Leí entero el handoff v1.1 (611 líneas, sin commitear, sha256 `8d023d4a968f…`, HEAD `4e14f1e`, en páginas de 30 a 110 líneas: 1-60, 61-110, 111-160, 161-205, 205-244, 245-274, 275-364, 365-404, 404-443, 443-502 y 502-611) y el resumen del MID. Verifiqué por mi cuenta, en el repo: `contracts/sources/duel.move` (constantes, `create`, `activate`, `activate_atomic`, `collect`, `pay`, `record_move`, `claim_timeout`, `refund_stalled`, `turn_ms_of`, `now_ms`), `coinflip.move` (el molde), `app/scripts/capture-duel-clock.mjs:80-369` (selección, simulaciones y `executed`), los 8 tests de `app` que leen `duel-clock`, `documents/HANDOFF_MULTIGAME.md:708-735`, `contracts/README.md:592-645`, `:858-872`, `:1338-1339` y `:1357-1360`, `documents/REPORTES_MULTIGAME.md` (V-15 de TASK-1b `:587-616`, TASK-5 §17 `:4924-4975`, `:226`, `:7901`, `:10673`), `documents/ESTANDARES.md:32`, `documents/PLAN_MULTIGAME.md:111` y `:348-350` (política `additive`), `publish.mjs:805-834`, `:1250-1270` y `:1320-1345`, y las líneas del mapa de los dos `.test.mjs`. Además: `git diff --stat 3b109f3 HEAD` sin docs (17 archivos), la búsqueda de literales viejos (115 líneas) y §R-6 con logins, direcciones y nombres ajenos sobre la v1.1.

### Resumen
- Los 17 hallazgos de la v1 (H-1..H-17) y las sugerencias Sug-1..Sug-6 están **bien aplicados**. Sug-7 quedó sin mover por decisión del orquestador, lo cual es aceptable. No encontré contradicciones nuevas de numeración, plantilla, tabla de commits, DoD ni tabla de smoke; solo hay erratas de referencias (Sug-9, Sug-10).
- **TASK-3b mide lo mismo que TASK-5.** El PTB `[collect_part(D1, House), <entry privada de duel con D1>, pay_part(D1, c, 0)]` con `claim_timeout`, `refund_stalled` y `cancel`, más el control `cancel(D2)`, calca V-15 (`REPORTES_MULTIGAME.md:4961`). El `testgame.move` propuesto **compila con toda probabilidad**: mismo paquete, firmas iguales a las de `duel`, mismo molde que `coinflip`. La v3 por la Receta U es compatible con la política `compatible` (0) del ensayo.
- **Un 🟠:** la rama "Q-6 = no" **no es viable**. `gameRegistry.listings.test.ts:104-114` cruza `duel-reads` con la página cruda de `duel-clock`, igual que `multiSource.test.ts:128-145`, y exige que las dos salgan de la **misma génesis**. Recapturar `duel-reads` y dejar `duel-clock` vieja rompe `app` con un rojo que no es un literal (S-9).
- **Seis 🟡 de TASK-3b:**
  - la espera por reloj de cadena lee un timestamp que no avanza;
  - los reintentos chocan con "S-13(b): no se repite";
  - la ventana de 15 s de C4 es frágil;
  - la regla de ajustes mecánicos se contradice ("`&`/`&mut`" contra "sin cambiar parámetros");
  - S-6(e) mezcla un hallazgo de seguridad con un cambio de redacción;
  - falta fijar el `bet` y el `fee_rate`; además, el reporte parcial de 3b.8 choca con C-14 y falta el camino de recuperación de la sesión.
- Ninguno es 🔴. Bloquean el arranque H-18, H-19/H-20 y H-21. Se pueden resolver en una v1.1.1 corta o en el mensaje de arranque del orquestador, como texto que manda sobre el handoff. El resto puede esperar a la v1.1.1 o al reporte del DEV.

### Hallazgos

| n.º | Sev. | `archivo:línea` (handoff v1.1) | Problema (con escenario concreto) | Cambio exacto que pido |
|---|---|---|---|---|
| H-18 | 🟠 | `:111` (Q-6, columna "Qué cambia"), `:139` (fila de `duel-clock`), `:375` regla (e), `:434`, `:441`, `:484`, `:97` (M-9) | **Q-6 = no deja `app` en rojo por una causa que no es un literal.** `app/src/sui/gameRegistry.listings.test.ts:19-21` arma el registro con `duel-reads` (`reads.ids`, `reads.typeOrigins`). En `:105-110` toma la página cruda de `duel-clock` y exige `matches` = `['source', 'foreign', 'foreign', 'foreign']`: el primer frame (el `DuelCreated<Coinflip>`) tiene que ser `source` **para el registro de `duel-reads`**. Hoy lo es porque las dos fixtures comparten el paquete de la génesis de TASK-5 (lo verifiqué: el prefijo del tag de la página cruda de `duel-clock` es el `ids.packageId`/`coinflipTag` de `duel-reads`). `multiSource.test.ts:128-145` (`foreignEvents`, `:133` `eventType.includes(known)`) depende de lo mismo. **Escenario:** el orquestador elige Q-6 = no y 3.5 recaptura `duel-reads` en G-2. El frame coinflip de la `duel-clock` vieja ya no coincide con el registro nuevo, `:110` falla y 3.7 da un S-9 que el handoff había presentado como una opción válida ("la fixture queda como captura histórica"). Lo mismo pasaría si 3b se rehiciera en otra génesis que no sea la de 3.5. | (1) Q-6 deja de ser una pregunta: **"Recapturar `duel-clock` en 3b.5 (obligatorio: `gameRegistry.listings.test.ts:104-114` y `multiSource.test.ts:128-145` cruzan `duel-reads` con la página cruda de `duel-clock` y exigen la misma génesis)"**. Borrar las ramas "con Q-6 = no" de `:111`, `:139`, `:186`, `:375` (e), `:393`, `:411` (d), `:434`, `:441`, `:484`, `:522`, `:565`, `:611` y de §10. (2) En M-2/M-9: "`duel-reads`, `duel-tx` y `duel-clock` salen **de la misma génesis** (G-2). Si 3b no puede completarse en G-2, la reanudación rehace 3.1-3.5 **y** 3b en una génesis nueva (decide el orquestador); nunca 3b sola". (3) En 3b.3: "entre 3.5 y la creación de C1 no se crea ningún coinflip". En 3b.6, un control nuevo: `jq -r '.rawListEventsPage.frames[] \| select(.event) \| .event.eventType' <nueva>` da 4 tipos; el `G` del primero = `ids.coinflipTag` de la `duel-reads` nueva y los tres siguientes terminan en `::testgame::Testgame`. Si no: S-13 (b) antes de llegar a 3.7. |
| H-19 | 🟡 | `:362` (introducción de 3b.3) | **La espera "contra el reloj de la cadena" lee un valor que no avanza.** "repetir … hasta que el `timestampMs` del último checkpoint (`suic --json tx-block <último digest>`) lo supere": el `tx-block` de un digest fijo devuelve siempre el timestamp de **esa** transacción. **Escenario:** el DEV espera el plazo de C2 (15 s) consultando el `tx-block` del `accept`; el valor no cambia y el bucle no termina, o el DEV abandona el criterio y manda el reclamo por reloj de pared sin evidencia. | Reemplazar por: "para esperar, la sonda de `<SMOKE_DIR>/probe` lee el timestamp del **último checkpoint** por gRPC (los nombres exactos, de los tipos de `@mysten/sui` del repo, p. ej. la consulta del checkpoint más reciente o la información del servicio), o se espera por reloj de pared el plazo + 5 s de margen; **después** de ejecutar, el timestamp del checkpoint de esa transacción (`tx-block <su digest>`) se compara con `deadline_ms` y se pega". |
| H-20 | 🟡 | `:362` ("se espera y se repite"), `:369` (C4), `:170` (S-13 (b)), `:393` | **Reintentos contra STOP y una ventana frágil.** 3b.3 permite repetir un reclamo prematuro, pero S-13 (b) dice "no se repite ni se ajusta". Además, el `refund_stalled` "antes de la gracia" de C4 tiene que caer entre el plazo y el plazo + 15 s. **Escenario:** el `refund_stalled` de C4 se ejecuta a los 31 s (latencia de `capture.sh` y del CLI) y **tiene éxito**. La tabla esperaba `duel`/23, así que el DEV levanta un S-13 (b) falso, aunque el 23 ya está cubierto por la simulación `refundNotStalled` sobre C6 (`capture-duel-clock.mjs:342`) y ningún `executed` lo usa (`:358-368`). | (1) En S-13 (b): "un resultado de la tabla cuenta solo si el timestamp del checkpoint de la transacción es ≥ el plazo (o ≥ plazo + gracia) del caso; un intento prematuro, probado por ese timestamp, se declara y se repite, y no es S-13". (2) C4: el `refund_stalled` antes de la gracia va con **`--dry-run`** (simulación, esperado `duel`/23). Si el DEV lo ejecuta y cae después de la gracia, se declara y no es S-13. |
| H-21 | 🟡 | `:345` (3b.1 (5), regla de ajustes mecánicos); `:576` (4b) | **La regla se contradice y deja abierta una decisión de diseño (C-9).** Permite corregir "un `&`/`&mut`" y a la vez prohíbe cambiar "parámetros". **Escenario:** el compilador se queja de un préstamo y el DEV cambia `house: &House` por `&mut House` en `accept`, o al revés en `collect_part`. Cambió la firma de una función que firma un PTB, y la mutabilidad de la `House` es justamente lo que entra en el clique de 3b.4. Además la regla no dice si alcanza también a las tres ediciones de la copia de `duel.move`. | Reemplazar la frase por esta lista cerrada. **Ajustes mecánicos permitidos** (sin STOP, cada uno declarado en Desviaciones con el mensaje del compilador y el diff): agregar o quitar una línea `use`; `mut` en un `let` local; sintaxis o formato de `if/else`, `;`, llaves y comas; anotaciones de tipo locales; formas de préstamo **en el sitio de la llamada** (`&mut *x`, `freeze`). **Todo lo demás es S-13 (a):** cualquier cambio de firma (nombre, `entry`/`public`, lista, orden o tipo de parámetros, **incluido `&` contra `&mut`**, tipo de retorno), habilidades de `Testgame`, el orden o la elección de las llamadas a `duel::*`, o el valor de una constante. La regla vale también para la copia de `duel.move`, donde solo se admite el formato del `else if`. Después de compilar, la tabla "Contrato del módulo" (`:349-356`) se compara fila por fila con el fuente compilado y se pega. |
| H-22 | 🟡 | `:163` (S-6 (e)), `:389` (AT-3 con `--dry-run`), `:391` (veredicto) | **S-6(e) mezcla un hallazgo de seguridad con un cambio de redacción.** "El rechazo no deja `FailedTransaction` sin efectos" y "cualquier otro resultado … (hallazgo de seguridad)" tratan igual un ataque **aceptado** y un rechazo **más temprano** (por ejemplo, en la validación de entrada y sin digest, como el de `PostRandomCommandRestrictions`). El segundo no abre la regla 2; solo deja desactualizada la frase de `contracts/README.md:866-867` y de `ESTANDARES.md:32` ("FailedTransaction con gas cobrado"). Tampoco está claro si una diferencia de texto en el `--dry-run` de AT-3 es STOP. | Partir S-6(e) en dos: **(e1) hallazgo de seguridad:** algún ataque aceptado, un comando de la `entry` que llegue a ejecutarse, un error distinto de `InvalidArgumentToPrivateEntryFunction`, o CT-1 rechazado. **(e2) STOP al orquestador, sin carácter de seguridad:** el mismo `kind` en el comando 1 pero rechazado en la validación de entrada (sin digest ni gas). Los textos de README y ESTANDARES quedan sin editar hasta que decida el orquestador. El `--dry-run` de AT-3 es **informativo** (se pega y no es STOP). La comparación se hace por `kind` y por índice de comando, no por el texto exacto del CLI. |
| H-23 | 🟡 | `:362` ("un `bet` y el `fee_rate` de la House (los de 3.4)") | **Montos sin fijar contra tests que los afirman.** `GameDetail.fixtures.test.tsx:90-92` afirma "0.02 SUI", "0.001 SUI" y "0.019 SUI" para `timedOut`, y `:100` "0.01 SUI" para los `Expired`. La `duel-clock` de `HEAD` tiene `bet` 10 000 000 y `fee_rate` 500 (`jq .objects.resolved.json`), y 3.4 no fija el `bet`. **Escenario:** el DEV usa el `min_bet` o el `bet` de la bolsa B. Los montos cambian, se reescriben 4 aserciones como "literales" (3.7 (a) lo permite) y la revisión del diff de tests se vuelve ambigua (¿literal o expectativa?). | En 3b.3 y 3b.4: "`bet` = `jq -r .objects.resolved.json.bet` de `git show HEAD:contracts/fixtures/duel-clock.localnet.json` (10 000 000); antes de C1, `fee_rate` de la House = el de esa fixture (500), leído por `jq` y pegado. Si la House tiene otro `fee_rate`, se declara y los montos de los tests cambian por 3.7 (a)". |
| H-24 | 🟡 | `:399` (3b.8), `:89` (M-1), `:198` (C-14), `:248` | **Reporte parcial en 3b.8 contra C-14, y sin camino de recuperación.** 3b.8 dice "reporte parcial posible" y "el sandbox no se cierra acá", pero C-14 exige cerrar la localnet **antes de cada reporte parcial**. G-2 suma unos 110-150 comandos `suic` (bolsa B de 10-20 partidas con 3 transacciones cada una; unas 35-40 transacciones de 3b con esperas de 15-30 s; 4 + 2 capturas). No hay ningún punto de decisión entre 3.5 y 3b.1. **Escenario:** la sesión se agota en 3b.3. El DEV cierra G-2 por C-14 y, por H-18, `duel-clock` ya no puede salir de esa génesis, con lo que hace falta rehacer 3.1-3.5 entero. Nada de esto está escrito. | (1) En 3b.8: "si el DEV entrega un parcial acá, antes corre el cierre de 3.8 (localnet detenida por PID y `<SMOKE_DIR>` borrado). 3.6 y 3.7 siguen después **sin** localnet (leen solo fixtures)". (2) Punto de decisión nuevo al final de 3.5: "si lo que queda de sesión no alcanza para 3b completa (~40 transacciones, esperas y dos capturas), reporte parcial **antes** de 3b.1. La reanudación rehace G-2 desde 3.1 (H-18)". |
| Sug-8 | 🔵 | `:149` (§2, fila de `ESTANDARES.md:32`), `:413` (4.2) | El paréntesis nuevo de SEG-5 suma "cota de literales", que **no** es una dependencia de SEG-5: `contracts/README.md:869-870` la pone aparte ("También del protocolo…"). Además, `:149` dice "vale si 3.3 y **3b.3** las midieron" y "si **3b.3** no pudo medir el clique", y el clique se mide en **3b.4**. | Texto: "(medidas con la PV 146 en #73 —restricción posterior a `Random` y clique caliente— y **re-verificadas en cada task de toolchain que suba la PV**; …)". En `:149`, cambiar `3b.3` por `3b.4` (dos veces). |
| Sug-9 | 🔵 | `:111` ("los siete tests de `app`"), `:146` ("`duel-reads`/`duel-tx` (13 archivos)") | Leen `duel-clock` **8** archivos (los que lista `:146` y `:405`). Leen `duel-reads`/`duel-tx` **12**; los **13** son los que leen cualquier `duel-*` (como dice bien §0, `:76`). | "ocho tests" y "(12 archivos; 13 con los que leen solo `duel-clock`)". |
| Sug-10 | 🔵 | `:234`, `:236`, `:92`, `:468` | Referencias: (a) 2.6 cita "la regla de 1.7 de §1", pero `B − E` está en §1, segundo punto (1.7 es la tabla `viejo`); (b) 2.7 cita `publish.mjs:1262`, pero la búsqueda de `meta.json` está en `:1258` (`commandRecordUpgrade`); (c) M-4 dice "STOP S-3b", y el STOP es S-3 (b) (`:160`), la misma confusión que llevó a renombrar S-6(f); (d) en la fila 18 de §8, "abortes" debe ser "abortos". | Corregir las cuatro. |
| Sug-11 | 🔵 | `:377-386` (formas), `:388` (D2) | Faltan las formas de los PTB de 3b.4 (los AT y CT-1), justo las que no tienen precedente en la receta de producción. El control de D2 no está fijado. | Agregar: `collect_part: --move-call <PK3>::testgame::collect_part @<D1> @<HOUSE> --assign c --move-call "<PK3>::duel::claim_timeout<<PK3>::testgame::Testgame>" @<D1> @<HOUSE> --move-call <PK3>::testgame::pay_part @<D1> c 0u8 --gas-coin @<moneda> --gas-budget <N>` (y las variantes con `refund_stalled`/`cancel` y CT-1 con `@<D2>`), con la salvedad de sintaxis ya escrita. D2 con control 7. |
| Sug-12 | 🔵 | `:228` (2.3), `:250` (3.1) | El `record` simple también lee `dirname(--from)/meta.json` si existe (`publish.mjs:1325`); con uno presente ignora los flags, igual que H-1. El control de los tres valores de 2.3 lo detectaría, pero después. | Antes de cada `record` simple: `test ! -e "$SMOKE_DIR/meta.json"`. |
| Sug-13 | 🔵 | `:271` (reglas del sandbox), `:411` (f) | La receta del sandbox **depende de la política `compatible` (0)**: con `additive`, los cambios de cuerpo de `turn_ms_of` y `refund_stalled` se rechazan (`PLAN_MULTIGAME.md:111`, H-5: `InclusionCheck::Subset`). Si un task futuro restringe el `UpgradeCap` (el criterio de mainnet de `PLAN_MULTIGAME.md:350`), esta reconstrucción deja de servir tal cual. | Una frase en las reglas del sandbox y, con Q-7 = sí, en el bloque del README: "requiere la política 0 del `UpgradeCap` de la génesis (3b.2 (4) la verifica); con `additive` hace falta otra receta". |

### Verificación de H-1..H-17 y Sug-1..Sug-7 contra la v1.1

| v1 | Estado | Evidencia en la v1.1 |
|---|---|---|
| H-1 | Bien | `:132` y 2.7 `:236`: `mkdir`/`cp` solo de las dos salidas crudas, `test ! -e …/fx/meta.json`, flags sin `--meta`, y un `diff` vacío es S-9. Lo confirmé en el código: `resolveRecordMeta` (`publish.mjs:805-829`) usa el meta y descarta los cuatro flags. En G-1 el árbol está limpio en 2.6, así que el `sourceCommit` de A = `4e14f1e` ≠ `HEAD_SHA` (`ab61256…`, `publish.test.mjs:1051`, igual a `git show HEAD:…/localnet.upgraded.deployment.json \| jq .sourceCommit`). "Solo difiere `sourceCommit`" es correcto. |
| H-2 | Bien | `:141-142`: `:371-374`, `:407`, `:568`, `:743/:749`, `:744` (correcto), `:750`, `:792`; `:1045-1049`, `:1050`, `:1051` (no cambia), `:1089-1090`, `:1475-1476`, `:1564`, `:1786`, `:1849-1850`, `:1887-1888`. Las comprobé todas con `sed -n`. |
| H-3 | Bien | 1.6 (`:218`) = §2 (`:123`) = S-9 (`:166`); fila N de STATUS/COMPUERTA/SMOKE/`agents.md:82` (`:150`); `ESTANDARES.md:32` como E (`:149`), en §6 (`:439`) y en el commit 4 (`:567`). La búsqueda da **115** líneas y cada archivo tiene su fila (DECISIONES 11 → `:152` N; `publish.mjs:488` → `:151` N). |
| H-4 | Bien | `:257-259`: `--gas-coin` fijo en las dos bolsas, bolsa B con ≥ 10 partidas, éxito a neto − 1 = S-6(b) (`:163`), y la moneda extra que afecta a los dos ganadores se declara. |
| H-5 | Bien | M-6 `:94` y 3.4: qué cuenta y qué no en cada bolsa, tope 20 contando la primera; 2·21/2²⁰ ≈ 4,0·10⁻⁵ es correcto. |
| H-6 | Bien | `:4` y "Qué es C′" `:590`: ya no afirma "mismo bytecode". `git diff --stat 3b109f3 HEAD -- . ':(exclude)documents' ':(exclude,glob)**/*.md'` = **17 archivos** (lo medí). |
| H-7 | Bien | Q-1 decidida por el owner (`:106`), TASK-3b, S-13 y S-6(e). |
| H-8 | Bien | M-8 y 2.8 (2): JSON con `shapeN`, TOML con `grep -oE '^[a-z-]+ ='` (comprobado con la fixture `Published.upgrade.localnet.toml`: las claves están al principio de la línea) y TXT por el prefijo; `type-origins-upgraded` como N; `arrays` no es S-8b. |
| H-9 | Bien | C-13 (b) `:195`, §10 y la plantilla `:535`. |
| H-10 | Bien | §1 `:119`, 3.4 `:260` y S-6(d): bruto 4 397 200 = 1 000 000 + 3 397 200 (`REPORTES_MULTIGAME.md:10673`). |
| H-11 | Bien | 2.2 (4) con `act_as "$ADMIN"` y `Pub.v1.dry.toml`, más `test ! -e`; 2.3 y 3.1 con el prefijo. |
| H-12 | Bien | 2.1 (sonda gRPC), 3.3 (c), S-1 y la fila 15. |
| H-13 | Bien | 3.3 (c), con el enlace de `node_modules` (precedente `REPORTES_MULTIGAME.md:7901`, comprobado). |
| H-14 | Bien | M-5, §0 y Referencias (v1.85.2 sí, v1.85.0 no). |
| H-15 | Bien | 2.9 (7) y "Mensajes de commit" `:550`. |
| H-16 | Bien | 1.2 (`cmp <repo>/…`), 2.1 (`exec` y `smoke_guard_pre`) y 1.3 (`RAW=…`). |
| H-17 | Bien | §2 `:140`, 3.5 `:263` y §6 `:435`: `:373` solo si se mide; `:395` siempre. |
| Sug-1..Sug-6 | Bien | §0 `:70`, §1, 2.6, 4.1 (c) y 4.4 (PR 28637); M-2; Q-3 (C); 3.2 (`sourceCommit: null`); 4.1 (d) (solo `:603`, comprobado como la fila de `duel-clock`); S-12. |
| Sug-7 | Sin mover (decisión del orquestador) | 4.3 sin cambios: aceptable. |

Coherencia que pidió el orquestador, comprobada al leer:
- numeración 3.1-3.5 → 3b.1-3b.8 → 3.6-3.8 en M-1, en la introducción de TASK-3 y en el título de 3b;
- STOP S-1..S-13, con S-6 (a)-(f) y S-13 (a)-(c); S-6(f) en M-6, 3.4 y S-6; queda solo la errata de "S-3b", Sug-10;
- la plantilla trae 3b (`:520`, `:522`);
- tabla de commits: `duel-clock` en el 2 y `ESTANDARES` en el 4;
- DoD con el sandbox (`:483`);
- smoke de 23 filas (17-22 nuevas);
- `--gas-coin` fijo en 3.4 y en 3b.3 ("moneda de gas fija por firmante");
- `record --upgrade` sin `meta.json`;
- números de línea del mapa y de README (`:603`, `:862`, `:1339`, `:1357-1360`);
- citas de `capture-duel-clock.mjs`: todos los `throw` de S-13 (b) están en `:111, 126, 160, 248, 258, 264, 327, 333`; `:163-181`, `:239-264`, `:291-312` y `:339-346` corresponden a lo que dicen.

### Revisión a fondo de TASK-3b y del `testgame.move`

**¿Compila?** Con toda probabilidad sí; no encontré errores de tipos ni de visibilidad.
- `module battleship::testgame` está en el **mismo paquete** que `duel` (la copia de la v3). Por eso los `public(package)` de `duel` (`create :195`, `activate :267`, `collect :312`, `pay :338`, `record_move :380`) son accesibles; desde otro paquete no lo serían, y la v1.1 lo resuelve bien poniéndolo en el paquete.
- Las llamadas coinciden en orden y tipo con las firmas reales. `create(_: G, &House, Coin<SUI>, Option<address>, u8, &mut TxContext)`. `activate(…, first_to_move: u8, ctx: &TxContext)`, `collect(…, ctx: &TxContext)` y `record_move(…, ctx: &TxContext)` reciben un `&mut TxContext`, que Move congela a `&` en la llamada. `pay(…, ctx: &mut TxContext)`.
- `Testgame has drop` cumple `G: drop` y no es un one-time witness (el nombre no es `TESTGAME`).
- `Collected` es `public struct` sin habilidades: una `public fun` puede devolverlo y otra consumirlo.
- `Option` está en el preludio (`duel.move:211` usa `option::some` sin `use`).
- Un parámetro llamado `duel` junto a la ruta `duel::…` y el reúso del `&mut` en `settle` tienen precedente exacto en `coinflip.move:72-82`.
- Las `entry` reciben solo objetos, `Coin`, `Option<address>` y `u8`, y no devuelven nada.
- Las tres ediciones de la copia de `duel.move` coinciden con el texto real: `:63` es literalmente la línea citada, `turn_ms_of :569-581` y `refund_stalled :470`. Que `CLAIM_GRACE_MS` quede sin uso (solo `:470` la usa) da el aviso esperado.
- Riesgo residual: el formato exacto que imponga el compilador. Lo cubre la regla de ajustes una vez corregida (H-21).

**¿Mide lo mismo que TASK-5?** Sí.
- 3b.4 reproduce V-15 paso por paso (`REPORTES_MULTIGAME.md:4961`): D1 `Active` con A creador, B aceptante y A con el turno; D2 `Pending` de B; PTB firmado por B con `claim_timeout`, `refund_stalled` y `cancel` sobre el mismo D1. Esperado: `CommandArgumentError { arg_idx: 0, kind: InvalidArgumentToPrivateEntryFunction } in command 1`, 0 eventos, gas cobrado y D1 `Active` con 20 000 000. El control `cancel(D2)` da éxito (D1 `Resolved`, D2 `Cancelled`).
- El `arg_idx: 0` es coherente: D1 es el primer argumento caliente; la `House`, que también está en el clique por el `&mut` de `collect_part`, va después.
- La disyunción `now < deadline` (`collect :323`) contra `now ≥ deadline` (`claim_timeout :434`) no interfiere, porque la regla es estática y previa a ejecutar cualquier comando (`REPORTES_MULTIGAME.md:616`).
- 3b.4 crea D1 y D2 **después** de C1-C8. CT-1 resuelve D1 y D2 queda `Cancelled`, así que ninguno es elegido por `firstDuel` (`capture-duel-clock.mjs:155-182`), ni altera `turns[0]` ni la página cruda de 4 eventos.
- Los aborts de la tabla C1-C8 los recorrí contra el código, en el orden de los `assert!`:
  - `createBadControl` (control 9): pasa los límites del `bet` y aborta `duel`/16 en el `turn_ms_of` editado;
  - `recordMoveAfterDeadline` sobre C5 (A con el bit 1 y `to_move` 1): 21;
  - B sobre C5: 20;
  - `claim_timeout` sobre C6 (7 días): 14;
  - `refund_stalled` sobre C6: 23, porque `to_move` 1 da plazo + gracia;
  - `claim_timeout` sobre C7: 22;
  - `settle` de C sobre C6: 24.

**v3 por la Receta U en la misma localnet: ¿compatible?**
- Con la política del ensayo, sí. El `UpgradeCap` de la génesis es política 0 (`compatible`), igual que el de testnet (`PLAN_MULTIGAME.md:119`); TASK-5 hizo exactamente esto (`REPORTES_MULTIGAME.md:4958, 4963`: versión 3, política 0) y 3b.2 (4) lo vuelve a verificar.
- Con `compatible` se admiten constantes nuevas, un módulo nuevo y cambios de cuerpo en una función privada (`turn_ms_of`) y en una `entry` no pública (`refund_stalled`). Con `additive` **no** (Sug-13).
- `duel-reads` y `duel-tx` se capturan en 3.5, **antes** de la v3, y no se repiten. `duel-tx` lee la House en su versión histórica (`contracts/README.md:602`) y `duel-reads` filtra por el tag completo `<Coinflip>`. Por eso la v3 no las toca.
- El acoplamiento real va en sentido contrario: `duel-clock` **tiene** que salir de la misma génesis que `duel-reads` (H-18).

**`duel-clock`: ¿mismo script? ¿qué tests la consumen?**
- Se recaptura con el mismo `capture-duel-clock.mjs`, sin editarlo (3b.5), y lee `contracts/deployments/localnet.json` de la variante B, que 3b.2 (4) comprueba sin cambios.
- La consumen 8 archivos: `GameDetail.fixtures.test.tsx`, `gameRow.test.ts`, `errors.test.ts`, `duel.test.ts`, `duelEvents.test.ts`, `gameRegistry.test.ts`, `gameRegistry.listings.test.ts` y `multiSource.test.ts`.
- Ninguno tiene IDs copiados de `duel-clock` (busqué el paquete y la House de la fixture en `app/src`: 0 coincidencias). `Date.now()` solo aparece sobre estados finales (`GameDetail.fixtures.test.tsx:87, 98`).
- Los riesgos de literales son los montos (H-23) y el cruce con `duel-reads` (H-18).

**STOP S-13, S-6(e) y la regla de ajustes.**
- Son razonables en su intención: el DEV no inventa ni ajusta para que pase. Con H-20 (reintentos y C4), H-21 (lista cerrada) y H-22 (separar e1 de e2) dejan de producir STOP falsos y no le dejan diseño al DEV (C-9).

**¿Algún paso toca `contracts/sources/`, `Published.toml` o `deployments/testnet.json`?** No.
- `git archive HEAD contracts` va a `<SMOKE_DIR>/v3`. Las ediciones son de **la copia**. El build y el `test-upgrade` corren desde `<SMOKE_DIR>/v3/contracts` con `--pubfile-path "$SMOKE_DIR/Pub.v3.toml"`, así que lo que reescriben (pubfile y `Move.lock` de la copia) queda fuera del repo.
- La captura escribe solo `contracts/fixtures/duel-clock.localnet.json`, que está permitido.
- Los controles `diff -r` (3b.1 (4)), `cmp` de `localnet.json`/`Move.lock`/`Published.toml`/`testnet.json` (3b.2 (4)) y el anti-fuga (3b.7, 4.7) lo comprueban.

**Costo y orden de G-2 con 3b.**
- El orden es correcto: 3b después de 3.5, porque la House histórica de `duel-tx` está pensada para convivir con el sandbox (`capture-duel-tx` y README `:602`).
- La carga, unos 110-150 comandos `suic` y esperas cortas, es comparable a la de TASK-5, que hizo 21 partidas en la bolsa B, 42 `accept` y el sandbox en una génesis. Es viable en una sesión, pero ajustada: hace falta el punto de decisión y el camino de recuperación de H-24.
- La espera de los plazos de 15 s se puede agrupar sin romper el orden de creación: crear y aceptar C2-C5 y C7 seguidos, y esperar una sola vez.

### Validado como correcto (con evidencia)
- Árbol: HEAD `4e14f1e`; `git status --porcelain --untracked-files=all` = solo el handoff; 611 líneas; sha256 `8d023d4a968f` (igual al comienzo y al final de la revisión).
- Búsqueda de literales viejos (el comando de §2, sin la historia): **115** líneas, todas cubiertas por filas del mapa (STATUS 34, `publish.test.mjs` 16, `contracts/README.md` 12, DECISIONES 11, SMOKE 8, `agents.md` 6, COMPUERTA 5, `deployment.test.mjs` 5 y el resto con su fila).
- `duel.move`: todas las funciones de los ataques son `entry` no públicas (`:243`, `:253`, `:426`, `:467`); `Collected` sin habilidades (`:116`); `now_ms` lee `clock::borrow()` sin argumento `Clock` (`:585-587`), así que las formas de PTB sin `@0x6` son correctas.
- `capture-duel-clock.mjs`: aridades de `create` (4), `play` (2) y `settle` (3) (`:291-312`); la selección por orden de creación (`:155-161`); la exigencia de `previousTransaction` en C6, C7 y C8 (`:240-265`), coherente con la regla (a) de 3b.3.
- `publish.mjs`: `resolveRecordMeta` (`:805-829`); búsqueda automática de `meta.json` en `record --upgrade` (`:1258`) y en `record` (`:1325`).
- `contracts/README.md:862` y `:866-867` (la PV y la redacción de la regla 2); `ESTANDARES.md:32` (el paréntesis tal como lo cita `:149`).
- §R-6 sobre la v1.1:
  - `0x[0-9a-fA-F]{8,}`: 0;
  - rutas, claves y patrones de sesión: solo la cita del patrón en C-7 (`:185`);
  - `xxxx…xxxx`: 0;
  - hex de 40-64: 12 valores, todos SHAs de commit, revs del framework o hashes de binarios y tgz públicos;
  - logins del owner y del sistema: 0;
  - prefijos y sufijos de direcciones de las fixtures: 0 y 0;
  - nombres de contenedores ajenos: 0 (de imágenes, solo la palabra genérica `node`);
  - palabras de cierre seguidas de número: 0;
  - "Railway": 1 (el hosting del propio proyecto).

### Cambios para el MID
**Bloqueantes antes de arrancar al DEV** (en una v1.1.1 o, si el orquestador no quiere reabrir el archivo, en el mensaje de arranque como texto que manda sobre el handoff):
1. **H-18:** Q-6 pasa a ser obligatoria; regla "misma génesis para las tres `duel-*`"; reanudación = rehacer 3.1-3.5 y 3b; control de la página cruda en 3b.6.
2. **H-19 y H-20:** espera con el timestamp del último checkpoint (o reloj de pared + margen) y verificación posterior; excepción para el intento prematuro en S-13 (b); C4 antes de la gracia con `--dry-run`.
3. **H-21:** la lista cerrada de ajustes mecánicos, incluida la comparación fila por fila con "Contrato del módulo".

**Pueden esperar a la v1.1.1 o al reporte del DEV:** H-22 (S-6(e1)/(e2); hasta entonces, el orquestador trata un rechazo más temprano con el mismo `kind` como STOP de redacción, no de seguridad), H-23 (`bet`/`fee_rate`), H-24 (3b.8 contra C-14 y el punto de decisión tras 3.5), Sug-8..Sug-13.

### Decisiones para el orquestador y el owner
- **Q-3 (S-4): mantener "sin default: STOP".** Si hay S-4, recomiendo este orden:
  - **(A) con V-2′ primero:** si `house.mv`/`game.mv` compilados desde `26f2676` con la 1.83.0 y con la 1.86.0 son idénticos, y además iguales a los módulos publicados en testnet, A prueba lo mismo que el caso real (precedente: `REPORTES_MULTIGAME.md:226`, identidad 1.83 = 1.84 sobre `26f2676`).
  - **(C) si V-2′ da diferencias:** conserva el bytecode de la 1.83.0 y mide el costo de la PV 146, pero **cuesta más de lo que parece**. Publicar bytes exige una sonda con el SDK (`tx.publish` con la salida de `--dump-bytecode-as-base64`); la Receta U necesita un pubfile que el CLI no escribe en ese camino (habría que derivarlo por `jq` de la salida, nunca a mano); `publish.mjs record --from` espera la forma del JSON del CLI (riesgo de S-8); y C-3 (c) solo exime el `move build` de V-2′. Necesitaría un mini-handoff del MID.
  - **(B) descartarla:** no mide el cargo de la PV 143, que es el motivo principal de la tarea.
- **Q-5: regla (i) por defecto.** ⌈max(B, E, R) × 1,2⌉, redondeado al alza a 0,05 SUI, en una sola moneda; la variante (ii) se pega como dato. Motivo: el costo es asimétrico. Sobrar unos 0,2 SUI de testnet no cuesta nada; quedarse corto con un presupuesto manual pierde el presupuesto entero, y un upgrade fallido paga el cargo completo (PR 28637). Con la predicción de §0 (R ≈ 1 145 679 462 y B ≈ E + 1 000 000), (i) da ≈ 1,40 SUI y (ii) ≈ 1,20 SUI. Si el precio de testnet supera al de la localnet, la relación de precios se aplica como mínimo a la parte que no es el cargo. La cifra que manda sigue siendo la del dry run de U3.
- **Q-6: sí, y no como opción** (H-18): la rama "no" rompe `gameRegistry.listings.test.ts:110` y `multiSource.test.ts:133`. Además, el script que termina sin excepción es la prueba de fidelidad del sandbox en el que se apoya la medición del clique.
- **Q-7: recomiendo sí.** Las condiciones:
  - el bloque va en `contracts/README.md` (4.1 (f)) con el `testgame.move` **tal como compiló** y las tres ediciones de la copia de `duel.move` como diff;
  - se rotula como "solo de ensayo: no entra a `contracts/sources/`" y se agrega la dependencia de la política 0 (Sug-13).

  Motivos:
  - SEG-5 (`ESTANDARES.md:32`) exige re-verificar la regla en **cada** subida de PV, así que el sandbox vuelve a hacer falta en el próximo task de toolchain;
  - el handoff y los reportes `_146` se borran en el housekeeping (`:568`; precedente en master: "remove the #75 handoff, reports and handoff reviews");
  - el README es el único lugar durable que no es código;
  - no hay ningún `grep` de CI sobre `Collected` que el bloque pueda disparar (`ci.yml` no lo tiene);
  - el control anti-fuga (3b.7, 4.7) sigue limitado a `contracts/sources` y `contracts/tests`, donde el bloque no entra.
- **Regla de ajustes mecánicos:** adoptar la lista cerrada de H-21. Con ella el DEV no decide diseño, y cualquier cambio de firma, de mutabilidad de una referencia o de las llamadas a `duel` es S-13 (a).

### Declaración de herramientas
No ejecuté `sui`, `suiup`, `npm`, `node` ni `docker`, ni hice ningún build. No usé `echo` ni `printf` (tampoco heredocs, `sed -i`, `tee` ni `cat >`). No edité ni commiteé nada del repo. Las lecturas fueron `git` (`rev-parse`, `status`, `diff --stat`, `show`), `grep`, `sed -n`, `jq`, `wc`, `sha256sum`, `ls`, y además `awk`, `cut`, `sort`, `uniq`, un `cat` de una fixture versionada del repo y un `for` de shell, todo de solo lectura. Hubo una sola redirección, a un archivo nuevo de `<scratchpad>/mayor146/` (`grep_map_v11.txt`). Sobre `~/.sui` no hice nada en esta ronda. En pantalla vi IDs de objeto y de paquete de las fixtures (no direcciones de cuenta); este informe no los contiene. Este informe es el único archivo que escribí en la raíz del scratchpad, con la herramienta Write.
