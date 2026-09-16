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

        // --- Taxonomies ---
        S.listItem()
          .title('Taxonomías')
          .child(
            S.list()
              .title('Taxonomías')
              .items([
                S.documentTypeListItem('region').title('Regiones'),
                S.documentTypeListItem('localidad').title('Localidades'),
                S.documentTypeListItem('periodo').title('Períodos'),
                S.documentTypeListItem('tipoDocumento').title('Tipos de documento'),
                S.documentTypeListItem('enteProductor').title('Entes productores'),
                S.documentTypeListItem('tema').title('Temas'),
                S.documentTypeListItem('formatoSalida').title('Formatos de salida'),
              ])
          ),
      ]),
})
