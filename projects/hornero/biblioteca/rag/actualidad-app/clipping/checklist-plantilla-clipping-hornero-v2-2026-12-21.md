# Checklist de aprobación y plantilla de nota (v2 — 2026-12-21)

## Parte A. Checklist de aprobación (por nota)

Se muestra junto a cada nota en el paso de aprobación. Marcar antes de aprobar.

### Fuentes (V1, V2, V3)
- [ ] URL específica del artículo; el contenido coincide con el título resumido (no es una página de error ni redirige a la home).
- [ ] Se leyó completo (si no, está declarado y la nota resume solo lo leído).
- [ ] Se identificó la fuente primaria; no hay fuentes repetidas contadas como independientes.
- [ ] Nivel de respaldo declarado: documentación primaria / medio con acceso / declaración de parte / no verificable (V1.3).
- [ ] Si la fuente primaria no es accesible, está declarado y se indica el nivel de respaldo (V1.3).
- [ ] Si hay dudas de autenticidad del documento, se declara `autenticidad_dudosa` y se trata como versión de parte (V1.4).
- [ ] Copia archivada guardada con fecha y hora de acceso (o URL, metadatos, pasajes y citas si la copia íntegra no está permitida) (V1.5).
- [ ] Fecha = fecha de publicación del metadato (y fecha de actualización si existe) (V2.1, V2.2).
- [ ] Si la fecha del hecho difiere de la publicación, está registrada (V2.3).
- [ ] Imagen = principal del mismo artículo, con crédito y URL verificada; o se publica sin imagen con motivo declarado (V3.1).
- [ ] Si la imagen es ilustrativa, está indicado en el epígrafe (V3.4).
- [ ] Si la imagen permite identificar a trabajadores en conflicto, se evaluó el riesgo de represalia (V3.5).
- [ ] Si hay citas en otro idioma, se indica "traducción propia" o se cita la versión oficial (V1.7).

### Contenido (V4, V5, V6)
- [ ] Cada cifra, fecha, nombre, cargo y cita tiene respaldo en la tabla de trazabilidad (V4.2).
- [ ] Las comillas son literales; lo demás está parafraseado con "según..." (V4.3).
- [ ] Sin cálculos, redondeos ni inferencias causales propias (V4.5, V4.6).
- [ ] Verbos de atribución no escalados (V4.4).
- [ ] Hechos, versiones e interpretaciones están separados y cada versión tiene dueño (V6.1).
- [ ] Toda afirmación no corroborada está atribuida a su fuente ("según..."), no presentada como hecho (V5.3).
- [ ] Si la parte señalada no respondió, se indica ("no respondió a la consulta") (V5.3, V7.1).
- [ ] Si hay fusión de fuentes: es el mismo hecho; discrepancias explicitadas; fuentes que reproducen la misma primaria no cuentan como independientes (V5.2, V5.4).
- [ ] Lo agregado por mí aparece como "Nota editorial:" y no contiene datos nuevos (V4.9).
- [ ] La nota no narra eventos posteriores a su fecha; si hay referencia a una nota posterior, es solo de navegación ("ver nota X"), sin describir qué pasó después (V2.4).
- [ ] No se usa información posterior para corregir retrospectivamente el estado de conocimiento de la nota (V2.5).
- [ ] Versiones de parte presentadas como hechos: listadas por el auditor para decisión del editor (no bloquean la aprobación) (V5.3).
- [ ] Cada persona se identifica con nombre completo y cargo/rol la primera vez que aparece en la nota (V4.7). Cada organización se identifica con nombre completo la primera vez (V4.7 extendido).
- [ ] Si la nota trata sobre un proceso judicial: se mencionan todas las instancias/arenas relevantes (V6.5), no solo algunas.
- [ ] Cuando se menciona un tribunal, se especifica cuál (Cámara Nacional de Apelaciones del Trabajo, Cámara de Apelaciones y Garantías de San Isidro, etc.), no "la Cámara" a secas (V6.6).
- [ ] Si un hecho tiene fecha y la nota la menciona, la fecha está (no "días después" sin fecha) (V2.1).
- [ ] Consistencia: moneda unificada (USD), denominación de organizaciones unificada entre notas, nombre de tribunal unificado dentro de la nota (P3.4).
- [ ] Términos técnicos, metáforas o categorías no evidentes para el lector no especializado están explicados parentéticamente (V4.8).
- [ ] Si la noticia es parte de un proceso más amplio, la nota establece un marco mínimo en las primeras líneas (E2).
- [ ] Si se describen hechos de violencia empresarial, no se califican jurídicamente como voz propia («lockout», «persecución») salvo que exista acto formal que lo respalde (V7.3).

### Piezas especiales (E9, E10, E11)
- [ ] Si es índice/sumario: `tipo_pieza: indice`, nota editorial de navegación ("Este índice cubre el período..."), no se le aplican V2.4/V2.5 (E9).
- [ ] Si es dossier retrospectivo: `tipo_pieza: dossier-retrospectivo`, estado al cierre del período, extensión justificada en nota editorial si supera 400 palabras (E10).
- [ ] Si la nota agrupa varios hechos conexos (E11): cada hecho tiene su párrafo, su fuente y su atribución; no se presentan como un solo hecho; no hay inferencia causal entre ellos; extensión justificada en `agrupacion.justificacion_extension`.

### Medidas de fuerza (si aplica) (V6.2, V6.3, V6.4)
- [ ] **Estado de la medida** declarado por separado: anunciada / ratificada / suspendida / levantada / iniciada / realizada (V6.2, dimensión A).
- [ ] **Situación administrativa o judicial** declarada por separado, si corresponde: sin intervención / conciliación obligatoria / intimación / declaración de ilegalidad / judicializada / otra (V6.2, dimensión B).
- [ ] Ambas dimensiones son compatibles y se declaran juntas cuando corresponde (V6.2).
- [ ] Campo `estado_al` completado con fecha y hora de la última revalidación (V6.2).
- [ ] Tiempo verbal acorde al estado (nada de pasado para lo solo anunciado) (V6.2).
- [ ] Datos mínimos presentes u omitidos con aclaración (quién convoca, a quién alcanza, fecha, horario, duración, lugar, reclamo) (V6.2).
- [ ] Adhesión e impacto atribuidos; cifras distintas mostradas todas; si hay una sola versión, se atribuye y se aclara que no se halló otra (V6.3).
- [ ] Legalidad: acto formal citado (instrumento, organismo, fecha) o valoración atribuida (V6.4).
- [ ] Revalidado hoy que no se levantó, suspendió ni judicializó (V9.3).

### Decisiones judiciales y normas (V6.6, V6.7, V6.8)
- [ ] Si la nota trata sobre una decisión judicial: se indica tipo (cautelar / primera instancia / cámara / decisión procesal de Corte / sentencia de Corte / dictamen), qué disposición alcanzó, respecto de quiénes, con qué alcance, si está apelada y si los efectos son provisionales o definitivos (V6.6, V6.7).
- [ ] Si la decisión judicial fue modificada por una decisión posterior, está indicado (V6.7).
- [ ] Si la nota trata sobre una norma: se distingue sanción, promulgación (total o parcial; veto total o parcial), publicación en Boletín Oficial, entrada en vigencia y reglamentación, según corresponda; no se usan como sinónimos (V6.8).

### Acusaciones y riesgo legal (V7)
- [ ] Contracara según tipo de pieza (V7.1): `informativa`/`analisis` → contracara obligatoria o se aclara con V7.1.1; `denuncia-comunicado` → contracara no obligatoria, se indica "Fuente de parte: [gremio]" + tag `fuente-de-parte`; si hay contracara (Gobierno/empresa), se incluye como voz de la parte señalada / del contrincante, no como equilibrio.
- [ ] En notas `denuncia-comunicado`: se indica "Fuente de parte: [gremio/organización]" y tag `fuente-de-parte`; si hay contracara, se marca como voz del contrincante, no como equilibrio.
- [ ] Si no hay contracara: se indica dónde se buscó (fuentes consultadas), si se consultó directamente a la parte señalada, motivo si no se pudo consultar; la fórmula es "no se halló respuesta pública", no "no se halló respuesta" (V7.1.1).
- [ ] Si no hay contracara posible en nota de corrupción sindical, se descartó (V7.1 prevalece sobre E5).
- [ ] Distinguido denuncia / imputación / procesamiento / condena (V7.2).
- [ ] Si hay acusación nominal, se indica el estado procesal (denuncia / imputación / procesamiento / condena) (V7.2).
- [ ] Si hay datos personales, se indica la justificación (motivo informativo, consentimiento evaluado si es persona privada) (V7.4, V10).
- [ ] Datos personales justificados por motivo informativo; consentimiento evaluado si es persona privada; menores solo si es imprescindible (V7.4, V10).
- [ ] Corrupción sindical: no es apertura, condicionada, con contracara (E5).
- [ ] Si la noticia perjudica a una organización gremial, se informa con la misma exigencia de verificación y contracara; no se omite ni se ubica por conveniencia (principio 5).

### Título y presentación (E3, E4)
- [ ] Título construido sobre un hecho; cifras o acusaciones con atribución; verbo acorde al estado (E3.2).
- [ ] El título se verifica contra el cuerpo; no agrega calificaciones ausentes en la fuente (E3.2).
- [ ] Si el título reproduce el encuadre oficial sin destacar el hecho relevante para el lector gremial, se reescribió (E3.4).
- [ ] Tipo de pieza asignado según criterio: informativa / denuncia-comunicado / análisis (E4.1).
- [ ] Tags de posición asignados según la fuente principal (E4.3).
- [ ] `fuente-de-parte` o `mirada-empresarial` con su advertencia, si corresponde (E4.4, E6).

### Auditoría (P1)
- [ ] Segundo pase corrido; recomendación: APTA / APTA CON CAMBIOS / NO APTA (P1.1).
- [ ] Oraciones marcadas como no respaldadas, eliminadas o corregidas (P1.1).
- [ ] Plantilla completa: campos obligatorios, trazabilidad de cada dato, `estado_al`, `contracara`, `fuente` con URL y pasaje (P1.2).
- [ ] Aprobación registrada antes de commitear (P1.2).

### Sintaxis y gramática (P3)
- [ ] Revisión de sintaxis y gramática corrida (P3): mayúscula después de punto, concordancia de número y género, palabras duplicadas, puntuación, artículos/preposiciones correctas, oraciones completas.
- [ ] Nombres de medios en cursiva en el cuerpo (*InfoGremiales*, *Página/12*, etc.); no en cursiva sindicatos, empresas, organismos, leyes, personas; no se aplica en campos `fuente`/`fuentes`/metadatos (P3.1).
- [ ] Extranjerismos no castellanizados en cursiva (*lockout*, *per saltum*, *home office*, etc.); castellanizados en redonda; ante la duda, consultar DLE (P3.2).
- [ ] Comillas españolas «» como primer nivel; sin comillas rectas ni inglesas como primer nivel (P3.3).
- [ ] Consistencia: moneda unificada, denominación de organizaciones unificada entre notas, nombre de tribunal unificado dentro de la nota (P3.4).

## Parte B. Checklist de edición completa

- [ ] 10-12 noticias, dentro de la ventana de fechas (E7, V9.1).
- [ ] Si no se alcanzan 10 noticias verificables, se publica con las disponibles, se registra el faltante y el motivo, y no se rellena (E7).
- [ ] Sin duplicados de la edición anterior (o con indicación de qué cambió) (V9.2).
- [ ] Orden respetando la prioridad temática; corrupción sindical no abre (E5).
- [ ] Diversidad de fuentes (no depende de un solo sitio) (V8.1).
- [ ] Cobertura de sectores: al menos una noticia sobre un sector no representado por los grandes sindicatos, si hay una verificable en la ventana (V8.5).
- [ ] Registro de selección completado: tema, relevancia, motivo de inclusión (E8).
- [ ] Registro de descartes completado: noticia y motivo (duplicada, fuera de ventana, sin fuente verificable, relevancia insuficiente, sin contracara, fuera de prioridad) (E8).
- [ ] Todas las notas con auditoría y checklist completados (P1.2).
- [ ] Si una nota publicada cambió de estado, se publicó nota nueva y se agregó aviso "Actualización [fecha]: ver nota X" en la original (V9.4).
- [ ] Si una fuente no se pudo acceder: se registró la limitación (V12.4).
- [ ] Si se usaron fuentes fuera del catálogo: se verificaron con V1 y se declaró `fuera_de_catalogo` (V12.2).
- [ ] Si se usaron redes sociales: se verificó cuenta oficial, se guardó captura, se trató como fuente de parte (V12.3).
- [ ] Aprobación del usuario registrada; si no aprobó dentro de la ventana, no se publicó y se registró el estado (P1.3).
- [ ] Si hay notas agrupadas: se registra el eje temático y los hechos que agrupa (E11).
- [ ] BHRRC: se escaneó el RSS y se filtró por Argentina. Si hay entradas de Argentina en la ventana, entran en la selección. Si no, se registra "sin entradas de Argentina en la ventana".

## Parte C. Plantilla de nota con trazabilidad

Los campos `trazabilidad` y `auditoria` son metadatos internos (no se publican); son lo que se revisa al aprobar.

```yaml
id: AAAA-MM-DD-edicion-N-slug
ventana_edicion: "AAAA-MM-DD a AAAA-MM-DD"
titulo: ""
bajada: ""            # ~3 líneas
tipo_pieza: informativa | denuncia-comunicado | analisis | indice | dossier-retrospectivo
tags: []              # posicion-*, mirada-empresarial, fuente-de-parte
fecha_publicacion: ""      # metadato del artículo fuente
fecha_actualizacion: ""    # si existe
fecha_del_hecho: ""        # si difiere de la publicación y la fuente la da
estado_medida: anunciada | ratificada | suspendida | levantada | iniciada | realizada | no-aplica
situacion_administrativa: ""   # sin intervención | conciliación obligatoria | intimación | declaración de ilegalidad | judicializada | otra | no-aplica
estado_al: "AAAA-MM-DD HH:MM"
medida_fuerza:
  quien_convoca: ""            # central, federación, seccional
  a_quien_alcanza: ""
  fecha: ""
  horario: ""
  duracion: ""
  lugar: ""
  reclamo: ""
  datos_omitidos: ""           # si falta alguno, aclarar cuál
norma:                      # si aplica
  estado: sancionada | promulgada | publicada | vigente | reglamentada | no-aplica
  boletin_oficial: ""
  fecha: ""
decision_judicial:          # si aplica
  tipo: cautelar | primera-instancia | camara | corte-decision-procesal | corte-sentencia | dictamen | no-aplica
  disposicion_alcanzada: ""
  respecto_de_quienes: ""      # erga omnes / inter partes; afiliados de un gremio / todos los trabajadores
  alcance_territorial: ""
  apelada: true | false | no-informa
  efectos: provisionales | definitivos | no-informa
  modificada_por: ""           # id o descripción de la decisión posterior, si aplica
imagen:
  url: ""
  credito: ""
  verificada_200: true
  es_imagen_principal: true
  ilustrativa: false
  riesgo_trabajadores_identificables: ""   # evaluación si aplica
  omitida_motivo: ""   # si se publica sin imagen
fuente:
  - url: ""
    medio: ""
    tipo: primaria | secundaria | de-parte | empresarial | institucional
    posicion_editorial: ""   # si corresponde
    respaldo: documentacion-primaria | medio-con-acceso | declaracion-de-parte | no-verificable
    fuera_de_catalogo: false
    metodo_acceso: ""            # fetch | rss | wordpress-api | google-news-rss | wayback | espejo-red-social | sitio-sindical | buscador-alternativo
    fuente_primaria_accesible: true | false | no-aplica
    nota_si_no_accesible: ""
    fecha_publicacion: ""
    verificada_200: true
    contenido_coincide: true
    lectura_completa: true
    copia_archivada: ""
    reproduce_a: ""       # fuente primaria si es copia
    idioma: ""            # si no es español
    autenticidad_dudosa: true | false | no-aplica
    traduccion: ""             # "traducción propia" o "versión oficial" si aplica
contracara:
  estado: incluida | no-se-hallo | no-respondio | no-corresponde
  texto: ""
  fecha_consulta: ""
  donde_se_busco: ""        # fuentes consultadas
  consulta_directa: true | false | no-se-pudo
  motivo_si_no_se_pudo: ""
  es_respuesta_publica: true | false
agrupacion:                    # si la nota agrupa varios hechos conexos (E11)
  eje_tematico: ""
  hechos: []
  justificacion_extension: ""
desarrollo: |
  ...
nota_editorial: ""         # opcional, sin datos nuevos
trazabilidad:
  - dato: ""
    capa: hecho | version | interpretacion
    atribuido_a: ""
    fuente_url: ""
    pasaje: ""             # fragmento literal de respaldo
auditoria:
  recomendacion: APTA | APTA CON CAMBIOS | NO APTA
  oraciones_marcadas: []
  revalidado_el: "AAAA-MM-DD HH:MM"
aprobacion:
  estado: aprobada | pendiente | vencida | rechazada
  aprobada_por: ""
  fecha: ""
seleccion:
  motivo_inclusion: ""
  relevancia: ""
  prioridad_tematica: 1-8
sector: ""                  # si aplica: informales, plataformas, rurales, casas particulares, cooperativas, movimientos sociales
nota_anterior: ""           # id de nota relacionada, si aplica
estado_procesal: ""           # denuncia | imputación | procesamiento | condena | no-aplica
justificacion_datos_personales: ""   # motivo informativo, consentimiento evaluado, etc.
limitaciones_acceso: []       # {fuente, metodo_intentado, motivo, impacto} (V12.4)
```
