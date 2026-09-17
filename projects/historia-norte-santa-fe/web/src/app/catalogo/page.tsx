import { client } from '@/lib/sanity'
import { ALL_DOCUMENTOS, ALL_REGIONES, ALL_LOCALIDADES, ALL_PERIODOS, ALL_TIPOS_DOCUMENTO, ALL_TEMAS } from '@/lib/queries'
import { DocumentCatalog } from '@/components/DocumentCatalog'

export const revalidate = 60

export default async function CatalogoPage() {
  const [documentos, regiones, localidades, periodos, tiposDocumento, temas] = await Promise.all([
    client.fetch(ALL_DOCUMENTOS),
    client.fetch(ALL_REGIONES),
    client.fetch(ALL_LOCALIDADES),
    client.fetch(ALL_PERIODOS),
    client.fetch(ALL_TIPOS_DOCUMENTO),
    client.fetch(ALL_TEMAS),
  ])

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Section cover (Digital Benin: gold bg, white text) */}
      <section className="section-cover">
        <div className="cover-inner">
          <div className="cover-label">Archivo Documental</div>
          <h1 className="cover-title">Catálogo</h1>
          <p className="cover-desc">
            Explorá los documentos por región, localidad, período, tipo o tema. Filtros cruzados para investigadores.
          </p>
        </div>
      </section>

      {/* Catalog content */}
      <div className="section-body" style={{ paddingTop: '2rem' }}>
        <DocumentCatalog
          documentos={documentos}
          regiones={regiones}
          localidades={localidades}
          periodos={periodos}
          tiposDocumento={tiposDocumento}
          temas={temas}
        />
      </div>
    </div>
  )
}
