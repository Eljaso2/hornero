# Auditoría Clipping N°15 — Redacción
## Fecha y hora: 2026-12-23 12:00
## Auditor: segunda instancia (post-verificación)

---

## 1. Resumen

| Métrica | Cantidad |
|---------|----------|
| Notas auditadas | 12 |
| Afirmaciones auditadas | ~185 |
| OK | ~148 |
| NO RESPALDADA | 4 |
| SOBREAFIRMADA | 2 |
| SIN ATRIBUCIÓN / VERSION DE PARTE COMO HECHO | 6 |
| CITA NO LITERAL (sospechada) | 2 |
| ERROR DE SINTAXIS | 2 |
| ADELANTO (V2.4) | 1 |
| NOTA EDITORIAL CON DATOS NUEVOS | 1 |
| Problemas de nivel nota | 8 |
| Datos faltantes | 5 |

**Recomendación: APTA CON CAMBIOS**

---

## 2. Tabla de afirmaciones con hallazgos

Solo se listan las afirmaciones con veredicto distinto de OK.

### NOTA 1 (FATE)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 1.1 | "más de 2.000 puestos directos en la única fábrica de neumáticos para camiones y ómnibus del país" | hecho | InfoGremiales (reproduce SUTNA): "más de 2.000 puestos… única fabricante" | Sí en trazabilidad, NO en cuerpo | **VERSION DE PARTE COMO HECHO** | ATRIBUIR: "según SUTNA, más de 2.000 puestos directos en la que es la única fábrica…" |
| 1.2 | "el juez adoptó la posición del fiscal Fuenzalida y la patronal" | versión/interpretación | InfoGremiales (2da fuente): el juez elevó a juicio = adoptó posición fiscalía. "Y la patronal" no está explícito en la fuente; es inferencia | Parcial | **INFERENCIA** | REFORMULAR: "el juez adoptó la posición del fiscal Fuenzalida" (eliminar "y la patronal" o atribuir) |

### NOTA 2 (Electrolux)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 2.1 | "horario具体" en datos_omitidos | — | — | — | **ERROR DE SINTAXIS** | ELIMINAR: reemplazar por "" o "horario exacto" |

### NOTA 5 (Stellantis)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 5.1 | Imagen URL: mirgor-suma-una-nueva-operacion…avif — es imagen de Mirgor, no de Stellantis | — | La imagen no corresponde al hecho ni a la empresa de la nota | — | **ERROR DE SINTAXIS / V3.2** | ELIMINAR la URL de imagen. Marcar `url: ""`, `ilustrativa: true`, `omitida_motivo: "No se encontró imagen de Stellantis Argentina verificada HTTP 200; la imagen de Mirgor es de otra empresa"` |
| 5.2 | "Brasil representa el 65% del volumen regional" | hecho | InfoGremiales reproduce Zola/Exame: "Brasil representa el 65% del volumen" | No en cuerpo | **SIN ATRIBUCIÓN** | ATRIBUIR: "Según Zola, Brasil representa el 65%…" |

### NOTA 6 (E11)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 6.1 | fuente URL: "múltiples InfoGremiales — ver extracción" | — | No es URL específica (V1.1) | — | **NO RESPALDADA** (violación V1.1) | REFORMULAR: listar cada URL individualmente o al menos referenciar la extracción con links específicos |
| 6.2 | "Infobae confirmó que Justicia rechazó pedido de quiebra el 12/10" | hecho | Infobae 12/10 — fuera de ventana | No | **ADELANTO (V2.4)** | ELIMINAR la referencia al 12/10. Dejar: "(*InfoGremiales*, 3/10)" |
| 6.3 | "A nivel nacional se destruyeron más de 28.000 empleos formales desde diciembre de 2023" dentro del párrafo TDF textil | hecho | InfoGremiales 6/10: la cifra es nacional, no TDF específico | Sí, pero engañoso por ubicación | **SOBREAFIRMADA** | REFORMULAR: separar la cifra nacional del párrafo TDF. "A nivel nacional, se destruyeron más de 28.000 empleos formales…" como oración independiente |
| 6.4 | "9 cierres de empresas manufactureras por día" en cuerpo sin caveat | hecho | DataGremial vía RSS; nota_editorial aclara que es proyección | Parcial (caveat solo en nota editorial) | **VERSION DE PARTE COMO HECHO** | REFORMULAR en cuerpo: "Se proyectan 9 cierres diarios (dato proyectado, no de registros oficiales), según *DataGremial*" — ya tiene aclaración pero en nota editorial, no en cuerpo |

### NOTA 8 (Universidad)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 8.1 | "Senado: 58 a favor, 7 en contra" | hecho | No se encuentra en la fuente InfoGremiales 30/9 (solo dice "insistió con dos tercios") | No | **NO RESPALDADA** | ATRIBUIR si está en otra fuente, o REFORMULAR: "insistida con dos tercios en ambas cámaras" (eliminar cifra específica si no se respalda) |
| 8.2 | "La brecha salarial acumulada ronda el 31-32%" | hecho | Cálculo: 33,4% - 3% = 30,4% (no 31-32%). No coincide con cálculo propio ni con cifra explícita de la fuente | No | **CIFRA ALTERADA / INFERENCIA** | ELIMINAR si no hay fuente que la respalde; o ATRIBUIR si viene de la fuente. Si es cálculo propio, viola V4.5 |

### NOTA 9 (Dos presos)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 9.1 | "acusados de arrojar cócteles Molotov" | hecho | Canal Abierto/Lavaca usan "cócteles Molotov" o "molotov"? Si la fuente dice "material incendiario", "cócteles Molotov" es SOBREAFIRMADA | Revisar | **SOBREAFIRMADA** (condicional: verificar si la fuente usa "Molotov" literalmente) | Si la fuente dice "material incendiario": REFORMULAR "acusados de tenencia de material incendiario" (cargos textuales). Si dice "Molotov": OK |
| 9.2 | fecha_publicacion: "2026-10-00" en fuente Lavaca | — | Typo | — | **ERROR DE SINTAXIS** | CORREGIR: "2026-10-05" o fecha real de publicación de Lavaca |

### NOTA 11 (FAL)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 11.1 | "Se descuenta de las contribuciones patronales existentes (SIPA, PAMI, Fondo Nacional de Empleo, Régimen de Asignaciones Familiares)" | hecho | El texto completo de la RG 5907 NO fue accesible (lectura_completa: false). ¿Los RSS de El Cronista/Ámbito detallan los 4 componentes? | No verificado | **CITA NO LITERAL (sospechada)** | Si los RSS solo mencionan "contribuciones patronales" sin los 4 componentes: REFORMULAR eliminando la lista entre paréntesis |
| 11.2 | "Si el monto del FAL excede las contribuciones disponibles, 'no habrá saldos trasladables para descontar en períodos posteriores'" | hecho | Cita entre comillas de RG no accesible completo | No verificado | **CITA NO LITERAL (sospechada)** | Si no se puede verificar literalidad: quitar comillas y reformular como paráfrasis: "Si el monto del FAL excede las contribuciones disponibles, no se pueden trasladar saldos a períodos posteriores" |

### NOTA 12 (E11 ajuste)

| # | Afirmación | Capa | Respaldo | Atribución | Veredicto | Acción |
|---|-----------|------|----------|------------|-----------|--------|
| 12.1 | "La DNV fue disuelta por el decreto 461/2025, pero la Justicia suspendió esa decisión" | hecho | ¿Está en las fuentes InfoGremiales 5-8/10? Si no, es dato no respaldado | No | **NO RESPALDADA** | ATRIBUIR si está en fuente, o ELIMINAR y mover a nota_editorial como contexto |
| 12.2 | "El contexto es el traspaso de rutas a provincias y la concesión por peaje de más de 9.000 km" | hecho/contexto | ¿Está en las fuentes? La cifra de 9.000 km es específica | No | **NO RESPALDADA** | ATRIBUIR si está en fuente, o ELIMINAR la cifra y reformular: "en un contexto de traspaso de rutas a provincias" |
| 12.3 | "Los principales perjudicados son afiliados de ATE, especialmente delegados" | interpretación | ATE lo denuncia, pero "los principales perjudicados son afiliados de ATE" es una inferencia: ¿cómo se sabe que son los principales? | Parcial | **VERSION DE PARTE COMO HECHO** | REFORMULAR: "ATE denuncia que los principales perjudicados son afiliados del gremio, especialmente delegados" |

---

## 3. Problemas de nivel nota

| # | Nota | Problema | Detalle |
|---|------|----------|---------|
| N1 | Nota 1 | estado_medida dudoso | "ratificada" no describe bien la ocupación de 7 meses. La ocupación sigue "realizada"; lo que se ratificó judicialmente es la suspensión del desalojo. Sugerencia: `estado_medida: realizada` |
| N2 | Nota 5 | Imagen de empresa equivocada | La imagen usada es de Mirgor, no de Stellantis. Incluso como ilustrativa, usar la imagen de otra empresa es confuso. Debe eliminarse y declarar sin imagen. |
| N3 | Nota 6 | E11 contracara "no-corresponde" | Para tipo_pieza: informativa, V7.1 exige contracara obligatoria o aclaración V7.1.1. "No corresponde" no es un estado válido según la plantilla. Sugerencia: marcar como `incluida` (las contracaras empresariales están en los párrafos de cada caso, ej. Carrizo en GTA) o `no-se-hallo` con fórmula V7.1.1 para los casos sin respuesta empresarial. |
| N4 | Nota 8 | Ley 27.795 sin número en cuerpo | El cuerpo dice "la ley" y "Ley 27.795" solo aparece en medida_fuerza.reclamo. El número debe aparecer en el desarrollo la primera vez. |
| N5 | Nota 8 | Secuencia normativa incompleta | El desarrollo menciona sanción → veto → insistencia → promulgación → DNU 759/2025 (suspende), pero el campo `norma.estado: promulgada` no refleja que fue suspendida por DNU. Sugerencia: `estado: vigente-suspendida` o nota aclaratoria. |
| N6 | Nota 11 | lectura_completa: false sin caveats en cuerpo | Varias afirmaciones normativas detalladas (4 componentes, "no habrá saldos trasladables") dependen de un texto no leído completo. El cuerpo no lo advierte. Solo nota_editorial lo hace parcialmente. |
| N7 | Nota 9 | Cita en otro idioma sin "traducción propia" | Las palabras de Zola (Nota 5) vienen del portugués vía *Exame* y se presentan en español sin indicar "traducción propia" (V1.7). La fuente InfoGremiales ya las tradujo, pero debería indicarse que la traducción es de InfoGremiales o del redactor. |
| N8 | Nota 7 | Nota editorial con dato nuevo | "La industria manufacturera produce un 3,2% menos que hace un año, según *En Orsai* (vía RSS)" — contiene un dato estadístico no presente en el cuerpo. V4.9 dice nota editorial "no puede contener datos nuevos no verificados". El dato está verificado (vía RSS), pero es un dato NUEVO que no está en el cuerpo. Si se quiere incluir, debe ir en el cuerpo con atribución, no en nota editorial. **NOTA EDITORIAL CON DATOS NUEVOS** |

---

## 4. Datos faltantes que habría que buscar

| # | Dato | Nota | Motivo |
|---|------|------|--------|
| D1 | Cifra exacta del Senado (58/7) para Ley 27.795 | 8 | Si no se puede verificar, eliminar del cuerpo |
| D2 | Fuente de "brecha salarial 31-32%" | 8 | Si no aparece en la fuente, es cálculo propio (V4.5) y debe eliminarse |
| D3 | Verificar si Canal Abierto/Lavaca usan "Molotov" literalmente | 9 | Determina si la afirmación es SOBREAFIRMADA o OK |
| D4 | Texto completo RG 5907 para verificar detalles de componentes y cita literal | 11 | Confirmar alícuotas, componentes y "no habrá saldos trasladables" |
| D5 | Fuente de "9.000 km" en concesión por peaje Vialidad | 12 | Si no está en InfoGremiales, eliminar |

---

## 5. Versiones de parte presentadas como hechos (para decisión del editor)

| # | Nota | Párrafo | Frase | Capa real | Acción sugerida |
|---|------|---------|-------|-----------|-----------------|
| VP1 | 1 | 1 | "más de 2.000 puestos directos en la única fábrica de neumáticos para camiones y ómnibus del país" | versión de SUTNA | ATRIBUIR: "según SUTNA, más de 2.000 puestos…" |
| VP2 | 6 | Tres cifras | "Se proyectan 9 cierres de empresas manufactureras por día" | versión de DataGremial (proyección, no dato duro) | Ya tiene caveat en nota editorial; agregar en cuerpo: "según una proyección de *DataGremial*" |
| VP3 | 12 | Recorte SENAF | "Los principales perjudicados son afiliados de ATE, especialmente delegados" | versión de ATE | ATRIBUIR: "ATE denuncia que los principales perjudicados son…" |

---

## Veredicto por nota

| Nota | Veredicto |
|------|-----------|
| 1 FATE | APTA CON CAMBIOS (2 hallazgos) |
| 2 Electrolux | APTA CON CAMBIOS (1 typo) |
| 3 GTA | APTA |
| 4 Mirgor | APTA |
| 5 Stellantis | APTA CON CAMBIOS (imagen + atribución) |
| 6 E11 cierres | APTA CON CAMBIOS (adelanto, V1.1, VP) |
| 7 CGT | APTA CON CAMBIOS (nota editorial con dato) |
| 8 Universidad | APTA CON CAMBIOS (cifras no respaldadas) |
| 9 Dos presos | APTA CON CAMBIOS (Molotov? + typo fecha) |
| 10 Sturzenegger | APTA |
| 11 FAL | APTA CON CAMBIOS (lectura incompleta, citas sospechadas) |
| 12 E11 ajuste | APTA CON CAMBIOS (3 datos no respaldados) |

**Recomendación general: APTA CON CAMBIOS** — los hallazgos son corregibles sin rehacer notas. Ningún hallazgo es de gravedad tal que requiera descartar una nota.
