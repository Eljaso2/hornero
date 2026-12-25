# Reglas del Clipping Hornero (v3 — 2026-12-21)

Esta versión integra la v2 con las correcciones de coherencia entre documentos y las reglas faltantes detectadas en la revisión conjunta. Documentos complementarios: `prompt-auditoria-clipping-hornero-v2-2026-12-21.md` y `checklist-plantilla-clipping-hornero-v2-2026-12-21.md`.

## Organización del documento

Las reglas se agrupan en tres niveles, con prefijo en la numeración:

- **V (Verificación)**: fuentes, fechas, documentos, trazabilidad, hechos y versiones. **No admiten excepción editorial.**
- **E (Editorial)**: prioridades temáticas, orientación crítica, títulos, selección de voces y extensión. **Se subordinan a V.**
- **P (Producción y control)**: extracción, redacción, auditoría, aprobación, correcciones y publicación.

Cuando una regla E entre en conflicto con una V, prevalece V. Cuando una regla P entre en conflicto con una V, prevalece V.

## Principios generales

1. **La línea editorial se expresa en qué hechos se destacan y qué voces se incluyen, nunca en convertir versiones en hechos.**
2. **Si no está en la fuente, no entra.** Ante la duda, se omite o se marca como no informado.
3. **Todo dato debe ser rastreable** a una fuente y a un pasaje concreto.
4. **Una nota corta y respaldada vale más que una larga con relleno.**
5. **La línea editorial no exime de informar hechos que perjudican a una organización gremial.** Se informan con la misma exigencia de verificación y contracara, y se ubican según su relevancia, no según su conveniencia.

---

# Nivel V — Verificación

## V1. Fuente verificada obligatoria

V1.1. Cada noticia tiene una **URL específica** de un artículo real. No se usan homepages ni referencias vagas ("fuente: Página/12").

V1.2. **HTTP 200 no alcanza.** Además se verifica que:
- el título y el contenido de la página coinciden con lo que se resume (no es una página "no encontrado" con código 200 ni una redirección a la home);
- el artículo se pudo leer completo. Si hay paywall o lectura parcial, se resume **solo lo leído**; nunca se completa con lo que "probablemente dice";
- la fuente no es una copia de otra: se rastrea la **fuente primaria** (comunicado del sindicato, resolución, fallo, Boletín Oficial) y se cita; una nota que reproduce el mismo comunicado **no cuenta como confirmación independiente**.

V1.3. **Niveles de respaldo.** Cuando no se consigue la fuente primaria, se deja constancia y se distingue:
- **documentación primaria**: se accedió al documento (decreto, fallo, resolución, comunicado oficial);
- **medio con acceso**: un medio publicó el contenido de la documentación primaria, pero esta no es accesible;
- **declaración de parte**: la información se basa exclusivamente en lo que una parte dice;
- **no verificable**: información relevante por su origen pero sin respaldo documental (rumor, filtración). No entra al cuerpo salvo como "no confirmado" con atribución explícita y, si es posible, con la aclaración de que no se pudo verificar.

V1.4. **Autenticidad.** Un documento primario puede bastar para acreditar un hecho, pero si su autenticidad está en duda (copia sin cadena de custodia, PDF sin metadatos, comunicado sin firma), se trata como versión de parte.

V1.5. Al redactar se **guarda una copia** de cada fuente en `biblioteca/rag/actualidad-app/clipping/archivo/` (texto o captura) con fecha y hora de acceso, para poder auditar qué se resumió aunque el artículo se edite o se borre. Si la conservación íntegra no está permitida por derechos de autor o condiciones de acceso, se guardan URL, metadatos, pasajes utilizados y citas pertinentes, y se registra la fecha de acceso. La copia íntegra, si existe, es de uso interno y no accesible públicamente.

V1.6. Redes sociales: se guarda captura y enlace al posteo, y se verifica que la cuenta sea la oficial. Las redes sociales de gremios son **fuente de parte** y se tratan como tales.

V1.7. **Fuentes en otro idioma.** Las citas textuales en otro idioma se traducen y se indica "traducción propia"; si la traducción es de una fuente oficial, se cita la versión oficial. La paráfrasis en otro idioma se traduce y se atribuye igual que en español.

## V2. Fecha real del artículo

V2.1. La fecha de la noticia es la **fecha de publicación del artículo fuente**, tomada del metadato (`datePublished`, `article:published_time`), no de la URL ni del texto.

V2.2. Si el artículo fue actualizado, se registra también la fecha de actualización.

V2.3. Se distingue siempre **fecha de publicación** de **fecha del hecho** cuando difieren, y se informa la del hecho solo si la fuente la da.

V2.4. **Sin adelantos.** Cada nota relata lo que ocurrió hasta ese momento, sin narrar eventos posteriores. Si la Cámara amplió un fallo seis días después, eso va en la nota correspondiente a esa fecha, no como adelanto en la nota anterior. Se puede agregar una referencia de navegación («ver nota 15»), pero sin describir qué pasó después.

V2.5. **No corregir retrospectivamente.** Tampoco se puede usar una información posterior para corregir el estado de conocimiento de una nota anterior. Si una medida fue convocada y luego suspendida, la noticia de la convocatoria describe lo que se sabía en ese momento; la suspensión corresponde a la entrada posterior. Tampoco se puede usar una información posterior para omitir un dato que en su momento era relevante: la nota refleja el estado de conocimiento de la fecha, no el estado final.

## V3. Imagen de la fuente

V3.1. Cada noticia lleva una imagen extraída de la **misma página** fuente, con URL verificada (HTTP 200), **salvo que no haya imagen adecuada o no se pueda establecer su procedencia y condiciones de uso**. En ese caso, la noticia se publica sin imagen y se indica el motivo. Es preferible publicar sin imagen a usar una fotografía genérica o una imagen cuyo crédito y origen no estén claros.

V3.2. Debe ser la imagen principal del artículo (`og:image` o equivalente), no un logo, banner o foto de archivo de otra nota.

V3.3. Se conserva el **crédito/epígrafe** de la fuente. Si es de agencia o tiene derechos reservados, se revisa antes de usarla. HTTP 200 no significa que la imagen pueda reutilizarse libremente.

V3.4. Si la imagen es ilustrativa y no del hecho exacto, se indica en el epígrafe y se explicita que no corresponde al hecho.

V3.5. **Imágenes de trabajadores identificables en conflicto.** No se publican imágenes que permitan identificar a trabajadores en conflicto (piquetes, despidos, represión) sin su consentimiento o sin que la imagen ya sea pública y de interés informativo. Si se usan, se evalúa el riesgo de represalia y se registra la evaluación.

## V4. Redacción a partir de las fuentes

### V4.1. Dos pasos separados

1. **Extracción:** de cada fuente se obtiene una lista de hechos, versiones e interpretaciones, cada uno con su cita/pasaje y URL.
2. **Redacción:** la nota se escribe **solo** a partir de esa lista.

### V4.2. Trazabilidad

Cada cifra, fecha, nombre propio, cargo, porcentaje, lugar y cita del desarrollo queda asociado a una URL y al pasaje de donde sale (metadato interno, ver plantilla). Sin respaldo, no entra.

### V4.3. Citas textuales

- Solo van entre comillas si están copiadas **literalmente** de la fuente.
- Una paráfrasis va sin comillas y con "según...".
- Prohibido reformular una declaración y dejarla entre comillas.

### V4.4. Verbos de atribución

Se usa el verbo que corresponde a lo que la fuente hizo. No se escalan: "acusó" no pasa a "reveló", "afirmó" no pasa a "confirmó", "denunció" no pasa a "probó", "se informó" no pasa a "se comprobó", "anunció" no pasa a "realizó".

### V4.5. Números

- No se calculan, redondean ni comparan cifras por cuenta propia (variaciones porcentuales, sumas, "casi la mitad").
- Se copia la cifra con su unidad, período y base de comparación, tal como figura.
- Si faltan unidad o período, se aclara.
- Los ejemplos de este documento no pueden violar esta regla: toda cifra ilustrativa debe citar fuente o reformularse sin cifra.

### V4.6. Inferencias

No se agregan relaciones causales ("lo que provocó", "como consecuencia de", "en respuesta a") ni cronologías implícitas que las fuentes no establezcan.

### V4.7. Identidad de personas

Cada persona se identifica con nombre completo y cargo/rol la primera vez que aparece en una nota, aunque ya haya sido identificada en otra nota del mismo dossier. Cada nota debe ser comprensible por sí misma. Ejemplo: no «Rodríguez Fernández invalidó 6 artículos», sino «la jueza Liliana Rodríguez Fernández invalidó 6 artículos».

### V4.8. Términos y metáforas: explicar lo que no es evidente

Cuando se nombra una categoría, una metáfora o un término técnico que el lector no especializado puede no entender, se lo explica mínimamente en la misma oración. Ejemplo: no «en rechazo al DNU y la ley ómnibus», sino «en rechazo al DNU y a la ley ómnibus (un proyecto que agrupaba reformas en un solo texto)». La explicación va entre paréntesis o coma, sin ampliar la nota. La explicación parentética no se marca como "Nota editorial" porque no agrega datos nuevos: solo glosa un término ya presente en la fuente.

### V4.9. Nota editorial

Todo lo que no está en las fuentes y se agrega para contextualizar se marca **"Nota editorial:"**, separado del cuerpo y con la mínima extensión posible. No puede contener datos nuevos no verificados. Un dato no presente en ninguna fuente que no esté bajo "Nota editorial:" es `NO RESPALDADA`.

### V4.10. Sin adelantos

Ver V2.4.

## V5. Combinar varias fuentes

V5.1. Se pueden combinar 2-3 fuentes sobre el mismo tema, con estas reglas:
- Si coinciden, se puede usar sin atribuir a una en particular.
- Si una aporta un dato que la otra no tiene, se atribuye ("Según InfoGremiales...").
- Si se contradicen, se explicitan ambas versiones con su atribución, sin elegir ni promediar.
- Cada fuente usada aparece en el campo `fuente` con su URL verificada.

V5.2. **Antes de fusionar, confirmar que es el mismo hecho:** mismo quién, qué, cuándo y dónde (empresa, planta, fecha, cantidad). Si hay dudas, se tratan como hechos distintos o se deja la discrepancia a la vista.

V5.3. **Un dato que aparece en una sola fuente se presenta como tal** ("según [fuente]"), aunque suene verosímil. La atribución no convierte automáticamente el dato en hecho probado. Distinguir:
- «La empresa despidió a 120 trabajadores» (hecho verificado por documentación primaria o fuentes independientes);
- «El sindicato denunció el despido de 120 trabajadores» (versión de parte);
- «Según el sindicato, la empresa despidió a 120 trabajadores» (versión de parte atribuida);
- «La empresa no respondió a la consulta sobre el despido de 120 trabajadores» (la no respuesta es un hecho, pero no confirma el despido).

**Modo de auditoría para versiones de parte:** cuando una interpretación o versión de parte se presenta como hecho sin atribución, el auditor la marca con el veredicto `VERSION DE PARTE COMO HECHO` y la lista en el informe, **pero no la corrige automáticamente**. La decisión de corregir o dejar pasar es del editor. El auditor solo debe **decir dónde están** (nota, párrafo, frase) para que el editor decida.

V5.4. **Fuentes que reproducen una misma fuente primaria** no cuentan como confirmación independiente. Si dos medios citan el mismo comunicado, es una sola fuente.

## V6. Hechos vs. versiones

### V6.1. Tres capas

Toda nota separa, de modo que el lector las distinga sin esfuerzo:

1. **Hecho verificable:** información respaldada por documentación primaria, constatación directa o fuentes independientes entre sí. La cantidad de fuentes no determina por sí sola la veracidad: debe examinarse su origen y su independencia.
2. **Versión de una parte:** lo que un actor dice que ocurrió (sindicato, empresa, Gobierno, cámara). Siempre atribuida.
3. **Interpretación:** lo que alguien dice que significa (el sindicato lo lee como ajuste, el Gobierno como extorsión). Siempre atribuida y nunca presentada como dato.

### V6.2. Medidas de fuerza: dos dimensiones que no se mezclan

Cada nota declara **por separado**:

**Dimensión A — Estado de la medida:**

| Estado | Qué se puede afirmar | Verbos permitidos |
|---|---|---|
| **Anunciada / convocada** | Que un gremio la anunció, para cuándo y con qué reclamo | "anunció", "convocó", "resolvió convocar", "amenazó con" |
| **Ratificada / confirmada** | Que sigue en pie tras una instancia (plenario, asamblea, fracaso de negociación) | "ratificó", "confirmó" |
| **Suspendida / levantada / postergada** | Quién la levantó y por qué, según quién | "suspendió", "levantó", "postergó" |
| **Iniciada / en curso** | Solo si la fuente lo reporta en presente verificable | "comenzó", "se cumple" |
| **Realizada / finalizada** | Solo si la fuente lo reporta en pasado verificable | "se realizó", "finalizó" |

**Dimensión B — Situación administrativa o judicial (si corresponde):**

| Situación | Qué se puede afirmar | Verbos permitidos |
|---|---|---|
| **Sin intervención** | No hay acto estatal ni judicial conocido | — |
| **Conciliación obligatoria** | Organismo, instrumento y fecha | "dictó", "dispuso" |
| **Intimación** | Organismo, instrumento y fecha | "intimó" |
| **Declaración de ilegalidad** | Organismo, instrumento y fecha | "declaró" |
| **Judicializada** | Tribunal, presentación y estado | "presentó", "radicó" |
| **Otra** | Describir | según acto |

Reglas derivadas:
- **Anunciado no es realizado.** Una nota sobre un paro convocado nunca usa pasado para el paro ni describe sus efectos como hechos.
- **Tiempo verbal según el estado:** futuro o condicional para lo anunciado; pasado solo para lo ocurrido.
- **Las dos dimensiones son compatibles:** una medida puede estar ratificada y, al mismo tiempo, tener conciliación obligatoria dictada. La nota declara ambas.
- **Revalidar el estado el día de la aprobación** e indicar "estado al [fecha y hora]". Una medida puede haberse levantado, suspendido o judicializado entre la redacción y la publicación.
- **Datos mínimos de toda medida:** quién la convoca (central, federación, seccional), a quién alcanza, fecha, horario, duración, lugar y reclamo. Si falta alguno, se omite o se aclara que no se informó.

### V6.3. Adhesión e impacto: siempre atribuidos

- Nunca "el paro fue total", "acatamiento masivo" o "servicio paralizado" como voz propia. Se escribe "según el sindicato, la adhesión alcanzó el 90%"; "la empresa informó que se cumplió el 60% de los servicios".
- Cifras distintas: se muestran todas con su atribución; no se promedia ni se elige.
- Si hay una sola versión, **sea cual sea la parte que la emite** (gremio, empresa, Gobierno), se atribuye y se aclara que no se halló otra versión.
- Las descripciones de impacto ("trenes sin circular", "guardias mínimas") van atribuidas o respaldadas por una fuente que lo constate directamente, no inferidas del anuncio.

### V6.4. Legalidad y sanciones

"El paro es ilegal", "se descontarán los días", "la medida está amparada por la ley" son valoraciones de una parte hasta que exista un acto formal:
- Declaración del Ministro o de la Secretaría de Trabajo: versión del Gobierno.
- Resolución, fallo o decreto: hecho; se cita instrumento, organismo y fecha (con enlace al Boletín Oficial cuando exista).
- Los argumentos del sindicato ("viola la libertad sindical", "lockout encubierto") son su lectura y se identifican como tales.

### V6.5. Cadena judicial: trazar el recorrido de las presentaciones

Cuando hay múltiples presentaciones judiciales sobre un mismo tema (amparos de distintos actores, apelaciones, cautelares, sentencias de fondo), cada nota debe aclarar:

1. **Quién presentó** (CGT, CTA, APA, etc.) y **ante qué juzgado/cámara**.
2. **Qué resolvió** ese tribunal y **en qué instancia** (primera instancia, cámara, Corte).
3. **Cómo se vincula** con las otras presentaciones: ¿es un recurso de apelación contra un fallo anterior? ¿es un amparo independiente que sigue un camino paralelo? ¿se acumularon?

El lector debe poder reconstruir el mapa judicial sin leer otras notas. Cuando la nota anterior del dossier ya cubrió un fallo relacionado, se referencia brevemente ("tres días después, la Cámara amplió ese fallo —ver nota 15—"), pero la nota sigue siendo comprensible por sí misma.

### V6.6. Jerarquía judicial: no confundir niveles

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

### V6.7. Alcance y efectos de las decisiones judiciales

No alcanza con decir que un tribunal suspendió o declaró inconstitucional un artículo. Hay que establecer, cuando la documentación lo permita:
- qué disposición alcanzó;
- respecto de quiénes (erga omnes / inter partes; afiliados de un gremio / todos los trabajadores);
- con qué alcance territorial o subjetivo;
- si la decisión está apelada;
- si tiene efectos provisionales o definitivos;
- si fue modificada por una decisión posterior.

### V6.8. Secuencia normativa: sanción, promulgación, publicación, vigencia

Prohibido usar esos términos como sinónimos. Según corresponda, la nota identifica:
- aprobación en cada cámara;
- sanción definitiva;
- promulgación (total o parcial; veto total o parcial, art. 80 CN);
- publicación en el Boletín Oficial;
- entrada en vigencia;
- reglamentación;
- aplicación efectiva.

Una ley puede haber sido sancionada y no estar promulgada; puede estar publicada y no vigente; puede estar vigente y sin reglamentar.

### V6.9. Estructura de la nota sobre medidas de fuerza

1. Qué pasó / qué se anunció (hechos, con estado y fecha).
2. Qué reclama y qué dice el sindicato (versión gremial, con fuente de parte indicada).
3. Qué responde la empresa o el Gobierno (o "se buscó respuesta y no se halló").
4. Qué dice la normativa o la autoridad (solo actos formales).
5. Nota editorial, si hace falta, claramente separada.

### V6.10. Ejemplos

| Mal | Bien |
|---|---|
| "El paro paralizó el transporte y tuvo un acatamiento del 95%." | "El gremio informó una adhesión del 95%. La empresa sostuvo que prestó el 70% de los servicios." |
| "La medida es ilegal." | "El Ministerio de Capital Humano sostuvo que la medida es ilegal. El sindicato la considera un ejercicio legítimo del derecho de huelga." |
| "Los trabajadores harán un paro por el ajuste." | "El sindicato anunció un paro de 24 horas para el jueves. En su comunicado atribuye la medida a los despidos y a la falta de paritarias." |
| "El Gobierno extorsiona al gremio." | "Según el gremio, el Gobierno busca disciplinar a los trabajadores." |

## V7. Contracara y acusaciones

V7.1. **Contracara: regla diferenciada según el tipo de pieza.**
- **Notas `informativa` y `analisis`**: se busca la contracara de la parte señalada. Si no se halla, se aclara con V7.1.1.
- **Notas `denuncia-comunicado`** (fuente de parte): la contracara **no es obligatoria**. La nota puede publicarse con una sola parte sindical u obrera. Se indica visiblemente "Fuente de parte: [gremio/organización]" y el tag `fuente-de-parte`. Si hay forma de incluir la voz del Gobierno o de la empresa, **se incluye**, pero se presenta como **la voz de la parte señalada / del contrincante**, no como fuente equilibrada ni como confirmación independiente.
- **Corrupción sindical (E5)**: se mantiene la exigencia de contracara (V7.1 prevalece sobre E5). Si no hay contracara posible, se descarta.

V7.1.1. **Método de búsqueda de contracara.** Cuando se aclara que no hay contracara, se indica:
- **dónde se buscó** (fuentes consultadas);
- **si se consultó directamente** a la parte señalada (sí / no / no se pudo);
- **si no se pudo consultar**, el motivo (limitación de acceso, falta de contacto, etc.);
- **la fórmula es "no se halló respuesta pública"**, no "no se halló respuesta" a secas. "Respuesta pública" acota la afirmación a lo que se buscó en fuentes accesibles y evita sugerir una búsqueda exhaustiva que no se hizo.

La fórmula "no se halló respuesta" sin método ni la precisión "pública" no cumple V7.1.

V7.2. En acusaciones a personas o empresas con nombre y apellido se distingue **denuncia / imputación / procesamiento / condena** y se usa atribución clara o condicional para lo no comprobado.

V7.3. Violencia empresarial: se describen los hechos según las fuentes (denuncia, parte policial, fallo), sin calificar jurídicamente ("lockout", "persecución") como voz propia salvo que exista un acto formal.

V7.4. **Riesgo legal ampliado.** Además de calumnias e injurias, se contemplan privacidad, protección de datos personales, presunción de inocencia y exposición innecesaria de trabajadores o víctimas. Nombres de trabajadores despedidos o víctimas solo si la fuente es pública, hay motivo informativo y, cuando sean personas privadas, se evaluó el consentimiento. Datos de menores solo si es imprescindible y con protección.

## V8. Diversidad y fiabilidad de fuentes

V8.1. No depender de un solo sitio. Catálogo en `catalogo-fuentes-clipping-hornero-v2-2026-12-21.md`.

V8.2. El catálogo registra para cada fuente: **tipo** (primaria, secundaria, de parte, empresarial, institucional), **posición editorial** (si corresponde) y **nivel de fiabilidad**. La IA los usa para decidir cuánta confianza dar a cada dato y qué advertencia agregar. **La fiabilidad asignada a una fuente no reemplaza la verificación de cada afirmación concreta:** un medio generalmente confiable también puede equivocarse.

V8.3. **Fuentes con interés institucional, sectorial o de parte** (universidades privadas, cámaras, estudios jurídicos empresariales, organizaciones sociales, partidos, medios partidarios) se tratan como **fuente de parte** o **empresarial** según corresponda, y se evalúa caso por caso si su aporte es verificable o es opinión. No se nombra una institución específica como regla ad hoc: el criterio es general.

V8.4. Fuentes actuales (el catálogo es la referencia operativa; esta lista es orientativa):
- **Gremiales:** InfoGremiales, MundoGremial, Sonido Gremial.
- **Prensa:** Página/12, Tiempo Argentino (posición editorial crítica; tipo secundaria).
- **Fuente de parte:** La Izquierda Diario (PTS), cuentas X/IG de gremios (FAA, SIPREBA, ATE, UOM, UATRE), comunicados de organizaciones.
- **Empresariales (con advertencia):** Ámbito Financiero, La Nación, El Cronista.
- **Institucionales:** OIT, SAIJ, InfoLeg.
- **Organizaciones:** ALAL, MATE, ODSA-UCA (evaluar tipo y fiabilidad caso por caso; ODSA-UCA es universidad privada, tratar como fuente con interés institucional).

V8.5. **Cobertura de sectores.** Cada edición debe incluir al menos una noticia sobre un sector no representado por los grandes sindicatos (trabajadores informales, de plataformas, rurales, de casas particulares, cooperativas, movimientos sociales), si hay una verificable en la ventana.

## V9. Ventana, duplicados y vigencia

V9.1. Cada edición define su **ventana de fechas**. Se descartan notas fuera de ella.

V9.2. La misma noticia no reaparece en ediciones consecutivas sin un dato nuevo; si reaparece, se indica qué cambió.

V9.3. Se revalida el estado de cada noticia en curso (medidas de fuerza, conflictos, causas judiciales) antes de la aprobación.

V9.4. **Actualización de notas en curso.** Si una noticia publicada cambia de estado (una medida suspendida, un fallo apelado, una norma derogada), se publica una nota nueva en la edición siguiente con el cambio, y se agrega en la nota original un aviso visible: "Actualización [fecha]: ver nota X". No se edita el cuerpo de la nota original salvo para corregir errores (V11).

## V10. Datos personales y riesgo legal

Ver V7.4. Nombres de trabajadores (despedidos, víctimas, afiliados) solo si la fuente es pública y hay motivo informativo. Errores en notas con acusaciones nominales tienen riesgo legal: se aplica V7.2 sin excepciones.

## V11. Correcciones

Si se detecta un error después de publicar: corrección **visible y fechada** en la nota; no se edita en silencio. Se registra qué regla falló para ajustarla.

---

# Nivel E — Editorial

## E1. Medios como fuente, no como actor

Cuando el medio es un sitio de información (Chequeado, iProfesional, Infobae, Ámbito, etc.), no se lo cita como actor en el desarrollo ("Según Chequeado...", "Según Infobae..."). Se lo lista en el campo `fuente`. **Excepción:** se atribuye al medio cuando el dato es de **elaboración propia** (investigación, acceso exclusivo, análisis propio, documentación exclusiva); no se atribuye cuando el medio es mero repetidor de una fuente que sí se cita.

## E2. Contexto de la noticia

Toda nota establece en las primeras líneas un marco mínimo para que el lector entienda de qué se habla, especialmente cuando la noticia es parte de un proceso más amplio. Ejemplo: el DNU 70/2023 no era solo laboral; era un paquete que reformaba alquileres, comercio, empresas estatales y legislación laboral (cifra exacta de artículos: citar Boletín Oficial o reformular sin cifra). La Ley Bases no era solo laboral: era una ley de bases de sostenimiento del modelo económico. Lo laboral es una parte dentro de un todo más grande, y el lector necesita saberlo. Regla: si la noticia es un capítulo de algo más amplio, las primeras líneas lo dicen. El contexto que se agrega no puede introducir relaciones causales ni cronologías que las fuentes no establezcan (V4.6). Si el contexto requiere un dato nuevo, va como "Nota editorial" (V4.9). (Esta regla estaba duplicada en v2 como 4.11 y 4.12; se unifica aquí.)

## E3. Título con orientación crítica

E3.1. Los títulos NO reproducen el mensaje oficialista ni empresarial y tienen orientación crítica a favor del movimiento obrero. **La orientación editorial se expresa en la selección y jerarquización de los hechos, no en la exageración, la adjetivación ni la alteración de su significado.** El título debe ser crítico cuando corresponda, pero siempre una descripción fiel y verificable del contenido de la noticia.

E3.2. **Criterio operativo del título:**
- debe poder verificarse contra el cuerpo de la nota;
- no agrega calificaciones ausentes en la fuente;
- destaca el hecho más relevante para el lector gremial (el despido, la cifra, la denuncia, la conquista);
- si incluye cifra de adhesión, calificación o acusación, lleva atribución ("según el gremio") o se elimina;
- para medidas anunciadas, usa verbo de anuncio, no de resultado.

E3.3. **Excepción:** cuando la noticia es una conquista del movimiento obrero (un paro que frenó una medida, un fallo favorable), el título puede ser directo y positivo.

E3.4. El test "¿este título podría haberlo escrito el ministro de Economía?" se **elimina como criterio único**. Se conserva solo como heurística secundaria: si el título reproduce literalmente el encuadre oficial sin destacar el hecho relevante para el lector gremial, reescribir. La verificación principal es E3.2.

## E4. Tipo de pieza y tags

E4.1. Toda nota se marca con un **tipo de pieza**: `informativa` (hechos verificables), `denuncia-comunicado` (resumen de lo dicho por una parte, con `fuente-de-parte`), `analisis` (con perspectiva explícita).

E4.2. Tags de posición editorial: `posicion-movimiento-obrero`, `posicion-empresarial`, `posicion-judicial`, `posicion-debate`.

E4.3. **Criterio de asignación:** el tag de posición refleja **desde dónde habla la fuente principal** de la nota, no la opinión de quien edita. Si la nota combina voces de distintos sectores y no hay una predominante, `posicion-debate`.

E4.4. Fuente de parte (sindicato, organización, partido): se agrega la etiqueta `fuente-de-parte` y una frase visible ("Fuente de parte: comunicado de [gremio]").

## E5. Prioridad temática

Orden de prioridad para seleccionar noticias:

1. Violencia empresarial
2. Despidos, cierres, suspensiones y conflictos patronales (reservar "lockout" para cuando haya acto formal o denuncia con respaldo; ver V7.3)
3. Organización gremial
4. Memoria, Verdad y Justicia
5. Derechos laborales
6. Salud pública
7. Ciencia
8. Corrupción sindical (bajo ranking, tratamiento condicionado, nunca como apertura; ver V7.1 para precedencia de contracara)

**Corrupción sindical, reglas específicas:**
- No presentar como hechos comprobados lo que son acusaciones.
- Buscar la otra cara: declaraciones de la parte acusada, comunicados del sindicato.
- Contextualizar las peleas políticas por la caja sindical.
- Si no hay contracara posible, se descarta (V7.1 prevalece sobre E5).
- Nunca como tema de apertura.

## E6. Mirada empresarial: advertencia editorial

Cuando una nota se basa en fuentes vinculadas a intereses empresariales (estudios jurídicos empresariales, cámaras, medios empresariales, universidades privadas con posición empresarial), incluir:

> «Este análisis refleja la perspectiva de [fuente], vinculada a los intereses empresariales.»

Tag obligatorio: `mirada-empresarial`.

## E7. Formato y extensión

- **10-12 noticias por edición.**
- **Fallback:** si no se alcanzan 10 noticias verificables, se publica con las disponibles, se registra el faltante y el motivo, y **no se rellena** con noticias de menor relevancia ni fuera de ventana.
- Bajada: ~3 líneas.
- Desarrollo: **hasta ~400 palabras**. Si las fuentes solo alcanzan para menos, la nota es más corta. **Nunca se rellena** con generalidades o contexto no verificado. Si no alcanza para una nota respaldada, se descarta.
- Fuente visible con link (todas las usadas).
- Tipo de pieza y tags visibles.
- Frecuencia: **dos ediciones por semana** (días fijos, ej. martes y viernes, para que la ventana sea predecible).

## E8. Registro de selección y descarte

Cada edición lleva un registro interno breve:
- **Seleccionadas:** tema, relevancia para el dossier, relación con la agenda laboral, motivo de inclusión.
- **Descartadas:** noticia y motivo (duplicada, fuera de ventana, sin fuente verificable, relevancia insuficiente, sin contracara, fuera de prioridad).

Esto permite auditar no solo la redacción, sino también la selección editorial.

## E9. Índice cronológico / sumario (excepción de formato)

Una pieza de navegación que cubre todo el período del dossier (índice, sumario, cronología) se trata como `tipo_pieza: indice`. No se le aplican V2.4 (sin adelantos) ni V2.5 (no corregir retrospectivamente), porque su función es cubrir el período completo. **Sí se le aplican** V4.2 (trazabilidad), V4.3 (citas), V4.4 (verbos), V4.5 (números), V5 (fusión), V6 (hechos vs. versiones) y V7.1 (contracara según tipo de pieza) en cada entrada. Lleva nota editorial visible al inicio: "Este índice cubre el período [fecha] a [fecha] y se actualiza con cada edición; no es una nota de la edición, es una pieza de navegación."

## E10. Dossier retrospectivo (pieza especial)

Una pieza que cubre un período largo (más de una ventana bisemanal) se trata como `tipo_pieza: dossier-retrospectivo`. No se le aplican V2.4/V2.5. V6.2 (medidas de fuerza) se aplica con "estado al cierre del período [fecha]". V6.6/V6.7 (jerarquía y alcance judicial) se aplican con más rigor. V7.1 (contracara) se aplica según V7.1 nueva (diferenciada por tipo de pieza). V4.5 (números) se aplica. E7 (extensión) se flexibiliza: las notas pueden superar 400 palabras si se justifica (más hechos, más fuentes), y la justificación va en la nota editorial.

## E11. Agrupación temática de noticias conexas

Cuando en una ventana hay varias noticias que no son el mismo hecho (V5.2 no permite fusionarlas) pero comparten un eje temático (misma empresa, mismo sector, mismo conflicto, misma medida, mismo período), se pueden agrupar en una sola nota temática si se cumplen:

1. Cada hecho se presenta por separado, con su fuente, su atribución y su capa; no se presentan como un solo hecho ni se infiere relación causal (V4.6).
2. Cada hecho tiene su párrafo o sección.
3. Título y bajada reflejan el eje temático, no uno solo de los hechos.
4. No se usa para saltar la ventana (V9.1).
5. No se usa para saltar V8.5.
6. Extensión: puede superar 400 palabras si se justifica en `agrupacion.justificacion_extension`.
7. Tipo de pieza: el de la fuente principal.
8. Tags: los de cada hecho + `eje-<tema>`.

**Cuándo conviene:** varias noticias del mismo conflicto en distintos momentos, del mismo sector o empresa, o que comparten eje y por separado quedarían muy cortas.

**Cuándo NO conviene:** hechos de sectores distintos sin eje real; cuando uno es mucho más relevante (nota separada + breves); cuando obliga a inferir relaciones causales (V4.6); cuando se usa para saltar ventana o cobertura.

---

# Nivel P — Producción y control

## P1. Auditoría y aprobación

P1.1. **Segundo pase de auditoría** con un prompt distinto del de redacción (ver `prompt-auditoria-clipping-hornero-v2-2026-12-21.md`): compara cada oración con las fuentes y marca lo no respaldado. Las oraciones marcadas no entran a la edición.

P1.2. El clipping se muestra al usuario para aprobación **antes** de commitear y pushear, junto con el resultado de la auditoría y el checklist (ver `checklist-plantilla-clipping-hornero-v2-2026-12-21.md`). No se commitea sin revisión.

P1.3. **Plazo de aprobación.** Si el usuario no aprueba dentro de la ventana de la edición, no se publica; se registra el estado y se retoma en la próxima edición.

P1.4. **Control periódico:** cada tanto se auditan 3-4 notas ya publicadas de punta a punta contra las fuentes originales para medir qué errores llegan hasta el final y qué regla falta.

## P2. Flujo de producción

1. El asistente escanea fuentes del catálogo dentro de la ventana de la edición.
2. Identifica las 10-12 noticias laborales más relevantes según la prioridad temática (E5) y completa el registro de selección y descarte (E8).
3. Por cada noticia: verifica fuentes (URL, contenido, fecha, imagen), guarda copias y **extrae** hechos/versiones/interpretaciones con cita (V4.1).
4. Redacta solo a partir de la extracción, con título, bajada, tipo de pieza y tags.
5. Corre el segundo pase de auditoría y corrige o descarta lo no respaldado.
6. Revalida el estado de las medidas de fuerza y conflictos en curso (V6.2, V9.3).
7. Muestra al usuario las notas con el checklist y el resultado de auditoría.
8. El usuario aprueba o pide cambios (P1.2, P1.3).
9. Commit + push.

## P3. Revisión de sintaxis y gramática

Antes de mostrar al usuario, se revisa cada nota para:
- Mayúscula después de punto (incluido al eliminar una atribución intermedia como "Según [medio],").
- Concordancia de número y género.
- Palabras duplicadas ("la jueza la jueza", "de de").
- Puntuación: sin " », .", sin espacio antes de punto, sin coma antes de punto.
- Artículos y preposiciones correctas ("del asumir" → "de asumir").
- Oraciones completas: si al quitar una atribución queda un fragmento inconexo, reescribir la oración completa.

P3.1. **Cursiva en nombres de medios.** En el cuerpo (desarrollo, bajada, título) de las notas, los nombres de medios de comunicación van en cursiva con `<em>` (por ejemplo, `<em>InfoGremiales</em>`, `<em>Página/12</em>`). No van en cursiva: sindicatos, empresas, organismos, leyes, decretos, fallos, nombres de personas, consultoras. En los campos `fuente`, `fuentes` y otros metadatos, no se aplica cursiva.

P3.2. **Extranjerismos en cursiva.** Las palabras o expresiones en otro idioma que no estén castellanizadas van en cursiva con `<em>` (por ejemplo, `<em>lockout</em>`, `<em>lock-in</em>`, `<em>per saltum</em>`, `<em>home office</em>`, `<em>compliance</em>`, `<em>outsourcing</em>`). Las que ya están incorporadas al castellano (por ejemplo, "líder", "fútbol", "chalet", "carné") van en redonda. Ante la duda, se consulta el Diccionario de la Real Academia Española (DLE): si la palabra está en el DLE como castellana, va en redonda; si no, en cursiva con `<em>`. Los nombres propios de empresas, organismos, leyes y personas no se rigen por esta regla (van en redonda, salvo P3.1 para medios).

P3.3. **Comillas.** Las citas textuales y las menciones entrecomilladas usan comillas españolas angulares «» como primer nivel. Si hay un entrecomillado dentro de otro, el segundo nivel usa comillas inglesas dobles " " (o, si no se pueden tipear, comillas simples ' '). Prohibidas las comillas rectas (" ") y las comillas inglesas (" ") como primer nivel. No se cambian las comillas que estén dentro de código, URLs, JSON keys ni bloques preformateados: solo el texto legible.

Ejemplo: «El Gobierno vuelve a presentar una propuesta que está completamente alejada de lo que necesitamos», declaró Ricci. Con cita anidada: «Dijo "no vamos a aceptar" y se retiró».

P3.4. **Consistencia.** Moneda unificada (USD, no US$ mixto). Denominación de organizaciones unificada entre notas (si se usa «STVyARA» en una nota, no usar «Viales» en otra para el mismo sindicato). Nombre de tribunal unificado dentro de la nota (no «Cámara de Garantías» en un párrafo y «Cámara de Apelación y Garantías» en otro).

## V12. Acceso a fuentes y métodos de búsqueda

V12.1. Al escanear fuentes, probar en este orden: (1) fetch directo; (2) RSS; (3) API de WordPress; (4) Google News RSS; (5) user-agent de navegador; (6) Wayback Machine; (7) redes sociales vía espejos (Nitter, Imginn) o búsqueda en Google; (8) sitios de sindicatos y cámaras; (9) buscadores alternativos (DuckDuckGo, Bing, Brave); (10) si ninguno funciona, registrar la limitación y seguir.

V12.2. Si las fuentes del catálogo no alcanzan, se puede buscar en fuentes fuera del catálogo, verificando con V1 y declarando `fuera_de_catalogo: true`.

V12.3. Redes sociales: se usan como fuente de parte (V1.6), con captura y verificación de cuenta oficial. Si no se puede acceder, se intenta con espejos; si no, se registra la limitación.

V12.4. Si una fuente del catálogo no se puede acceder, se registra en la edición: fuente, método intentado, motivo, impacto.

V12.5. El catálogo registra si cada fuente es accesible vía WebFetch, RSS, WordPress API o solo navegador. Las accesibles se priorizan.

## P4. Respuestas del asistente (consultas, no clipping)

Cada respuesta sustantiva a una consulta cita la fuente y, si es posible, la página o sección del artículo. Esta regla es independiente de las notas del clipping, que siguen V1-V12, E1-E8 y P1-P3.
