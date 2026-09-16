import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Configuración del sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'destacadoDocumento',
      title: 'Documento destacado',
      type: 'reference',
      to: [{ type: 'documento' }],
      description: 'Documento que aparece en la portada del sitio. Solo uno a la vez.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'destacadoVolanta',
      title: 'Volanta',
      type: 'string',
      description: 'Texto chico arriba del título (ej: "Archivo destacado", "Fuentes primarias"). Si queda vacío, usa "Archivo destacado".',
      initialValue: 'Archivo destacado',
    }),
    defineField({
      name: 'destacadoTitulo',
      title: 'Título',
      type: 'string',
      description: 'Título del destacado. Si queda vacío, usa el título del documento.',
    }),
    defineField({
      name: 'destacadoBajada',
      title: 'Bajada',
      type: 'text',
      rows: 3,
      description: 'Descripción corta debajo del título. Si queda vacía, usa la descripción del documento.',
    }),
    defineField({
      name: 'destacadoImagen',
      title: 'Imagen',
      type: 'image',
      options: { hotspot: true },
      description: 'Imagen del destacado en la portada. Si queda vacía, usa la primera imagen del documento.',
    }),
  ],
  preview: {
    select: {
      volanta: 'destacadoVolanta',
      titulo: 'destacadoTitulo',
      documentoTitulo: 'destacadoDocumento.titulo',
    },
    prepare({ volanta, titulo, documentoTitulo }) {
      return {
        title: titulo || documentoTitulo || 'Sin documento destacado',
        subtitle: volanta || 'Archivo destacado',
      }
    },
  },
})
