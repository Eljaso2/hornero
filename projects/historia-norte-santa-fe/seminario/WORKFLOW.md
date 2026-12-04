# Workflow - Seminario Historia del Norte de Santa Fe

## Propósito
Documentar la estructura pedagógica, metodología de enseñanza y conexiones temáticas del seminario sobre la historia del norte de Santa Fe, desde la presentación hasta memoria y justicia.

## Estructura de Encuentros

### Progresión Temática
El seminario sigue una progresión histórica que explora:
1. **Introducción** → Presentación general del territorio
2. **Territorio en disputa** → Conflictos fundacionales
3. **Auge y crisis** → Desarrollo industrial y momentos clave
4. **Estructuras sociales** → Organización de la sociedad
5. **Conflictividad obrera** → Lockout y transformaciones
6. **Transiciones** → Fin de ciclos, cambios estructurales
7. **Movimientos contemporáneos** → Ligas agrarias y represión
8. **Memoria y justicia** → Síntesis y reparación narrativa

## Metodología de Documentación

### Por cada encuentro
- **Temas principales**: Conceptos clave abordados
- **Actores clave**: Individuos, grupos, instituciones relevantes
- **Preguntas abiertas**: Interrogantes no resueltos
- **Conexiones**: Relaciones con encuentros anteriores/posteriores
- **Fuentes mencionadas**: Referencias académicas, documentales, testimonios

### Estructura de archivos
```
notes/
├── programa-academico.md (índice general)
└── encuentros/
    └── encuentro-XX-titulo.md
```

## Objetivos del Seminario
- Comprender la historia regional desde perspectiva local
- Analizar procesos de conflictividad y resistencia
- Conectar historia pasada con memoria presente
- Desarrollar pensamiento crítico sobre narrativas históricas

## Protocolo de carga de nuevo material

Ver instrucciones completas en `CLAUDE.md`.

### Flujo
1. Usuario pasa material → identificar Unidad + categoría (bib. específica/general/fuente/especial)
2. Cargar en `notes/programa-academico.md` (índice central)
3. Cargar en `notes/encuentros/encuentro-XX-*.md` (guía correspondiente)
4. Commit: `Seminario: agregar [tipo] en U-X — [apellido autor]`

## Actualizaciones
Revisar y actualizar este workflow según evolucione el seminario.

## Conexión local
El proyecto "Seminario Historia del Norte de Santa Fe" está conectado a la carpeta local:

/Users/eljaso/Documents/Trabajo/Docencia/Seminaro historia norte de santa fe

Nota: esta entrada sólo documenta la ruta local. Para que GitHub Actions u otros servicios accedan a esa carpeta desde este repositorio se requiere un runner self-hosted o un script de sincronización local. Aquí sólo queda registrada la conexión.
