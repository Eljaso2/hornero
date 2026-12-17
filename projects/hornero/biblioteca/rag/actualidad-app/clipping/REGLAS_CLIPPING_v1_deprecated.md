# Reglas del Clipping Hornero

## 1. Fuente verificada obligatoria

Cada noticia debe tener una **URL específica** de un artículo real, verificada HTTP 200 antes de commitear. No se usan homepages genéricas ni referencias vagas ("fuente: Página/12") sin URL concreta.

## 2. Contenido de las fuentes verificadas

El desarrollo de cada noticia se redacta a partir del contenido de los artículos fuente. Se pueden combinar 2-3 fuentes que traten del mismo tema en una sola nota, con estas reglas:

- Si dos fuentes dicen lo mismo, se puede usar sin atribuir a una en particular
- Si una fuente aporta un dato que la otra no tiene, se atribuye: "Según InfoGremiales..." o "Según denunció la CGT..."
- Si las fuentes se contradicen, se explicita la discrepancia y se atribuye cada versión
- No se agregan datos, cifras, fechas o afirmaciones que no estén en ninguna de las fuentes
- Si se contextualiza con información que no está en las fuentes, se marca explícitamente: "Nota editorial: ..."
- Cada fuente usada debe tener su URL verificada y aparecer en el campo `fuente`

## 3. Imagen obligatoria de la fuente

Cada noticia debe llevar una **imagen extraída de la misma página web** fuente. URL verificada HTTP 200 antes de commitear.

## 4. Título con orientación crítica

Los títulos NO reproducen el mensaje oficialista ni empresarial. Deben tener orientación crítica a favor del movimiento obrero.

**Test:** ¿este título podría haberlo escrito el ministro de Economía? Si sí, reescribir.

**Excepción:** Cuando la noticia es una conquista del movimiento obrero (un paro que frenó una medida, un fallo favorable), el título puede ser directo y positivo.

## 5. Fecha real del artículo

La fecha de cada noticia es la **fecha de publicación del artículo fuente**, no una fecha estimada del evento.

## 6. Aprobación antes de commitear

El clipping se muestra al usuario para aprobación **antes** de commitear y pushear. No se commitea sin revisión.

## 7. Diversidad de fuentes

No depender de un solo sitio. Usar múltiples fuentes. Catálogo en `biblioteca/rag/actualidad-app/clipping/SOURCES_CATALOG.md`.

Fuentes actuales:
- **Gremiales:** InfoGremiales, MundoGremial, Sonido Gremial
- **Prensa crítica:** Página/12, Tiempo Argentino, La Izquierda Diario
- **Empresariales (con advertencia):** Ámbito Financiero, La Nación, El Cronista
- **Institucionales:** OIT, SAIJ, InfoLeg
- **Organizaciones:** ALAL, MATE, ODSA-UCA
- **Redes sociales:** cuentas X/IG de gremios (FAA, SIPREBA, ATE, UOM, UATRE)

## 8. Formato

- 10-12 noticias por edición
- Bajada: ~3 líneas
- Desarrollo: ~400 palabras
- Fuente visible con link
- Tags con posición editorial: `posicion-movimiento-obrero`, `posicion-empresarial`, `posicion-judicial`, `posicion-debate`
- Frecuencia: **bisemanal** (2 ediciones por semana)

## 9. Prioridad temática

Orden de prioridad para seleccionar noticias:

1. Violencia empresarial
2. Despidos, cierres, lockout
3. Organización gremial
4. Memoria Verdad y Justicia
5. Derechos laborales
6. Salud pública
7. Ciencia
8. Corrupción sindical (bajo ranking, tratamiento condicionado, nunca como apertura)

**Corrupción sindical — reglas específicas:**
- Condicionar las afirmaciones: no presentar como hechos comprobados lo que son acusaciones
- Buscar la otra cara: declaraciones de la parte acusada, comunicados del sindicato
- Contextualizar las peleas políticas por la caja sindical
- Si no hay contracara posible, evaluar si incluir o dejar fuera
- Nunca como tema de apertura

## 10. Mirada empresarial: advertencia editorial

Cuando una nota se basa en fuentes vinculadas a intereses empresariales (estudios jurídicos empresariales, cámaras, medios empresariales), incluir advertencia editorial:

> «Este análisis refleja la perspectiva de [fuente], vinculada a los intereses empresariales.»

Tag obligatorio: `mirada-empresarial`

## 11. Citar fuente

Cada respuesta sustantiva debe citar la fuente y, si es posible, la página o sección del artículo.

## 12. Citas textuales solo si son textuales

Si se usan comillas (« »), las palabras deben ser **exactamente las de la fuente**. Si no se puede verificar palabra por palabra, es una paráfrasis y va sin comillas: "Yofra señaló que si no salen a enfrentar la ley tendrán problemas" (no «Si no salimos a enfrentar a esta ley...»).

## 13. Sin inferencias causales disfrazadas de información

No agregar cadenas causales que no están en la fuente: "La reforma eliminó multas, por lo tanto las empresas tienen menos incentivo para cumplir" es análisis, no información. Si el análisis es necesario para la comprensión, marcarlo: "Nota: la eliminación de multas reduce el costo del incumplimiento, lo que..."

## 14. No amplificar lo que la fuente no dice

Si la fuente dice "paro", escribir "paro". No agregar "con alta adhesión", "con marchas en todo el país", "con impacto en los puertos" si la fuente no lo dice. Lo que no está en la fuente, no va.

## 15. Identidades verificadas

Nombres, cargos y organizaciones deben coincidir **exactamente** con lo que dice la fuente. Si la fuente dice "uno de los secretarios generales de la CGT", no escribir "secretario general de la CGT". Si no estoy seguro del cargo exacto, atribuir: "Héctor Daer, según InfoGremiales."

## 16. Marcar dato no corroborado

Cuando un claim viene de **una sola fuente** y no se puede cruzar con otra, marcarlo: "Según informó InfoGremiales..." en vez de presentarlo como hecho establecido.

## 17. Auditar antes de entregar

Antes de mostrar el clipping al usuario, revisar **oración por oración** de cada nota contra la fuente y preguntarse: ¿de dónde sale esto? Si la respuesta es "lo sé" en vez de "lo dice la fuente en [URL]", sacar o marcar como nota editorial.

## 18. Flujo de producción

1. Claude escanea fuentes del catálogo
2. Identifica las 10-12 noticias laborales más relevantes del período
3. Para cada noticia: busca artículo(s) fuente, verifica URL (HTTP 200), extrae imagen
4. Redacta cada noticia solo con lo que dicen las fuentes
5. Auto-audita: recorre oración por oración, elimina lo no sourced
6. Muestra al usuario para aprobación
7. Usuario aprueba o pide cambios
8. Commit + push
