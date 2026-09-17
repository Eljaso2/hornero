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
      name: 'subPeriodos',
      title: 'Sub-períodos',
      type: 'array',
      of: [{ type: 'subPeriodo' }],
      description: 'Subdivisiones dentro de este período (ej: "Huelga de 1921", "Represión y patronal" dentro de "Auge industrial y masacre")',
    }),
    defineField({
      name: 'unidadSeminario',
      title: 'Unidad del seminario',
      type: 'string',
      description: 'Referencia a la unidad del programa académico (ej: "Unidad III")',
    }),
    defineField({ name: 'orden', title: 'Orden', type: 'number', hidden: true }),
  ],
  preview: {
    select: { title: 'titulo', inicio: 'anioInicio', fin: 'anioFin', subCount: 'subPeriodos' },
    prepare({ title, inicio, fin, subCount }: { title?: string; inicio?: number; fin?: number; subCount?: any[] }) {
      const range = inicio ? `${inicio}${fin ? `-${fin}` : '+'}` : ''
      const subs = subCount?.length ? ` · ${subCount.length} sub-período${subCount.length > 1 ? 's' : ''}` : ''
      return { title, subtitle: range + subs }
    },
  },
})
