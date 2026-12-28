# Revisión del MAYOR: `HANDOFF_MULTIGAME_147` v1.1 (diff contra la v1, más H-15)

> Refs #73. Fecha: 2026-12-28. Objeto: `documents/HANDOFF_MULTIGAME_147.md` v1.1 (sha256 `5068479993259d41…`, sin commitear sobre `3720b44`) contra la v1 revisada (sha256 `b9839c9bf3bc03d7…`). Solo lectura: no se ejecutó `sui`, `node`, `npm` ni `docker`. El fuente citado es el del tag `testnet-v1.86.1` de MystenLabs/sui.

## Veredicto

**APPROVE CON CAMBIOS**: 0 🔴 / 3 🟠 / 3 🟡 / 1 🔵.

- La lista cerrada de la v1 está aplicada completa.
- Los tres 🟠 son de H-15: 2.8c, S-14 (c) y la rama alternativa de 4.1 (c). El pago del upgrade desde el saldo de dirección es viable según el fuente. Pero 2.8c, como está escrita, no reproduce el caso del owner y terminaría en un STOP seguro.
- **No pido otra ronda.** El MID aplica la lista cerrada del final, el orquestador comprueba el diff contra ella y el DEV arranca.

## Hallazgos

| # | Regla | Archivo:Líneas (v1.1) | Problema | Corrección esperada |
|---|---|---|---|---|
| A-1 🟠 | Fidelidad de la medición (M-2, M-13) | `:207` (2.8c, pasos 1-3, 5 y 7), `:271` | Vaciar las monedas de ADMIN **hacia sí mismo** deja un saldo de dirección de millones de SUI. El dry run sin `--gas-budget` usa `max_tx_gas` = 50 000 SUI (`client_commands.rs:3414-3440`; `lib.rs`, PV 72). El nodo simula con una moneda ficticia **salvo** que el saldo de dirección cubra ese presupuesto (`simulate/mod.rs`, `allow_mock_gas_coin` y `address_balance_pays_gas`). En la localnet lo cubriría y no habría moneda ficticia: `E` y `B` bajarían 988 000 MIST. En la cuenta del owner no lo cubre, así que habrá moneda ficticia. La predicción "`E` y `B` no dependen de la fuente" es falsa en esa configuración. | Dejar a ADMIN con **poco** saldo de dirección: (i) con ADMIN todavía con monedas, un `--dry-run` de control del mismo upgrade v2→v3 (`E_ctl`); (ii) ADMIN: `send-funds --to "$C" --all-coins`; (iii) `C`: `send-funds --to "$ADMIN" --amount 5000000000`. Esperado: ADMIN con cero monedas y exactamente 5 000 000 000 MIST de saldo de dirección. El resto de 2.8c sigue igual. |
| A-2 🟠 | S-14 (c), M-7 | `:160`, `:207` (7), `:271`, `:432`, `:440` | "Cualquier diferencia es STOP" da un STOP seguro, y la diferencia esperada está mal calculada. ≈ 1 000 000 MIST es `E` − `R` (987 901, el reembolso de la moneda real que la ficticia no tiene), no la diferencia de `R` entre fuentes. Sin moneda de gas desaparecen 988 000 de almacenamiento y 987 901 de reembolso: `R` baja **99 MIST**. | Regla exacta en lugar de "cualquier diferencia"; ver 2c. |
| A-3 🟠 | Runbook del owner (paso irreversible) | `:232` (4.1 (c), "Si 2.8c no se pudo hacer"), `:302`, `:71` | La rama alternativa dice que el owner "necesita una moneda de gas". **No alcanza:** si además conserva saldo de dirección ≥ presupuesto, la CLI sin `--gas` paga desde ese saldo **aunque tenga monedas** (`select_gas`: primero saldo de dirección, monedas solo si no cubre). `publish.mjs` no pasa `--gas`, de modo que el owner usaría justo la vía no medida. Falta también esa precedencia en la rama "salió bien". | En las dos ramas: "si el saldo de dirección cubre el presupuesto, la CLI lo usa aunque haya monedas; si no, usa las monedas; las dos fuentes no se suman para un upgrade" (rotulado "según el fuente del tag" en lo no medido). En la rama alternativa: una moneda ≥ `S1` **y** el saldo de dirección restante **por debajo del mínimo al firmar** (1 061 000 000 MIST), comprobado con `suio gas`; si no se cumple, STOP. |
| A-4 🟡 | Evidencia de 2.8c | `:207` (6) | "Expiración esperada `ValidDuring`" puede no cumplirse: desde la PV 137 (`allowed_proposers`) y con un cliente que declara su versión, el nodo puede devolver la variante **`Validity`** (`configure_transaction_validity`). Además, el tipo JSON de la transacción (`SuiTransactionBlockDataV1`) no tiene campo de expiración. | "`ValidDuring` o `Validity`, si la salida la muestra; que no aparezca no es STOP". La prueba es `gasData.payment` vacío más el saldo de dirección antes y después. |
| A-5 🟡 | Referencia cruzada | `:71`, `:114`, `:232`, `:302`, `:389`, `:439` | "U1 paso 5 (`:1486-1513`)" no existe: U1 es "Shell" (`contracts/README.md:1437`). Ese pasaje es el paso 5 de **U2** (`:1465`), es decir, el mismo U2.5 que el handoff nombra al lado como si fuera otro. | Reemplazar "U1 paso 5" por "U2.5" y quitar la duplicación. |
| A-6 🟡 | Camino real del owner | `:207` (5)-(6) | 2.8c corre `test-upgrade` por `suic`, pero el owner usará `publish.mjs`, que después del upgrade interpreta `objectChanges` (`contracts/scripts/deployment.mjs:290-334`). Nadie comprobó la **forma** de esa salida sin moneda de gas, y un error de lectura llegaría después de lo irreversible. | Guardar la salida JSON de 2.8c y compararla con `upgrade-output.json` mediante `forma.sh`. Comprobar que `objectChanges` trae un solo `published` y el `UpgradeCap` como `mutated`. Una diferencia de claves se declara al orquestador; no se edita ningún script. |
| A-7 🔵 | Alcance | "Flujo posterior" | Si las cuentas del smoke del owner también se fondean con ese faucet, tendrán solo saldo de dirección. `create` y `accept` usan `tx.gas`, y #73 los midió con monedas. | Fuera de esta tarea. El orquestador lo anota para `SMOKE_MULTIGAME.md`. |

## 1. Lista cerrada de la v1

| Punto | Estado | Dónde (v1.1) |
|---|---|---|
| 1. H-1 (dos presupuestos, tres tramos, medido / no medido) | ✔ | `:11`, `:151`, `:202`, `:205`, `:232`, `:267` |
| 2. H-2 (predicción "igual a la PV 146", espera en el punto de control 2, 3b-min esperada) | ✔ | `:65`, `:67`, `:113`, `:117`, `:203`, `:209`, `:216`, `:217`, commit 2 |
| 3. H-3 (cota de U3, `:1168`, `:1512` sin tocar) | ✔ | `:232`, `:302`. La corrección del MID (`:1526-1530`) es correcta |
| 4. H-4 (hash de los scripts, cada parte guardada antes de seguir) | ✔ | `:23-31`, `:81`, `:156`, `:185`, `:209`, `:228` |
| 5. H-5 (C2 y C4 antes de D1/D2) | ✔ | `:67`, `:96`, `:120`, `:159`, `:224-226`, `:240`, `:285` |
| 6. H-6 (4.6 contra el árbol de trabajo) | ✔ | `:237` |
| 7. H-11 a H-14 | ✔ | H-11 `:172`, `:197`, `:214`; H-12 `:68`, `:204`, `:228`; H-13 `:168`, `:197`, `:201`, `:203`, `:215`; H-14 `:148`, `:167`, `:209` |
| 8. H-7 a H-10 | ✔ | H-7 `:122`, `:214`, `:217`; H-8 `:133`, `:134`, `:141`, `:192`; H-9 `:79`, `:235`; H-10 `:206` |
| 9. P-1 (texto de #94, sin otra redacción) | ✔ | `:80`, `:232` (e) |
| 10. PR #98 | ✔ | `:404` |
| 11. Sug-1 a Sug-6 | ✔ | Sug-1 `:63`; Sug-2 `:80`; Sug-3 `:47`; Sug-4 `:232` (b); Sug-5 `:159`, `:222`, `:282`; Sug-6 `:39`, `:189` |

**Fuera de la lista.** Lo agregado es H-15 y dos decisiones declaradas (discrepancias 5 y 6); no encontré otros agregados sin declarar. La única referencia cruzada rota que encontré es A-5. Los sufijos (2.5b, 2.8b, 2.8c, 10b, M-13, S-14) son coherentes entre sí. La tarea sigue siendo ejecutable en tres sesiones, con las esperas en los puntos de control.

## 2. H-15

**a. ¿El upgrade sin `--gas` se paga desde el saldo de dirección? Sí.**

- `upgrade_command` termina en `dry_run_or_execute_or_serialize` y, sin `--gas`, en `select_gas_with_fullnode`. `Upgrade` no usa la moneda de gas (`Command::is_gas_coin_used`), así que rige "saldo de dirección si cubre el presupuesto; si no, monedas".
- Con cero monedas y saldo suficiente, el nodo devuelve `payment` vacío, y eso es válido para cualquier transacción programable (`is_gas_paid_from_address_balance`), también con `Upgrade`. Si no alcanza ninguna de las dos fuentes, falla la selección y no se envía nada.
- La función está habilitada en testnet y en la localnet (PV 108 y posteriores).
- Restricciones: el mínimo al firmar es el mismo (`P` + 1 000 000) y la validez abarca la época actual y la siguiente, sin efecto en un envío inmediato. La regla posterior a `Random` no aplica. Lo que 2.8c no cubre es A-1 y A-4.
- No encontré un test de Mysten que combine `Upgrade` con pago desde el saldo de dirección: **por eso 2.8c vale la pena**.

**b. ¿El diseño de 2.8c es válido? El mecanismo sí; la configuración no es fiel (A-1).**

- `send-funds --all-coins` a sí mismo es posible y deja cero monedas: el snapshot `gas_coin_send_funds` muestra la moneda de gas borrada y todo acreditado, menos 1 000 000 MIST de gas. No deja a la cuenta sin saldo; el problema es el contrario, le deja demasiado.
- Un upgrade con bytecode **idéntico** se acepta según el fuente: `authorize_upgrade` solo exige que no haya otro upgrade pendiente y que la política no sea más permisiva, `commit_upgrade` sube la versión, y la compatibilidad compara el módulo consigo mismo. No hay rechazo por digest repetido. No está medido.
- La receta prohíbe el faucet local y no hace falta: la génesis da monedas y `send-funds` fabrica el saldo de dirección.
- `test-upgrade` y `upgrade` comparten `upgrade_command`; solo cambia de dónde sale la publicación (pubfile o `Published.toml`). La selección de gas es la misma.
- Pregunta 11 del MID: no hace falta repetirlo en 3b.2. Con A-1 y A-6, 2.8c alcanza.

**c. ¿S-14 (c) literal? No: ni literal ni "≈ 1 000 000".** Regla que la reemplaza, con la configuración de A-1:

- `E` de 2.8c = `E_ctl`, y `B` = `E` + 1 000 000. Predicción: 1 146 667 363 y 1 147 667 363.
- Mismo `computationCost` que en 2.6 (1 061 000 000).
- `R` de 2.8c = `R` de 2.6 − 99 MIST: almacenamiento − 988 000 y reembolso − 987 901. Predicción: 1 145 679 363.
- Baja del saldo de dirección = `R`.
- Si se cumple todo, no hay STOP y se declara. **Cualquier otra cifra es S-14 (c)**: se entrega la tabla sin concluir la causa.

La predicción es un cálculo mío a partir del fuente y de las cifras de la PV 146, no una medición.

**d. ¿Hay una alternativa para el owner? Sí, según el fuente y sin medir; solo se informa.** Un PTB que separe un monto de `gas` y se lo transfiera a sí mismo crea una moneda real: cuando la transacción usa la moneda de gas, el nodo antepone una reserva del saldo de dirección (`select_gas`, `enable_coin_reservation_obj_refs`). **No es más simple:** por la precedencia de A-3 tiene que convertir casi todo y dejar el saldo de dirección por debajo del mínimo al firmar; si no, el upgrade se paga igual desde ese saldo. Suma además una transacción. Prefiero el pago directo con 2.8c medido y dejar esto como plan B, a decidir con el owner si 2.8c falla.

**e. ¿El texto de 4.1 (c) es correcto? Casi.**

- No induce a pedir de menos: exige `S1` o `S2` en **una sola** fuente, y las dos no se suman para un upgrade.
- Faltan la precedencia y la condición sobre el saldo restante (A-3), y hay que corregir "U1 paso 5" (A-5).
- La "tercera moneda" de `merge-coin` hace falta solo si el saldo de dirección no cubre ese gas.
- La cota de U3 (± 20 000 000 MIST) sirve para las dos fuentes.

**Saldo (Q-5).** `S1` y `S2` no cambian. Lo disponible alcanza para cualquiera de las dos y está en una sola fuente.

## 3. Discrepancias del MID

| # | Respuesta |
|---|---|
| 1 | Aceptada: la cota de U3 es `contracts/README.md:1526-1530`. |
| 2 | Aceptada: la época 1327 es lectura mía y el DEV la mide en 1.3. |
| 3 | Aceptada. |
| 4 | Aceptada en (a), (b), (d) y (e). En (c) el rango `:1486-1513` es correcto, pero el paso es de U2, no de U1 (A-5). |
| 5 | **No aceptada como está:** rige la regla de 2c (A-2). |
| 6 | Aceptada: commitear cada parte como docs es coherente con C-2 y 3.8. También el nombre `documents/REVISION_HANDOFF_MULTIGAME_147_v1.md`; esta revisión se guarda al lado como `_v1.1.md`. |

## 4. Lista cerrada de cambios

1. **A-1:** reescribir los pasos (1)-(3) y (7) de 2.8c y la fila 10b con el dry run de control, `send-funds --all-coins` hacia `C` y 5 000 000 000 MIST de vuelta a ADMIN. Ajustar las menciones a "hacia sí misma" (`:432`).
2. **A-2:** reemplazar S-14 (c), la predicción de 2.8c (7), la fila 10b y la discrepancia 5 por la regla de 2c.
3. **A-3:** agregar la precedencia en M-13 y en las dos ramas de 4.1 (c), y la condición del saldo restante en la rama alternativa y en el DoD.
4. **A-4:** aceptar `ValidDuring` o `Validity`, y que no aparezca no es STOP.
5. **A-5:** "U1 paso 5" pasa a "U2.5" en las seis líneas.
6. **A-6:** agregar la comparación de forma de la salida de 2.8c.

A-7 es del orquestador, fuera del handoff.

## 5. Verificado y no verificado

**Verificado:** los sha256 de la v1, la v1.1 y los tres scripts (`capture.sh` `a60728ef…`, `forma.sh` `1f367e0b…`, `audit_dev.sh` `dff8ab1a…`; existen, no revisé su contenido); el árbol de #73 con el handoff como único archivo sin commitear; las anclas de U1 a U8 en `contracts/README.md`; en el fuente del tag, `client_commands.rs`, `simulate/mod.rs`, `transaction.rs`, los chequeos de firma, el cobro de gas, `package.move`, el camino de upgrade del adaptador y los snapshots de `address_balances` y `publish_charge`. La configuración de cliente de `~/.sui` sigue igual (244 bytes, huella `ef12fd09615f`).

**No verificado:** nada de H-15 se ejecutó. El saldo del owner y su forma son datos del orquestador. Que las cuentas de la génesis superen 50 000 SUI sale de un comentario de los tests de Mysten (≈ 30 millones por moneda) y 2.8c lo lee.

**§R-6 sobre este archivo:** los cuatro patrones dan 0 coincidencias. El conteo de direcciones de C-7 no se pudo correr, porque los conjuntos de las génesis de #94 ya no existen; este archivo no contiene ninguna dirección de cuenta.
