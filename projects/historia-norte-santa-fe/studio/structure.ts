import { structureTool } from 'sanity/structure'

export const structure = structureTool({
  structure: (S) =>
    S.list()
      .title('Archivo')
      .items([
        // --- Sitio (singleton) ---
        S.listItem()
          .title('Sitio')
          .icon(() => '⚙️')
          .child(
            S.document()
              .schemaType('siteSettings')
              .documentId('site-settings')
              .title('Configuración del sitio')
          ),

        S.divider(),

        // --- Core documents ---
        S.documentTypeListItem('documento').title('Documentos'),
        S.documentTypeListItem('narrativa').title('Narrativas'),
        S.documentTypeListItem('actor').title('Actores'),

        S.divider(),

        // --- Taxonomies (using documentTypeList with explicit views to keep list panel) ---
        S.listItem()
          .title('Taxonomías')
          .child(
            S.list()
              .title('Taxonomías')
              .items([
                S.listItem()
                  .title('Regiones')
                  .child(
                    S.documentTypeList('region')
                      .title('Regiones')
                      .defaultOrdering([{ field: 'orden', direction: 'asc' }])
                  ),
                S.listItem()
                  .title('Localidades')
                  .child(
                    S.documentTypeList('localidad')
                      .title('Localidades')
                      .defaultOrdering([{ field: 'orden', direction: 'asc' }])
                  ),
                S.listItem()
                  .title('Tiempo')
                  .child(
                    S.documentTypeList('periodo')
                      .title('Períodos y sub-períodos')
                      .defaultOrdering([{ field: 'anioInicio', direction: 'asc' }])
                  ),
                S.listItem()
                  .title('Tipos de documento')
                  .child(
                    S.documentTypeList('tipoDocumento')
                      .title('Tipos de documento')
                      .defaultOrdering([{ field: 'orden', direction: 'asc' }])
                  ),
                S.listItem()
                  .title('Entes productores')
                  .child(
                    S.documentTypeList('enteProductor')
                      .title('Entes productores')
                  ),
                S.listItem()
                  .title('Instituciones de custodia')
                  .child(
                    S.documentTypeList('institucionCustodia')
                      .title('Instituciones de custodia')
                  ),
                S.listItem()
                  .title('Temas')
                  .child(
                    S.documentTypeList('tema')
                      .title('Temas')
                      .defaultOrdering([{ field: 'orden', direction: 'asc' }])
                  ),
                S.listItem()
                  .title('Formatos de salida')
                  .child(
                    S.documentTypeList('formatoSalida')
                      .title('Formatos de salida')
                  ),
              ])
          ),
      ]),
})
