import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'documento',
  title: 'Documento',
  type: 'document',
  fields: [
    // === CAPA CURADA (research layer) ===
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'titulo', maxLength: 120 },
      validation: (Rule: any) => Rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 4,
      description: 'Descripción curada del documento. Sin narrativa: solo datos y contexto.',
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha',
      type: 'fechaRango',
      description: 'Fecha del documento. Usar "Fecha para mostrar" para textos como "c. 1903" o "Fines de 1920".',
    }),
    // Cross-cutting taxonomy references
    defineField({
      name: 'regiones',
      title: 'Regiones',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'region' }] }],
    }),
    defineField({
      name: 'localidades',
      title: 'Localidades',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'localidad' }] }],
    }),
    defineField({
      name: 'periodos',
      title: 'Períodos históricos',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'periodo' }] }],
    }),
    defineField({
      name: 'tiposDocumento',
      title: 'Tipos de documento',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'tipoDocumento' }] }],
      validation: (Rule: any) => Rule.required().min(1),
    }),
    defineField({
      name: 'entesProductores',
      title: 'Entes productores',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'enteProductor' }] }],
    }),
    defineField({
      name: 'temas',
      title: 'Temas',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'tema' }] }],
    }),
    defineField({
      name: 'formatosSalida',
      title: 'Formatos de salida',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'formatoSalida' }] }],
    }),
    // Politicized provenance (Digital Benin pattern)
    defineField({
      name: 'actores',
      title: 'Actores involucrados',
      type: 'array',
      of: [{ type: 'actorConRol' }],
      description: 'Personas u organizaciones con rol en la producción o contenido del documento',
    }),
    // Digital assets
    defineField({
      name: 'archivos',
      title: 'Archivos digitales',
      type: 'array',
      of: [{ type: 'image' }, { type: 'file' }],
      description: 'Imágenes, PDFs, u otros archivos adjuntos al documento',
    }),
    // Access level
    defineField({
      name: 'nivelAcceso',
      title: 'Nivel de acceso',
      type: 'string',
      options: {
        list: [
          { title: 'Público', value: 'publico' },
          { title: 'Restringido', value: 'restringido' },
          { title: 'Confidencial', value: 'confidencial' },
        ],
      },
      initialValue: 'publico',
      validation: (Rule: any) => Rule.required(),
    }),
    // Narrative link (explicit, not embedded)
    defineField({
      name: 'narrativa',
      title: 'Narrativa asociada',
      type: 'reference',
      to: [{ type: 'narrativa' }],
      description: 'Narrativa que contextualiza este documento (vínculo explícito, no narrativa embebida)',
    }),
    // Transcription
    defineField({
      name: 'transcripcion',
      title: 'Transcripción',
      type: 'text',
      rows: 6,
      description: 'Transcripción textual del documento (si aplica)',
    }),

    // === CAPA ARCHIVO DE ORIGEN (raw layer - never alter) ===
    defineField({
      name: 'fuenteArchivo',
      title: 'Archivo de origen',
      type: 'string',
      description: 'Nombre del archivo o fondo de donde proviene el documento (ej: "Archivo General de la Provincia de Santa Fe")',
    }),
    defineField({
      name: 'referenciaArchivo',
      title: 'Referencia del archivo',
      type: 'string',
      description: 'Signatura o referencia dentro del archivo de origen (ej: "Exp. N 20, 1921")',
    }),
    defineField({
      name: 'datosOriginales',
      title: 'Datos originales del archivo',
      type: 'array',
      of: [{ type: 'datoOriginal' }],
      description: 'Datos tal cual aparecen en el archivo de origen. Nunca alterar una vez ingresados.',
    }),
  ],
  preview: {
    select: {
      titulo: 'titulo',
      fechaDisplay: 'fecha.fechaDisplay',
      fechaInicio: 'fecha.fechaInicio',
      tipo0: 'tiposDocumento.0.titulo',
    },
    prepare({ titulo, fechaDisplay, fechaInicio, tipo0 }: { titulo?: string; fechaDisplay?: string; fechaInicio?: string; tipo0?: string }) {
      return {
        title: titulo,
        subtitle: [tipo0, fechaDisplay || fechaInicio].filter(Boolean).join(' · '),
      }
    },
  },
})
