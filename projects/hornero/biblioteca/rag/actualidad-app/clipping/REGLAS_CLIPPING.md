# Reglas del Clipping Hornero (v2)

Esta versión integra las reglas originales con controles contra errores de compilación, síntesis y reorganización. Documentos complementarios: `PROMPT_AUDITORIA.md` y `CHECKLIST_Y_PLANTILLA.md`.

## Principios generales

1. **La línea editorial se expresa en qué hechos se destacan y qué voces se incluyen, nunca en convertir versiones en hechos.**
2. **Si no está en la fuente, no entra.** Ante la duda, se omite o se marca como no informado.
3. **Todo dato debe ser rastreable** a una fuente y a un pasaje concreto.
4. **Una nota corta y respaldada vale más que una larga con relleno.**

---

## 1. Fuente verificada obligatoria

1.1. Cada noticia tiene una **URL específica** de un artículo real. No se usan homepages ni referencias vagas ("fuente: Página/12").

1.2. **HTTP 200 no alcanza.** Además se verifica que:
- el título y el contenido de la página coinciden con lo que se resume (no es una página "no encontrado" con código 200 ni una redirección a la home);
- el artículo se pudo leer completo. Si hay paywall o lectura parcial, se resume **solo lo leído**; nunca se completa con lo que "probablemente dice";
- la fuente no es una copia de otra: se rastrea la **fuente primaria** (comunicado del sindicato, resolución, fallo, Boletín Oficial) y se cita; una nota que reproduce el mismo comunicado **no cuenta como confirmación independiente**.

1.3. Al redactar se **guarda una copia** de cada fuente en `biblioteca/rag/actualidad-app/clipping/archivo/` (texto o captura) con fecha y hora de acceso, para poder auditar qué se resumió aunque el artículo se edite o se borre.

1.4. Redes sociales: se guarda captura y enlace al posteo, y se verifica que la cuenta sea la oficial.

## 2. Fecha real del artículo

2.1. La fecha de la noticia es la **fecha de publicación del artículo fuente**, tomada del metadato (`datePublished`, `article:published_time`), no de la URL ni del texto.

2.2. Si el artículo fue actualizado, se registra también la fecha de actualización.

2.3. Se distingue siempre **fecha de publicación** de **fecha del hecho** cuando difieren, y se informa la del hecho solo si la fuente la da.

## 3. Imagen obligatoria de la fuente

3.1. Cada noticia lleva una imagen extraída de la **misma página** fuente, con URL verificada (HTTP 200).

3.2. Debe ser la imagen principal del artículo (`og:image` o equivalente), no un logo, banner o foto de archivo de otra nota.

3.3. Se conserva el **crédito/epígrafe** de la fuente. Si es de agencia o tiene derechos reservados, se revisa antes de usarla.

3.4. Si la imagen es ilustrativa y no del hecho exacto, se indica.

## 4. Redacción a partir de las fuentes

### 4.1. Dos pasos separados

1. **Extracción:** de cada fuente se obtiene una lista de hechos, versiones e interpretaciones, cada uno con su cita/pasaje y URL.
2. **Redacción:** la nota se escribe **solo** a partir de esa lista.

### 4.2. Trazabilidad

Cada cifra, fecha, nombre propio, cargo, porcentaje, lugar y cita del desarrollo queda asociado a una URL y al pasaje de donde sale (metadato interno, ver plantilla). Sin respaldo, no entra.

### 4.3. Citas textuales

- Solo van entre comillas si están copiadas **literalmente** de la fuente.
- Una paráfrasis va sin comillas y con "según...".
- Prohibido reformular una declaración y dejarla entre comillas.

### 4.4. Verbos de atribución

Se usa el verbo que corresponde a lo que la fuente hizo. No se escalan: "acusó" no pasa a "reveló", "afirmó" no pasa a "confirmó", "denunció" no pasa a "probó", "se informó" no pasa a "se comprobó".

### 4.5. Números

- No se calculan, redondean ni comparan cifras por cuenta propia (variaciones porcentuales, sumas, "casi la mitad").
- Se copia la cifra con su unidad, período y base de comparación, tal como figura.
- Si faltan unidad o período, se aclara.

### 4.6. Inferencias

No se agregan relaciones causales ("lo que provocó", "como consecuencia de", "en respuesta a") ni cronologías implícitas que las fuentes no establezcan.

### 4.7. Identidad de personas

Cada persona se identifica con nombre completo y cargo/rol la primera vez que aparece en una nota, aunque ya haya sido identificada en otra nota del mismo dossier. Cada nota debe ser comprensible por sí misma. Ejemplo: no «Rodríguez Fernández invalidó 6 artículos», sino «la jueza Liliana Rodríguez Fernández invalidó 6 artículos».

### 4.8. Medios como fuente, no como actor

Cuando el medio es un sitio de información (Chequeado, iProfesional, Infobae, Ámbito, etc.), no se lo cita como actor en el desarrollo ("Según Chequeado...", "Según Infobae..."). Se lo lista en el campo `fuente`. Solo se atribuye en el desarrollo cuando la fuente es una persona o institución que emite una opinión, declaración o dato propio (un sindicato, un juez, la CGT, la UIA, etc.).

### 4.9. Términos y metáforas: explicar lo que no es evidente

Cuando se nombra una categoría, una metáfora o un término técnico que el lector no especializado puede no entender, se lo explica mínimamente en la misma oración. Ejemplo: no «en rechazo al DNU y la ley ómnibus», sino «en rechazo al DNU y a la ley ómnibus (un proyecto que agrupaba cientos de reformas en un solo texto)». La explicación va entre paréntesis o coma, sin ampliar la nota.

### 4.10. Universidad Austral: solo para posiciones empresariales

La Universidad Austral refleja posiciones del sector empresarial. No se la usa como fuente para relatar hechos del movimiento obrero (paros, medidas de fuerza, organización sindical). Sí se la puede citar cuando su perspectiva empresarial es relevante (informes de impacto económico, posición del sector, datos de productividad).

### 4.11. Contexto de la noticia

Toda nota establece en las primeras líneas un marco mínimo para que el lector entienda de qué se habla, especialmente cuando la noticia es parte de un proceso más amplio. El DNU 70/2023 no era solo laboral: era un paquete de más de 300 artículos que reformaba alquileres, comercio, empresas estatales y la legislación laboral. La Ley Bases no era solo laboral: era una ley de bases de sostenimiento del modelo económico. Lo laboral es una parte dentro de un todo más grande, y el lector necesita saberlo. Regla: si la noticia es un capítulo de algo más amplio, las primeras líneas lo dicen.

### 4.12. Contexto de la noticia

Toda nota establece en las primeras líneas un marco mínimo para que el lector entienda de qué se habla, especialmente cuando la noticia es parte de un proceso más amplio. El DNU 70/2023 no era solo laboral: era un paquete de más de 300 artículos que reformaba alquileres, comercio, empresas estatales y la legislación laboral. La Ley Bases no era solo laboral: era una ley de bases de sostenimiento del modelo económico. Lo laboral es una parte dentro de un todo más grande, y el lector necesita saberlo. Regla: si la noticia es un capítulo de algo más amplio, las primeras líneas lo dicen.

### 4.13. Sin adelantos: cada nota cubre hasta su fecha

Cada nota relata lo que ocurrió hasta ese momento, sin narrar eventos posteriores. Si la Cámara amplió un fallo seis días después, eso va en la nota correspondiente a esa fecha, no como adelanto en la nota anterior. Se puede agregar una referencia de navegación («ver nota 15»), pero sin describir qué pasó después.

### 4.14. Contexto propio

Todo lo que no está en las fuentes y se agrega para contextualizar se marca **"Nota editorial:"**, separado del cuerpo y con la mínima extensión posible. No puede contener datos nuevos no verificados.

## 5. Combinar varias fuentes

5.1. Se pueden combinar 2-3 fuentes sobre el mismo tema, con estas reglas:
- Si coinciden, se puede usar sin atribuir a una en particular.
- Si una aporta un dato que la otra no tiene, se atribuye ("Según InfoGremiales...").
- Si se contradicen, se explicitan ambas versiones con su atribución, sin elegir ni promediar.
- Cada fuente usada aparece en el campo `fuente` con su URL verificada.

5.2. **Antes de fusionar, confirmar que es el mismo hecho:** mismo quién, qué, cuándo y dónde (empresa, planta, fecha, cantidad). Si hay dudas, se tratan como hechos distintos o se deja la discrepancia a la vista.

5.3. Un dato que aparece en una sola fuente se presenta como tal ("según [fuente]"), aunque suene verosímil.

## 6. Hechos vs. versiones

### 6.1. Tres capas

Toda nota separa, de modo que el lector las distinga sin esfuerzo:

1. **Hecho verificable:** lo que ocurrió y puede comprobarse con un documento o con más de una fuente independiente (un decreto publicado, una resolución, un fallo, un paro que las fuentes describen como efectivamente realizado).
2. **Versión de una parte:** lo que un actor dice que ocurrió (sindicato, empresa, Gobierno, cámara). Siempre atribuida.
3. **Interpretación:** lo que alguien dice que significa (el sindicato lo lee como ajuste, el Gobierno como extorsión). Siempre atribuida y nunca presentada como dato.

### 6.2. Medidas de fuerza: estados que no se mezclan

Cada nota declara en qué estado está la medida según las fuentes:

| Estado | Qué se puede afirmar | Verbos permitidos |
|---|---|---|
| **Anunciada / convocada** | Que un gremio la anunció, para cuándo y con qué reclamo | "anunció", "convocó", "resolvió convocar", "amenazó con" |
| **Confirmada** | Que sigue en pie tras una instancia (plenario, asamblea, fracaso de negociación) | "ratificó", "confirmó" |
| **Con intervención estatal** | Que hay conciliación obligatoria, intimación o declaración de ilegalidad, con organismo, instrumento y fecha | "dictó", "intimó", "declaró" |
| **Suspendida / levantada** | Quién la levantó y por qué, según quién | "suspendió", "levantó", "postergó" |
| **En curso / realizada** | Solo si la fuente lo reporta en pasado o presente verificable | "se realizó", "comenzó", "se cumple" |

Reglas derivadas:
- **Anunciado no es realizado.** Una nota sobre un paro convocado nunca usa pasado para el paro ni describe sus efectos como hechos.
- **Tiempo verbal según el estado:** futuro o condicional para lo anunciado; pasado solo para lo ocurrido.
- **Revalidar el estado el día de la aprobación** e indicar "estado al [fecha y hora]". Una medida puede haberse levantado, suspendido o judicializado entre la redacción y la publicación.
- **Datos mínimos de toda medida:** quién la convoca (central, federación, seccional), a quién alcanza, fecha, horario, duración, lugar y reclamo. Si falta alguno, se omite o se aclara que no se informó.

### 6.3. Adhesión e impacto: siempre atribuidos

- Nunca "el paro fue total", "acatamiento masivo" o "servicio paralizado" como voz propia. Se escribe "según el sindicato, la adhesión alcanzó el 90%"; "la empresa informó que se cumplió el 60% de los servicios".
- Cifras distintas: se muestran todas con su atribución; no se promedia ni se elige.
- Si hay una sola versión (por ejemplo, el comunicado del gremio), se dice "según el comunicado del gremio" y se aclara que no se halló otra versión.
- Las descripciones de impacto ("trenes sin circular", "guardias mínimas") van atribuidas o respaldadas por una fuente que lo constate directamente, no inferidas del anuncio.

### 6.4. Legalidad y sanciones

"El paro es ilegal", "se descontarán los días", "la medida está amparada por la ley" son valoraciones de una parte hasta que exista un acto formal:
- Declaración del Ministro o de la Secretaría de Trabajo: versión del Gobierno.
- Resolución, fallo o decreto: hecho; se cita instrumento, organismo y fecha (con enlace al Boletín Oficial cuando exista).
- Los argumentos del sindicato ("viola la libertad sindical", "lockout encubierto") son su lectura y se identifican como tales.

### 6.5. Cadena judicial: trazar el recorrido de las presentaciones

Cuando hay múltiples presentaciones judiciales sobre un mismo tema (amparos de distintos actores, apelaciones, cautelares, sentencias de fondo), cada nota debe aclarar:

1. **Quién presentó** (CGT, CTA, APA, etc.) y **ante qué juzgado/cámara**.
2. **Qué resolvió** ese tribunal y **en qué instancia** (primera instancia, cámara, Corte).
3. **Cómo se vincula** con las otras presentaciones: ¿es un recurso de apelación contra un fallo anterior? ¿es un amparo independiente que sigue un camino paralelo? ¿se acumularon?

El lector debe poder reconstruir el mapa judicial sin leer otras notas. Cuando la nota anterior del dossier ya cubrió un fallo relacionado, se referencia brevemente ("tres días después, la Cámara amplió ese fallo —ver nota 15—"), pero la nota sigue siendo comprensible por sí misma.

### 6.5.1. Jerarquía judicial: no confundir niveles

Las decisiones judiciales tienen jerarquías distintas que el clipping debe distinguir rigurosamente:

| Tipo | Qué es | Ejemplo de formulación correcta |
|---|---|---|
| **Cautelar** | Suspensión provisional, no resuelve el fondo | «El juez suspendió cautelarmente... mientras se resuelve el fondo» |
| **Sentencia de primera instancia** | Resolución de un juzgado, apelable | «La jueza declaró inválidos... ambas partes apelaron» |
| **Sentencia de Cámara** | Resolución de cámara de apelaciones | «La Cámara declaró inconstitucional...» |
| **Decisión procesal de la Corte** | Rechazo de recursos, sin resolver el fondo | «La Corte rechazó el per saltum... no resolvió la constitucionalidad» |
| **Sentencia de la Corte** | Resolución de fondo del máximo tribunal | «La Corte resolvió que...» |
| **Dictamen del procurador** | Opinión jurídica no vinculante | «El procurador dictaminó que... no es una sentencia de la Corte» |

Prohibido:
- Decir «la Corte declaró inconstitucional» cuando fue la Cámara del Trabajo.
- Decir «la reforma fue ratificada» cuando una cautelar fue levantada sin resolver el fondo.
- Decir «la cautelar se mantiene hasta hoy» sin verificar si hubo cambios posteriores.
- Confundir sanción de una norma, su vigencia, su suspensión cautelar y su declaración de inconstitucionalidad.

### 6.6. Estructura de la nota sobre medidas de fuerza

1. Qué pasó / qué se anunció (hechos, con estado y fecha).
2. Qué reclama y qué dice el sindicato (versión gremial, con fuente de parte indicada).
3. Qué responde la empresa o el Gobierno (o "se buscó respuesta y no se halló").
4. Qué dice la normativa o la autoridad (solo actos formales).
5. Nota editorial, si hace falta, claramente separada.

### 6.6. Ejemplos

| Mal | Bien |
|---|---|
| "El paro paralizó el transporte y tuvo un acatamiento del 95%." | "El gremio informó una adhesión del 95%. La empresa sostuvo que prestó el 70% de los servicios." |
| "La medida es ilegal." | "El Ministerio de Capital Humano sostuvo que la medida es ilegal. El sindicato la considera un ejercicio legítimo del derecho de huelga." |
| "Los trabajadores harán un paro por el ajuste." | "El sindicato anunció un paro de 24 horas para el jueves. En su comunicado atribuye la medida a los despidos y a la falta de paritarias." |
| "El Gobierno extorsiona al gremio." | "Según el gremio, el Gobierno busca disciplinar a los trabajadores." |

## 7. Contracara y acusaciones

7.1. **Toda nota con acusaciones** (a empresas, al Gobierno o a gremios) incluye la respuesta de la parte señalada, o aclara "se buscó respuesta y no se halló" / "no respondió a la consulta". No solo en corrupción sindical.

7.2. En acusaciones a personas o empresas con nombre y apellido se distingue **denuncia / imputación / procesamiento / condena** y se usa atribución clara o condicional para lo no comprobado.

7.3. Violencia empresarial: se describen los hechos según las fuentes (denuncia, parte policial, fallo), sin calificar jurídicamente ("lockout", "persecución") como voz propia salvo que exista un acto formal.

## 8. Título con orientación crítica

8.1. Los títulos NO reproducen el mensaje oficialista ni empresarial y tienen orientación crítica a favor del movimiento obrero.

**Test:** ¿este título podría haberlo escrito el ministro de Economía? Si sí, reescribir.

**Excepción:** cuando la noticia es una conquista del movimiento obrero (un paro que frenó una medida, un fallo favorable), el título puede ser directo y positivo.

8.2. **La crítica se construye eligiendo qué hecho destacar** (el despido, la cifra, la denuncia), no agregando calificaciones que la fuente no hace. El título debe poder verificarse contra el cuerpo de la nota.

8.3. Si el título incluye una cifra de adhesión, una calificación o una acusación, lleva atribución ("según el gremio") o se elimina.

8.4. Para medidas anunciadas, el título usa verbo de anuncio, no de resultado.

## 9. Tipo de pieza y tags

9.1. Toda nota se marca con un **tipo de pieza**: `informativa`, `denuncia-comunicado` (resumen de lo dicho por una parte) o `analisis` (con perspectiva explícita).

9.2. Tags de posición editorial: `posicion-movimiento-obrero`, `posicion-empresarial`, `posicion-judicial`, `posicion-debate`.

9.3. **Criterio de asignación:** el tag de posición refleja **desde dónde habla la fuente principal** de la nota, no la opinión de quien edita. Si la nota combina voces de distintos sectores y no hay una predominante, `posicion-debate`.

9.4. Fuente de parte (sindicato, organización, partido): se agrega la etiqueta `fuente-de-parte` y una frase visible ("Fuente de parte: comunicado de [gremio]").

## 10. Prioridad temática

Orden de prioridad para seleccionar noticias:

1. Violencia empresarial
2. Despidos, cierres, lockout
3. Organización gremial
4. Memoria, Verdad y Justicia
5. Derechos laborales
6. Salud pública
7. Ciencia
8. Corrupción sindical (bajo ranking, tratamiento condicionado, nunca como apertura)

**Corrupción sindical, reglas específicas:**
- No presentar como hechos comprobados lo que son acusaciones.
- Buscar la otra cara: declaraciones de la parte acusada, comunicados del sindicato.
- Contextualizar las peleas políticas por la caja sindical.
- Si no hay contracara posible, evaluar si incluir o dejar fuera.
- Nunca como tema de apertura.

## 11. Mirada empresarial: advertencia editorial

Cuando una nota se basa en fuentes vinculadas a intereses empresariales (estudios jurídicos empresariales, cámaras, medios empresariales), incluir:

> «Este análisis refleja la perspectiva de [fuente], vinculada a los intereses empresariales.»

Tag obligatorio: `mirada-empresarial`.

## 12. Diversidad y fiabilidad de fuentes

12.1. No depender de un solo sitio. Catálogo en `biblioteca/rag/actualidad-app/clipping/SOURCES_CATALOG.md`.

12.2. El catálogo registra para cada fuente: **tipo** (primaria, secundaria, de parte, empresarial, institucional) y **nivel de fiabilidad**. La IA los usa para decidir cuánta confianza dar a cada dato y qué advertencia agregar.

12.3. Fuentes actuales:
- **Gremiales:** InfoGremiales, MundoGremial, Sonido Gremial
- **Prensa crítica:** Página/12, Tiempo Argentino, La Izquierda Diario
- **Empresariales (con advertencia):** Ámbito Financiero, La Nación, El Cronista
- **Institucionales:** OIT, SAIJ, InfoLeg
- **Organizaciones:** ALAL, MATE, ODSA-UCA
- **Redes sociales:** cuentas X/IG de gremios (FAA, SIPREBA, ATE, UOM, UATRE)

## 13. Formato

- 10-12 noticias por edición.
- Bajada: ~3 líneas.
- Desarrollo: **hasta ~400 palabras**. Si las fuentes solo alcanzan para menos, la nota es más corta. **Nunca se rellena** con generalidades o contexto no verificado. Si no alcanza para una nota respaldada, se descarta.
- Fuente visible con link (todas las usadas).
- Tipo de pieza y tags visibles.
- Frecuencia: **bisemanal** (2 ediciones por semana).

## 14. Ventana, duplicados y vigencia

14.1. Cada edición define su **ventana de fechas**. Se descartan notas fuera de ella.

14.2. La misma noticia no reaparece en ediciones consecutivas sin un dato nuevo; si reaparece, se indica qué cambió.

14.3. Se revalida el estado de cada noticia en curso (medidas de fuerza, conflictos, causas judiciales) antes de la aprobación.

## 15. Datos personales y riesgo legal

15.1. Nombres de trabajadores (despedidos, víctimas, afiliados) solo si la fuente es pública y hay motivo informativo.

15.2. Errores en notas con acusaciones nominales tienen riesgo legal (calumnias e injurias): se aplica la regla 7.2 sin excepciones.

## 16. Correcciones

Si se detecta un error después de publicar: corrección **visible y fechada** en la nota; no se edita en silencio. Se registra qué regla falló para ajustarla.

## 17. Auditoría y aprobación

17.1. **Segundo pase de auditoría** con un prompt distinto del de redacción (ver `PROMPT_AUDITORIA.md`): compara cada oración con las fuentes y marca lo no respaldado. Las oraciones marcadas no entran a la edición.

17.2. El clipping se muestra al usuario para aprobación **antes** de commitear y pushear, junto con el resultado de la auditoría y el checklist (ver `CHECKLIST_Y_PLANTILLA.md`). No se commitea sin revisión.

17.3. **Control periódico:** cada tanto se auditan 3-4 notas ya publicadas de punta a punta contra las fuentes originales para medir qué errores llegan hasta el final y qué regla falta.

## 18. Flujo de producción

1. Claude escanea fuentes del catálogo dentro de la ventana de la edición.
2. Identifica las 10-12 noticias laborales más relevantes según la prioridad temática.
3. Por cada noticia: verifica fuentes (URL, contenido, fecha, imagen), guarda copias y **extrae** hechos/versiones/interpretaciones con cita.
4. Redacta solo a partir de la extracción, con título, bajada, tipo de pieza y tags.
5. Corre el segundo pase de auditoría y corrige o descarta lo no respaldado.
6. Revalida el estado de las medidas de fuerza y conflictos en curso.
7. Muestra al usuario las notas con el checklist y el resultado de auditoría.
8. El usuario aprueba o pide cambios.
9. Commit + push.

## 19. Revisión de sintaxis y gramática

Antes de mostrar al usuario, se revisa cada nota para:
- Mayúscula después de punto (incluido al eliminar una atribución intermedia como "Según [medio],").
- Concordancia de número y género.
- Palabras duplicadas ("la jueza la jueza", "de de").
- Puntuación: sin " », .", sin espacio antes de punto, sin coma antes de punto.
- Artículos y preposiciones correctas ("del asumir" → "de asumir").
- Oraciones completas: si al quitar una atribución queda un fragmento inconexo, reescribir la oración completa.

## 20. Respuestas del asistente (consultas, no clipping)

Cada respuesta sustantiva a una consulta cita la fuente y, si es posible, la página o sección del artículo. Esta regla es independiente de las notas del clipping, que siguen las reglas 1-18.
