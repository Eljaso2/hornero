# Hornero
## Construcción soberana de conocimiento sobre las clases trabajadoras y las empresas

---

### Presentación

Hornero es una plataforma de inteligencia artificial que reúne, procesa y devuelve información sobre la historia y el presente de las y los trabajadores y las empresas en el país, a partir de los intereses y preguntas de las clases trabajadoras

La interacción se hace a través de chats con modelos de lenguaje abiertos: el usuario —principalmente trabajadores, periodistas e investigadores— pregunta con sus palabras, interactúa con problemas, obtiene respuestas fundadas en las fuentes del repositorio. 

La APP funciona a partir de un *repositorio* cuyas fuentes son documentos oficiales y sindicales, prensa comercial y especializada e investigaciones científicas y memorias sobre el campo del trabajo y las empresas.

> Si los trabajadores ya le preguntan a ChatGPT sobre sus derechos y sus condiciones, la pregunta no es si van a usar IA, sino quién construye la herramienta, con qué conocimiento y bajo qué control.

**Complementariedad.** Hornero puede además facilitar la  comunicación interna de las organizaciones obreras, pero la organización sindical se construye cara a cara. Hornero no reemplaza ese contacto: lo alimenta. Es un recurso que complementa el trabajo político, no lo sustituye.

---

### El repositorio: 

**Método de organización y construcción**

El repositorio es el cuerpo de documentos con los que Hornero construye sus respuestas. Se alimenta de tres actores:

- **Investigadores:** producen y curan las fuentes académicas, históricas y analíticas. Libros, artículos, tesis, documentos de archivo — cada uno hay que localizarlo, verificarlo, decidir en qué categoría va y qué peso tiene. Es trabajo académico y político.
- **Organizaciones (sindicatos, federaciones):** aportan documentos internos, informes, actas, comunicados, reportes de situación. También cargan información cotidiana: lo que el delegado ve en la planta, lo que la conducción necesita saber para la negociación.

**Qué hay en el repositorio:**

- **Producciones académicas:** libros, artículos, tesis, compilaciones, documentos de archivo.
- **Normativa:** leyes, decretos, convenios colectivos, resoluciones ministeriales, jurisprudencia.
- **Documentos de organizaciones:** actas, comunicados, periódicos gremiales, informes sindicales.
- **Datos y estadísticas:** series del INDEC, Ministerio de Trabajo y otros organismos, registros laborales.
- **Documentación empresarial:** balances, informes de RSE, registros públicos, documentación judicial.
- **Prensa:** clipping periodístico, columnas de opinión, notas de actualidad laboral.
- **Informes de base:** reportes de situación y observaciones cargados por trabajadores y delegados desde las plantas.


Todo está organizado por sector (aceiteros, prensa, metalúrgicos, etc.) para priorizar las fuentes del sector del usuario. Se construye de a poco: con dos o tres sectores con información robusta, la herramienta ya es útil. Cada gremio que aporta documentos enriquece la base para todos.

---

### Funciones I: Qué contenido se puede obtener 

#### Clases trabajadoras

- **Cómo somos.** Composición, fracciones, condiciones de vida, transformaciones de la clase trabajadora. Datos organizados con categorías del campo obrero, pensados para quien negocia y organiza.
- **Historia obrera.** Luchas, lockouts, huelgas, respuesta empresarial y estatal, referentes: datos, contexto, conexión con el presente. Conocimiento vivo, no enciclopedismo.
- **Derechos y normas.** Qué dicen las leyes, los convenios, las actas, la jurisprudencia. Comparación entre sectores, cláusulas abusivas o progresivas, conflicto en contexto histórico.
- **Condición obrera actual.** Salario, empleo, informalidad, distribución del ingreso, coyuntura política y económica. Datos del período organizados con contexto.

#### Empresas

- **Comportamiento empresarial.** Cómo piensa y actúa el empresario: estrategias de control, lockout, campañas comunicacionales, RSE, interacción con otros actores, patrones que se repiten. La violencia empresarial es parte del comportamiento: despidos antisindicales, precarización, complicidad con la represión, violación de derechos humanos y convenios OIT. Índice por empresa, sector y región.

#### Estado

- **Actuación del Estado.** Legislación y políticas que condicionan las relaciones laborales. Intervención o ausencia del Estado en conflictos. Datos oficiales sobre empleo, salario, distribución. Acciones u omisiones frente al comportamiento empresarial. 

### Funciones II: Un sistema de comunicación interna

- **Informes desde las bases hacia las direcciones.** El delegado carga lo que observa en la planta —condiciones, cambios, conflictos, comportamiento empresarial—. El sistema procesa esa información, la etiqueta, la organiza por tema y por sector. La conducción accede a una radiografía actualizada del conflicto sin esperar a la asamblea. Los informes suben de grado: observación del trabajador, informe del delegado, consolidación del secretario general, cada nivel confirma, completa y enriquece lo que viene de abajo.

### Funciones III: Un sistema de comunicación externa

- **Asesor de comunicación.** Hornero tiene un actor especializado en comunicación que ayuda a producir contenidos: notas, comunicados, columnas, hilos para redes, guiones para audio o video. El asesor de comunicación trabaja con las fuentes del repositorio y con la información de coyuntura para proponer ángulos, estructurar textos, buscar datos que fortalezcan el mensaje. No escribe en lugar del periodista o del dirigente: propone, sugiere, ordena. La decisión editorial es siempre del actor sindical.

### Funciones IV: Clipping y formación cotidiana

- **Clipping de prensa semanal.** Cada semana se seleccionan, organizan y publican las noticias laborales del período con contexto político y económico. El clipping no es un acumulado de links: cada noticia lleva una bajada que sitúa el hecho, su significado y sus actores. Es una herramienta de formación cotidiana para el trabajador que quiere entender qué pasa en su sector y en el conjunto del movimiento obrero.
- **Informes económicos y estadísticos.** Datos sobre empleo, salario, distribución del ingreso, canasta básica, inflación, informalidad — organizados con categorías del campo obrero y presentados en lenguaje claro. No son fríos: cada dato se conecta con la coyuntura y con los conflictos en curso.
- **El clipping alimenta el repositorio.** Lo que se publica en el clipping queda disponible para las consultas del asistente. Un trabajador que pregunta por un conflicto reciente encuentra no solo las fuentes históricas sino también la cobertura periodística y los datos económicos del momento. El clipping es simultáneamente una función de comunicación, una herramienta de formación y una forma de enriquecer el repositorio con información actual.

---

#### Cómo está montada la APP

Hornero funciona hoy con tres componentes:

1. **Frontend (GitHub Pages).** La app es una PWA —una página web que se instala como aplicación en el celular— construida con componentes web (Lit). No tiene servidor propio: se aloja gratis en GitHub Pages. Cada vez que subimos cambios al repositorio, la app se actualiza automáticamente. 

2. **Backend (Render).** GitHub Pages solo puede mostrar páginas estáticas: archivos HTML, CSS, JavaScript que ya están escritos. No puede ejecutar programas. Para que el chat funcione hace falta un programa que procese la pregunta, busque en las fuentes, arme el prompt y se comunique con el modelo de lenguaje. Eso no lo puede hacer GitHub. Ese programa corre en Render, otra plataforma que sí puede ejecutar código. El programa está escrito en código Python, con funciones y órdenes generales y específicas. Cada cambio que hacemos en las reglas, en las instrucciones de los actores, en la forma de buscar, es programación. El programa se modifica constantemente a medida que ajustamos el sistema.

3. **Modelo de lenguaje (Claude / Anthropic).** El programa en Render hace la parte mecánica: buscar fuentes, armar el prompt, mandarlo. Pero no genera la respuesta — no "escribe" lo que lee el usuario. Eso lo hace el modelo de lenguaje. El modelo es un programa distinto, mucho más grande, que corre en los servidores de Anthropic (la empresa que desarrolló Claude). Recibe el prompt que armó nuestro programa y genera texto: es lo que el usuario lee como respuesta. El modelo no "sabe" nada por sí mismo sobre los temas: responde con lo que le mandamos en el prompt. Si en el prompt van las fuentes correctas, la respuesta es fundada; si no van, el modelo inventa o responde genérico. Por eso el trabajo de curaduría y de ingeniería del prompt es tan importante: la calidad de la respuesta depende de la calidad de lo que entra.

El acierto y el error pueden venir de cualquiera de las dos instancias. Si el programa en Render no encuentra las fuentes correctas —porque le faltan sinónimos, porque la categoría está mal, porque el chunk es demasiado grande o demasiado chico—, la respuesta va a ser pobre o genérica, aunque el modelo funcione bien. Si el programa busca bien pero el modelo no sigue las instrucciones del prompt —inventa un dato, no cita la fuente, responde en un tono que no corresponde—, la respuesta también falla. Por eso el sistema se ajusta en los dos niveles: mejoramos la búsqueda (cómo encuentra las fuentes) y mejoramos el prompt (cómo se las presenta al modelo).

#### Cómo busca

Cuando el usuario hace una pregunta, el sistema:

1. **Recupera fuentes.** El programa busca en el repositorio de chunks —fragmentos de texto de unas 2000 caracteres cada uno—. Busca por palabras clave: si el usuario pregunta por "lockout", el programa busca qué chunks contienen esa palabra y palabras relacionadas (huelga, paro, patronal). Además prioriza: si el usuario es de un sector determinado, los chunks de ese sector aparecen primero. Hoy la búsqueda es por texto; hay métodos más sofisticados (que convierten el texto en números y buscan por similitud matemática) que no estamos usando todavía pero que se pueden incorporar cuando la base sea más grande. El repositorio tiene hoy unos 3.700 chunks provenientes de 81 archivos, organizados por categoría (investigaciones, fuentes primarias, leyes laborales, convenios colectivos, actualidad, etc.).

2. **Arma el prompt.** Las fuentes recuperadas se insertan en un prompt que incluye: las instrucciones de rol (quién responde, cómo habla, qué reglas sigue), las fuentes relevantes, y la pregunta del usuario. El prompt es el corazón del sistema: define la personalidad, los límites, la forma de citar, las reglas de derivación entre actores. Es lo que hace que la respuesta suene como un compañero y no como un ChatGPT genérico.

3. **Genera la respuesta.** El modelo de lenguaje lee ese prompt y genera la respuesta, citando las fuentes, derivando al actor correcto si la pregunta no es de su dominio, o diciendo "no tengo datos sobre eso en mis fuentes" si no hay información.

#### El trabajo que implica

El sistema no se alimenta solo. Hay un trabajo constante de tres tipos:

**Curaduría de fuentes.** Conseguir los documentos, evaluar su relevancia, decidir si entran al repositorio. Un libro de historia obrera, un CCT, un informe de violencia empresarial, un artículo académico — cada uno hay que localizarlo, verificarlo, decidir en qué categoría va y qué peso tiene. Esto lo hacemos nosotros como investigadores: es trabajo académico y político, no técnico.

**Ingeniería de textos.** Una vez que el documento entra, hay que transformarlo en algo que el sistema pueda usar. Los PDFs se convierten a texto plano (Markdown), se limpian, se corrigen errores de OCR, se estructuran con encabezados. Después se cortan en chunks — fragmentos lo suficientemente chicos para que la búsqueda los encuentre pero lo suficientemente grandes para que conserven contexto. Cada chunk lleva metadatos: autor, año, categoría, tipo de fuente. Es un trabajo artesanal: un libro de 400 páginas puede llevar varias horas de procesamiento.

**Ingeniería de respuestas.** El prompt es donde se define cómo responde el sistema. Hay que escribir las instrucciones de cada actor (el compañero, el abogado, la historiadora, el sociólogo), definir las reglas de derivación, los límites de cada rol, la forma de citar, el tono. Y hay que probar: hacer consultas, ver qué responde, corregir el prompt, volver a probar. Un cambio en una regla del prompt puede mejorar la respuesta en un tema y empeorarla en otro. Es iterativo y no se termina nunca — siempre hay algo que ajustar.

#### Costos

| Componente | Costo actual | Nota |
|---|---|---|
| GitHub Pages | Gratis | Hosting del frontend |
| Render (plan gratuito) | Gratis | Se congela tras 15 min de inactividad; 750 horas/mes |
| Claude API (Anthropic) | ~USD 5–15/mes | Dependiendo del uso. Haiku es el modelo más económico de la familia Claude |
| Dominio propio | ~USD 10/año | Opcional; hoy usa github.io |

El costo mensual de la prueba piloto está en el rango de **USD 5–15** por la API de Claude. Si el uso crece, el costo de la API escala proporcionalmente. Render gratuito alcanza para uso piloto; un plan pago (USD 7/mes) eliminaría el tiempo de espera en frío. Para pasar a servidores propios —la meta de soberanía— el costo estimado de un VPS en Argentina es de USD 15–30/mes, más el costo de correr un modelo abierto localmente (requiere GPU, que encarece significativamente).

---

**Hornero es una plataforma de IA que reúne y procesa información sobre las clases trabajadoras y las empresas desde la mirada de las clases obreras.** Incorpora, procesa y gestiona información sobre quiénes somos los que trabajamos, cómo nos organizamos, qué historia cargamos — y sobre cómo piensan y actúan las empresas, qué patrones de violencia repiten, qué esconden detrás de la RSE y el balance. Pertenece al Hub de Tecnología Soberana del Instituto Tricontinental y crece con cada documento, cada gremio y cada trabajador que lo usa.
