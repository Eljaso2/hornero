import { client } from '@/lib/sanity'
import { ALL_DOCUMENTOS, ALL_REGIONES, ALL_PERIODOS, ALL_TIPOS_DOCUMENTO, ALL_TEMAS } from '@/lib/queries'
import { DocumentCatalog } from '@/components/DocumentCatalog'

export const revalidate = 60

export default async function CatalogoPage() {
  const [documentos, regiones, periodos, tiposDocumento, temas] = await Promise.all([
    client.fetch(ALL_DOCUMENTOS),
    client.fetch(ALL_REGIONES),
    client.fetch(ALL_PERIODOS),
    client.fetch(ALL_TIPOS_DOCUMENTO),
    client.fetch(ALL_TEMAS),
  ])

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="section-body" style={{ paddingTop: '2rem' }}>
        <div style={{ fontFamily: 'var(--body)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, color: 'var(--amber)', marginBottom: '0.5rem' }}>
          Archivo Documental
        </div>
        <h1 style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: 'var(--text)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Catálogo
        </h1>
        <DocumentCatalog
          documentos={documentos}
          regiones={regiones}
          periodos={periodos}
          tiposDocumento={tiposDocumento}
          temas={temas}
        />
      </div>
    </div>
  )
}
