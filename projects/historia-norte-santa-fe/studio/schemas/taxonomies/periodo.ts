import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'periodo',
  title: 'Período histórico',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Nombre', type: 'string', validation: (Rule: any) => Rule.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'titulo', maxLength: 80 }, validation: (Rule: any) => Rule.required() }),
    defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 3 }),
    defineField({ name: 'nombrePopular', title: 'Nombre popular', type: 'string', description: 'Ej: "La era del tanino", "Los años forestales"' }),
    defineField({ name: 'nombreOriginal', title: 'Nombres en archivos', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'anioInicio', title: 'Año inicio', type: 'number', description: 'Año aproximado de inicio del período' }),
    defineField({ name: 'anioFin', title: 'Año fin', type: 'number' }),
    defineField({
      name: 'unidadSeminario',
      title: 'Unidad del seminario',
      type: 'string',
      description: 'Referencia a la unidad del programa académico (ej: "Unidad III")',
    }),
    defineField({ name: 'orden', title: 'Orden', type: 'number', hidden: true }),
  ],
  preview: {
    select: { title: 'titulo', inicio: 'anioInicio', fin: 'anioFin' },
    prepare({ title, inicio, fin }: { title?: string; inicio?: number; fin?: number }) {
      const range = inicio ? `${inicio}${fin ? `-${fin}` : '+'}` : ''
      return { title, subtitle: range }
    },
  },
})
