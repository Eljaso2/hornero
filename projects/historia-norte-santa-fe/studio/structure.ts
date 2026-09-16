import { definePlugin } from 'sanity'
import { structureTool } from 'sanity/structure'

const structurePlugin = definePlugin(() => {
  return {
    name: 'historia-norte-structure',
    tools: [
      structureTool({
        structure: (S) =>
          S.list()
            .title('Archivo')
            .items([
              // --- Core documents ---
              S.listItem()
                .title('Documentos')
                .schemaType('documento')
                .child(
                  S.documentList()
                    .title('Todos los documentos')
                    .menuItems(S.documentTypeList('documento').getMenuItems())
                    .defaultOrdering([{ field: 'fecha.fechaInicio', direction: 'desc' }])
                ),
              S.listItem()
                .title('Narrativas')
                .schemaType('narrativa')
                .child(S.documentTypeList('narrativa').title('Narrativas')),

              S.divider(),

              // --- Catalog views: filtered by taxonomy ---
              S.listItem()
                .title('Catálogo por tipo')
                .child(
                  S.documentTypeList('tipoDocumento')
                    .title('Tipos de documento')
                    .child((tipoId) =>
                      S.documentList()
                        .title('Documentos por tipo')
                        .filter('_type == "documento" && $tipoId in tiposDocumento[]._ref')
                        .params({ tipoId })
                        .schemaType('documento')
                    )
                ),
              S.listItem()
                .title('Catálogo por período')
                .child(
                  S.documentTypeList('periodo')
                    .title('Períodos')
                    .child((periodoId) =>
                      S.documentList()
                        .title('Documentos por período')
                        .filter('_type == "documento" && $periodoId in periodos[]._ref')
                        .params({ periodoId })
                        .schemaType('documento')
                    )
                ),
              S.listItem()
                .title('Catálogo por región')
                .child(
                  S.documentTypeList('region')
                    .title('Regiones')
                    .child((regionId) =>
                      S.documentList()
                        .title('Documentos por región')
                        .filter('_type == "documento" && $regionId in regiones[]._ref')
                        .params({ regionId })
                        .schemaType('documento')
                    )
                ),
              S.listItem()
                .title('Catálogo por tema')
                .child(
                  S.documentTypeList('tema')
                    .title('Temas')
                    .child((temaId) =>
                      S.documentList()
                        .title('Documentos por tema')
                        .filter('_type == "documento" && $temaId in temas[]._ref')
                        .params({ temaId })
                        .schemaType('documento')
                    )
                ),

              S.divider(),

              // --- Actors ---
              S.listItem()
                .title('Actores')
                .schemaType('actor')
                .child(S.documentTypeList('actor').title('Actores')),

              S.divider(),

              // --- Taxonomies ---
              S.listItem()
                .title('Taxonomías')
                .child(
                  S.list()
                    .title('Taxonomías')
                    .items([
                      S.listItem().title('Regiones').child(S.documentTypeList('region').title('Regiones')),
                      S.listItem().title('Localidades').child(S.documentTypeList('localidad').title('Localidades')),
                      S.listItem().title('Períodos').child(S.documentTypeList('periodo').title('Períodos')),
                      S.listItem().title('Tipos de documento').child(S.documentTypeList('tipoDocumento').title('Tipos de documento')),
                      S.listItem().title('Entes productores').child(S.documentTypeList('enteProductor').title('Entes productores')),
                      S.listItem().title('Temas').child(S.documentTypeList('tema').title('Temas')),
                      S.listItem().title('Formatos de salida').child(S.documentTypeList('formatoSalida').title('Formatos de salida')),
                    ])
                ),
            ]),
      }),
    ],
  }
})

export default structurePlugin
