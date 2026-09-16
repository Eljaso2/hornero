import Link from 'next/link'
import { client } from '@/lib/sanity'
import { COUNTS } from '@/lib/queries'

export default async function Home() {
  let counts = { documentos: 0, narrativas: 0, actores: 0 }
  try {
    counts = await client.fetch(COUNTS)
  } catch {}

  return (
    <div>
      {/* Hero */}
      <section className="hero" style={{ background: 'linear-gradient(135deg, #16120F 0%, #2D2722 50%, #1A1510 100%)' }}>
        <div className="hero-content">
          <h1 className="hero-title">Historia del Norte</h1>
          <p className="hero-sub">
            Archivo documental y divulgación histórica del Seminario Permanente de Historia del Norte de Santa Fe.
            Un espacio para investigar, narrar y conservar la memoria de la región.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontFamily: 'var(--body)', fontSize: '0.78rem', color: 'var(--muted)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <strong style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{counts.documentos}</strong>
              Documentos
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <strong style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{counts.narrativas}</strong>
              Narrativas
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
              <strong style={{ color: 'var(--text-dim)', fontSize: '0.82rem' }}>{counts.actores}</strong>
              Actores
            </div>
          </div>
        </div>
      </section>

      {/* Doors (Digital Benin pattern) */}
      <section style={{ padding: '4rem var(--pad-x)' }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>

          <Link href="/catalogo" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ fontFamily: 'var(--body)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, color: 'var(--amber)', marginBottom: '0.8rem' }}>
                Archivo Documental
              </div>
              <h2 style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--text)', marginBottom: '0.5rem' }}>
                Catálogo
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>
                Explorá los documentos por región, período, tipo o tema. Filtros cruzados para investigadores.
              </p>
            </div>
          </Link>

          <Link href="/narrativas" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ fontFamily: 'var(--body)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, color: 'var(--amber)', marginBottom: '0.8rem' }}>
                Divulgación
              </div>
              <h2 style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--text)', marginBottom: '0.5rem' }}>
                Narrativas
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>
                Historias cortas que contextualizan los documentos. La memoria del norte contada.
              </p>
            </div>
          </Link>

          <Link href="https://historia-norte-santa-fe.vercel.app/seminario/presentaciones/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ fontFamily: 'var(--body)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, color: 'var(--amber)', marginBottom: '0.8rem' }}>
                Seminario
              </div>
              <h2 style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--text)', marginBottom: '0.5rem' }}>
                Presentaciones
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>
                Las presentaciones interactivas del seminario: mapas, cronologías, visualizaciones.
              </p>
            </div>
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>
          <strong style={{ color: 'var(--text-dim)' }}>Historia del Norte de Santa Fe</strong>
          <br />
          Seminario Permanente de Historia del Norte de Santa Fe
        </div>
        <div style={{ textAlign: 'right' }}>
          <Link href="/catalogo">Archivo</Link> · <Link href="/narrativas">Narrativas</Link>
        </div>
      </footer>
    </div>
  )
}
