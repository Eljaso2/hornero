# Seminario Permanente de Historia del Norte de Santa Fe — Instrucciones

## Estructura del proyecto

```
seminario/
├── CLAUDE.md                              # Este archivo: instrucciones de trabajo
├── README.md                              # Presentación general
├── WORKFLOW.md                            # Metodología de documentación
├── notes/
│   ├── programa-academico.md              # ÍNDICE CENTRAL: programa completo con unidades y bibliografía
│   └── encuentros/
│       ├── encuentro-01-presentacion.md
│       ├── encuentro-02-territorio-en-disputa.md
│       ├── encuentro-03-auge-industrial-crisis-masacre.md
│       ├── encuentro-04-gran-familia-forestal-control-social.md
│       ├── encuentro-05-lockout-derrota-obrera-nuevos-actores.md
│       ├── encuentro-06-fin-de-una-era-exodo.md
│       ├── encuentro-07-ligas-agrarias-represion.md
│       └── encuentro-08-reparar-narrativas-memoria-justicia.md
└── presentaciones/                        # HTML + imágenes para clases
```

## Protocolo de carga de nuevo material

Cuando el usuario encuentre nuevo material (bibliografía, fuentes, documentos, artículos, libros, etc.), seguir este protocolo:

### 1. Identificar destino
- Determinar a qué **Unidad** (I–VI) y **Encuentro** (1–8) pertenece el material.
- Determinar la **categoría**: bibliografía específica, bibliografía general, fuente, o sección especial (novelas, cine, memorias, etc.).

### 2. Cargar en programa-academico.md
- Agregar la referencia completa (formato APA) en la sección correspondiente de `notes/programa-academico.md`.
- Si el material cruza varias unidades, agregarlo en todas las que corresponda, con una nota `→ ver también U-X`.

### 3. Cargar en encuentro correspondiente
- Si el encuentro tiene guía-guión desarrollada, agregar el material en la sección pertinente (bibliografía del momento, fuentes para trabajo con fuentes, etc.).
- Si el encuentro está en esqueleto, agregar al final como `## Material nuevo pendiente de integrar`.

### 4. Commit
- Un commit por cada material o lote de materiales cargados.
- Mensaje: `Seminario: agregar [tipo] en U-X — [apellido autor]`

### Formato de referencia
- Bibliografía académica: formato APA completo (Autor. (Año). Título. Editorial/Revista. URL si disponible).
- Fuentes primarias: autor, título, año, archivo/institución, signatura si existe.
- Fuentes audiovisuales: director/a, año, título, formato, URL.
- Novelas/cuentos/poesía: igual que bibliografía académica, pero en la subsección correspondiente.

## Unidades temáticas (índice rápido)

| Unidad | Período | Tema | Encuentros |
|--------|---------|------|------------|
| I | — | La historia-problema. La Forestal como sinécdoque | 1 |
| II | 1870–1890 | Del dominio indígena al Chaco santafesino | 2 |
| III | 1890–1921 | Auge industrial, crisis y masacre | 3 |
| IV | 1922–1952 | De La Forestal "benefactora" al peronismo | 4 y 5 |
| V | 1953–1983 | Deslocalización, éxodo, reconfiguración y represión | 6 y 7 |
| VI | — | Reparar desde las narrativas: memoria y justicia | 8 |

## Reglas

1. **Nunca inventar datos bibliográficos.** Si falta algún dato (año, editorial, URL), cargar lo que haya y marcar `[dato faltante]`.
2. **No duplicar.** Antes de agregar, buscar en `programa-academico.md` si la referencia ya existe (puede estar en otra unidad).
3. **Si el usuario no especifica unidad**, inferir por contenido temático y confirmar antes de cargar.
4. **Las guías-guión de los encuentros son documentos vivos**: cuando se agrega bibliografía nueva relevante para un encuentro que ya tiene guía, integrarla en el momento bibliográfico o de fuentes correspondiente, no solo apilarla al final.
5. **Comunicar siempre**: al terminar la carga, indicar exactamente dónde se agregó el material.
