import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'enteProductor',
  title: 'Ente productor',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Nombre', type: 'string', validation: (Rule: any) => Rule.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'titulo', maxLength: 80 }, validation: (Rule: any) => Rule.required() }),
    defineField({ name: 'descripcion', title: 'Descripción', type: 'text', rows: 3 }),
    defineField({
      name: 'nombrePopular',
      title: 'Nombre popular',
      type: 'string',
      description: 'Ej: "La Forestal" (nombre popular) vs. "The Forestal Land, Timber and Railways Company Limited" (oficial)',
    }),
    defineField({
      name: 'nombreLegal',
      title: 'Nombre legal / oficial',
      type: 'string',
      description: 'Razón social completa tal como aparece en documentos legales',
    }),
    defineField({
      name: 'tipoEnte',
      title: 'Tipo de ente',
      type: 'string',
      options: {
        list: [
          { title: 'Persona', value: 'persona' },
          { title: 'Familia', value: 'familia' },
          { title: 'Empresa privada', value: 'empresa-privada' },
          { title: 'Empresa estatal', value: 'empresa-estatal' },
          { title: 'Organismo gubernamental', value: 'organismo-gubernamental' },
          { title: 'Sindicato', value: 'sindicato' },
          { title: 'Institución académica', value: 'institucion-academica' },
          { title: 'Organismo internacional', value: 'organismo-internacional' },
          { title: 'Otro', value: 'otro' },
        ],
      },
    }),
    defineField({ name: 'orden', title: 'Orden', type: 'number', hidden: true }),
  ],
  preview: {
    select: { title: 'titulo', popular: 'nombrePopular', oficial: 'nombreLegal' },
    prepare({ title, popular, oficial }: { title?: string; popular?: string; oficial?: string }) {
      return { title, subtitle: popular || oficial }
    },
  },
})
