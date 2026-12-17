# Checklist de aprobación y plantilla de nota

## Parte A. Checklist de aprobación (por nota)

Se muestra junto a cada nota en el paso de aprobación. Marcar antes de aprobar.

### Fuentes
- [ ] URL específica del artículo; el contenido coincide con el título resumido (no es una página de error ni redirige a la home).
- [ ] Se leyó completo (si no, está declarado y la nota resume solo lo leído).
- [ ] Se identificó la fuente primaria; no hay fuentes repetidas contadas como independientes.
- [ ] Copia archivada guardada con fecha y hora de acceso.
- [ ] Fecha = fecha de publicación del metadato (y fecha de actualización si existe).
- [ ] Imagen = principal del mismo artículo, con crédito y URL verificada.

### Contenido
- [ ] Cada cifra, fecha, nombre, cargo y cita tiene respaldo en la tabla de trazabilidad.
- [ ] Las comillas son literales; lo demás está parafraseado con "según...".
- [ ] Sin cálculos, redondeos ni inferencias causales propias.
- [ ] Hechos, versiones e interpretaciones están separados y cada versión tiene dueño.
- [ ] Si hay fusión de fuentes: es el mismo hecho; discrepancias explicitadas.
- [ ] Lo agregado por mí aparece como "Nota editorial:" y no contiene datos nuevos.

### Medidas de fuerza (si aplica)
- [ ] Estado declarado (anunciada / confirmada / con intervención estatal / suspendida / realizada) y "estado al [fecha y hora]".
- [ ] Tiempo verbal acorde al estado (nada de pasado para lo solo anunciado).
- [ ] Datos mínimos presentes u omitidos con aclaración (quién convoca, a quién alcanza, fecha, horario, duración, lugar, reclamo).
- [ ] Adhesión e impacto atribuidos; cifras distintas mostradas todas.
- [ ] Legalidad: acto formal citado (instrumento, organismo, fecha) o valoración atribuida.
- [ ] Revalidado hoy que no se levantó, suspendió ni judicializó.

### Acusaciones y riesgo legal
- [ ] Contracara incluida o "se buscó respuesta y no se halló".
- [ ] Distinguido denuncia / imputación / procesamiento / condena.
- [ ] Datos personales justificados por motivo informativo.
- [ ] Corrupción sindical: no es apertura, condicionada, con contracara.

### Título y presentación
- [ ] Título construido sobre un hecho; cifras o acusaciones con atribución; verbo acorde al estado.
- [ ] Pasa el test "¿podría haberlo escrito el ministro de Economía?" (salvo conquista obrera).
- [ ] Tipo de pieza y tags de posición asignados según la fuente principal.
- [ ] `fuente-de-parte` o `mirada-empresarial` con su advertencia, si corresponde.

### Auditoría
- [ ] Segundo pase corrido; recomendación: APTA / APTA CON CAMBIOS / NO APTA.
- [ ] Oraciones marcadas como no respaldadas, eliminadas o corregidas.

## Parte B. Checklist de edición completa

- [ ] 10-12 noticias, dentro de la ventana de fechas.
- [ ] Sin duplicados de la edición anterior (o con indicación de qué cambió).
- [ ] Orden respetando la prioridad temática; corrupción sindical no abre.
- [ ] Diversidad de fuentes (no depende de un solo sitio).
- [ ] Todas las notas con auditoría y checklist completados.

## Parte C. Plantilla de nota con trazabilidad

Los campos `trazabilidad` y `auditoria` son metadatos internos (no se publican); son lo que se revisa al aprobar.

```yaml
id: AAAA-MM-DD-edicion-N-slug
ventana_edicion: "AAAA-MM-DD a AAAA-MM-DD"
titulo: ""
bajada: ""            # ~3 líneas
tipo_pieza: informativa | denuncia-comunicado | analisis
tags: []              # posicion-*, mirada-empresarial, fuente-de-parte
fecha_publicacion: ""      # metadato del artículo fuente
fecha_actualizacion: ""    # si existe
estado_medida_de_fuerza: anunciada | confirmada | intervencion-estatal | suspendida | realizada | no-aplica
estado_al: "AAAA-MM-DD HH:MM"
imagen:
  url: ""
  credito: ""
  verificada_200: true
  es_imagen_principal: true
  ilustrativa: false
fuente:
  - url: ""
    medio: ""
    tipo: primaria | secundaria | de-parte | empresarial | institucional
    fecha_publicacion: ""
    verificada_200: true
    contenido_coincide: true
    lectura_completa: true
    copia_archivada: ""
    reproduce_a: ""       # fuente primaria si es copia
contracara: ""             # respuesta de la parte señalada o "no se halló respuesta"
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
  aprobada_por: ""
  fecha: ""
```
