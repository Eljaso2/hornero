import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'subPeriodo',
  title: 'Sub-período',
  type: 'object',
  fields: [
    defineField({ name: 'titulo', title: 'Nombre', type: 'string', validation: (Rule: any) => Rule.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'titulo', maxLength: 80 } }),
    defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 2 }),
    defineField({ name: 'anioInicio', title: 'Año inicio', type: 'number' }),
    defineField({ name: 'anioFin', title: 'Año fin', type: 'number' }),
    defineField({
      name: 'subPeriodos',
      title: 'Sub-períodos',
      type: 'array',
      of: [{ type: 'subPeriodo' }],
      description: 'Subdivisiones dentro de este sub-período (anidamiento recursivo)',
    }),
  ],
  preview: {
    select: { title: 'titulo', inicio: 'anioInicio', fin: 'anioFin', subCount: 'subPeriodos' },
    prepare({ title, inicio, fin, subCount }: { title?: string; inicio?: number; fin?: number; subCount?: any[] }) {
      const range = inicio ? `${inicio}${fin ? `-${fin}` : '+'}` : ''
      const subs = subCount?.length ? ` · ${subCount.length} sub` : ''
      return { title, subtitle: range + subs }
    },
  },
})
