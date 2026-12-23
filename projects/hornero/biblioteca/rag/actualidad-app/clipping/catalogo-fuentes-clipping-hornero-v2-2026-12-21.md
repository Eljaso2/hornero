# Catálogo de fuentes del Clipping Hornero (v2 — 2026-12-21)

Referencia operativa para V8. Cada fuente registra: **tipo**, **posición editorial** (si corresponde) y **nivel de fiabilidad**. La fiabilidad asignada no reemplaza la verificación de cada afirmación concreta (V8.2).

## Categorías

- **Tipo:** primaria | secundaria | de-parte | empresarial | institucional
- **Posición editorial:** movimiento-obrero | empresarial | judicial | debate | ninguna
- **Nivel de fiabilidad:** alta | media | baja | a evaluar caso por caso

## Fuentes

| Fuente | Tipo | Posición editorial | Fiabilidad | Notas |
|---|---|---|---|---|
| InfoGremiales | secundaria / gremial | movimiento-obrero | media | Verificar fuente primaria cuando cite comunicados |
| MundoGremial | secundaria / gremial | movimiento-obrero | media | Ídem |
| Sonido Gremial | secundaria / gremial | movimiento-obrero | media | Ídem |
| Página/12 | secundaria | movimiento-obrero (crítica) | media-alta | Verificar cifras y citas |
| Tiempo Argentino | secundaria | movimiento-obrero (crítica) | media | Verificar cifras y citas |
| La Izquierda Diario | de-parte (PTS) | movimiento-obrero | media | Tratar como fuente de parte; tag `fuente-de-parte` |
| SiTraRePA | de-parte | movimiento-obrero | media | Fuente de parte. Producción irregular vía Instagram (@sitrarepa); se cita cuando aparece en medios o en su IG. Complementar con InfoGremiales/MundoGremial cuando haya cobertura. Verificar cuenta oficial (V1.6); guardar captura. Sin sitio web propio. |
| ATE Santa Fe | de-parte (regional) | movimiento-obrero | media | Sitio propio: ate.org (Consejo Directivo Provincial Santa Fe). Comunicados propios sobre paritarias jurisdiccionales, conflictos estatales provincia. Tag `fuente-de-parte`. Cobertura litoral / Santa Fe. |
| FreSU (Frente de Sindicatos Unidos) | de-parte | movimiento-obrero | media | Frente de sindicatos que agrupa a ATE, UOM, Aceiteros, SUTNA, CONADU, STVYARA, APJGAS, entre otros. Instagram: @fresu.arg. Lema: «Unidad, lucha y rebeldía para recuperar la Patria». Tag `fuente-de-parte`. Verificar cuenta oficial (V1.6); guardar captura. Sin sitio web propio consolidado; la comunicación fluye por IG y por los sindicatos miembros. |
| Ámbito Financiero | empresarial | empresarial | media | Advertencia E6; tag `mirada-empresarial` |
| La Nación | empresarial | empresarial | media-alta | Advertencia E6; tag `mirada-empresarial` |
| El Cronista | empresarial | empresarial | media | Advertencia E6; tag `mirada-empresarial` |
| OIT | institucional | ninguna | alta | Documentación primaria cuando aplica |
| SAIJ | institucional | ninguna | alta | Documentación primaria |
| InfoLeg | institucional | ninguna | alta | Documentación primaria (Boletín Oficial) |
| ALAL | organización | a evaluar | a evaluar | Evaluar tipo y fiabilidad caso por caso |
| MATE | organización | a evaluar | a evaluar | Evaluar tipo y fiabilidad caso por caso |
| ODSA-UCA | institucional / universidad privada | interés institucional | a evaluar | Tratar como fuente con interés institucional (V8.3) |
| Cuentas X/IG de gremios (FAA, SIPREBA, ATE, UOM, UATRE) | de-parte | movimiento-obrero | media | Verificar cuenta oficial (V1.6); tag `fuente-de-parte` |
| Comunicados de organizaciones | de-parte | según organización | a evaluar | Tratar como fuente de parte |
| Business & Human Rights Resource Centre (BHRRC) | institucional | ninguna / derechos humanos | media-alta | Fuente secundaria para violencia empresarial grave y contracara. Accesible vía RSS: https://www.business-humanrights.org/en/feeds/latest-news/3/ (fetch directo 403). |

## Reglas de uso

1. **Fuente de parte:** se cita con atribución explícita y tag `fuente-de-parte`. No se usa como confirmación independiente de sí misma.
2. **Fuente empresarial:** se cita con advertencia E6 y tag `mirada-empresarial`. No se usa como fuente para relatar hechos del movimiento obrero sin contracara.
3. **Fuente institucional:** se usa para documentación primaria (OIT, SAIJ, InfoLeg) o como referencia técnica; si tiene interés institucional (universidad privada), se trata como V8.3.
4. **Fuente secundaria:** se verifica contra la fuente primaria cuando sea posible; si no, se declara el nivel de respaldo (V1.3).
5. **Redes sociales:** solo cuentas oficiales verificadas (V1.6); se guarda captura.
6. **Fiabilidad:** es orientativa; no reemplaza la verificación de cada afirmación (V8.2).
7. **Cobertura:** cada edición debe incluir al menos una noticia sobre un sector no representado por los grandes sindicatos, si hay una verificable en la ventana (V8.5).
8. **BHRRC:** en cada escaneo, leer el RSS de BHRRC y filtrar por "Argentina" y temas laborales (layoff, closure, workers, union, labour rights, dismissal, retrenchment, freedom of association). Si hay algo de Argentina en la ventana: entra seguro en la selección (prioridad E5.1, violencia empresarial grave). No se descarta por relevancia insuficiente. Si no hay nada de Argentina: se registra "BHRRC: sin entradas de Argentina en la ventana" en el checklist (Parte B). BHRRC se usa como fuente de contracara (invitación a la empresa + respuesta/no respuesta) y como fuente del hecho si cita la fuente primaria. Nivel de respaldo: medio con acceso (o documentación primaria si publica el documento legal). No cuenta como confirmación independiente si reproduce la misma denuncia que otra fuente. En la plantilla: `fuente` con `tipo: institucional`, `respaldo: medio-con-acceso`, `fuera_de_catalogo: false`.
