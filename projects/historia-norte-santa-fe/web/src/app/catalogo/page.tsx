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
      {/* Section cover (Digital Benin style) */}
      <section style={{
        minHeight: '60vh', display: 'flex', alignItems: 'flex-end',
        padding: '5rem var(--pad-x) 3rem', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg, #1a1510 0%, #2a2018 50%, #1a1510 100%)',
      }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'var(--body)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.42em', fontWeight: 700, color: 'var(--amber)', marginBottom: '0.8rem' }}>
            Archivo Documental
          </div>
          <h1 style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', lineHeight: 0.95, letterSpacing: '-0.025em', color: '#fff', marginBottom: '1rem' }}>
            Catálogo
          </h1>
          <p style={{ fontFamily: 'var(--disp)', fontWeight: 500, fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)', color: 'rgba(255,255,255,0.65)', maxWidth: '60ch', lineHeight: 1.6 }}>
            Explorá los documentos por región, período, tipo o tema. Filtros cruzados para investigadores.
          </p>
        </div>
      </section>

      {/* Catalog content */}
      <div className="section-body" style={{ paddingTop: '2rem' }}>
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
