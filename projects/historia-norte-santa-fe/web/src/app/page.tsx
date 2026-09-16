import Link from 'next/link'
import { client } from '@/lib/sanity'
import { COUNTS } from '@/lib/queries'

export default async function Home() {
  let counts = { documentos: 0, narrativas: 0, actores: 0 }
  try {
    counts = await client.fetch(COUNTS)
  } catch {}

  const doors = [
    {
      href: '/catalogo',
      label: 'Archivo Documental',
      title: 'Catálogo',
      desc: 'Explorá los documentos por región, período, tipo o tema. Filtros cruzados para investigadores.',
      icon: '📋',
      bg: 'linear-gradient(135deg, #1a1510 0%, #2a2018 40%, #1a1510 100%)',
    },
    {
      href: '/narrativas',
      label: 'Divulgación',
      title: 'Narrativas',
      desc: 'Historias cortas que contextualizan los documentos. La memoria del norte contada.',
      icon: '📖',
      bg: 'linear-gradient(135deg, #1a1210 0%, #281a14 40%, #1a1210 100%)',
    },
    {
      href: '/actores',
      label: 'Procedencia',
      title: 'Actores',
      desc: 'Empresas, sindicatos, fuerzas represivas, investigadores. Quiénes son y qué roles cumplieron.',
      icon: '👥',
      bg: 'linear-gradient(135deg, #16120f 0%, #221d19 40%, #16120f 100%)',
    },
    {
      href: '#seminario',
      label: 'Seminario',
      title: 'Presentaciones',
      desc: 'Las presentaciones interactivas del seminario: mapas, cronologías, visualizaciones.',
      icon: '🗺️',
      bg: 'linear-gradient(135deg, #18130f 0%, #251e18 40%, #18130f 100%)',
    },
  ]

  return (
    <div>
      {/* ===== SCROLL-SNAP HUB (Digital Benin pattern) ===== */}
      <div style={{ height: '100vh', overflowY: 'auto', scrollBehavior: 'smooth', scrollSnapType: 'y mandatory' }}>

        {/* Hero door */}
        <section style={{
          height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: '5rem var(--pad-x) 4rem', position: 'relative', overflow: 'hidden',
          background: 'linear-gradient(160deg, #16120F 0%, #2D2722 30%, #1A1510 70%, #16120F 100%)',
          scrollSnapAlign: 'start', scrollSnapStop: 'always',
        }}>
          <div style={{ position: 'relative', zIndex: 1, maxWidth: 'var(--max-w)', margin: '0 auto', width: '100%' }}>
            <div style={{ fontFamily: 'var(--body)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.42em', fontWeight: 700, color: 'var(--amber)', marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', background: 'rgba(22,18,15,0.35)', backdropFilter: 'blur(6px)', padding: '0.4rem 1rem', borderRadius: '4px' }}>
              Seminario Permanente
            </div>
            <h1 style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 0.92, letterSpacing: '-0.028em', color: '#fff', maxWidth: '15ch', textWrap: 'balance' }}>
              Historia del Norte
            </h1>
            <p style={{ fontFamily: 'var(--disp)', fontWeight: 600, fontSize: 'clamp(0.98rem, 1.6vw, 1.35rem)', color: 'rgba(255,255,255,0.85)', maxWidth: '80ch', marginTop: '1.2rem', lineHeight: 1.5, letterSpacing: '-0.01em' }}>
              Archivo documental y divulgación histórica del Seminario Permanente de Historia del Norte de Santa Fe.
              Un espacio para investigar, narrar y conservar la memoria de la región.
            </p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem', flexWrap: 'wrap', fontFamily: 'var(--body)', fontSize: '0.78rem', color: 'var(--muted)' }}>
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
            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.2)', fontFamily: 'var(--body)', fontSize: '10.5px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>
              1870 — Presente
            </div>
          </div>
          {/* Scroll hint */}
          <div style={{ position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.3)', fontSize: '1.5rem', animation: 'bounce 2s infinite' }}>
            ↓
          </div>
        </section>

        {/* Door panels */}
        {doors.map((door) => (
          <Link key={door.href} href={door.href} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
            <section style={{
              height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
              padding: '4rem var(--pad-x)', position: 'relative', overflow: 'hidden',
              background: door.bg,
              scrollSnapAlign: 'start', scrollSnapStop: 'always',
              transition: 'background 0.3s',
            }}>
              <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: '3rem', flexWrap: 'wrap' }}>
                {/* Illustration (square icon) */}
                <div style={{
                  width: 'clamp(120px, 18vw, 200px)', height: 'clamp(120px, 18vw, 200px)',
                  background: 'var(--surface)', border: '1px solid var(--rule)', borderRadius: '12px',
                  display: 'grid', placeItems: 'center', flexShrink: 0,
                  fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1,
                }}>
                  {door.icon}
                </div>
                <div style={{ flex: '1 1 300px', minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--body)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.42em', fontWeight: 700, color: 'var(--amber)', marginBottom: '1rem' }}>
                    {door.label}
                  </div>
                  <h2 style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1, letterSpacing: '-0.025em', color: '#fff', marginBottom: '1rem' }}>
                    {door.title}
                  </h2>
                  <p style={{ fontFamily: 'var(--disp)', fontWeight: 500, fontSize: 'clamp(0.95rem, 1.4vw, 1.2rem)', color: 'rgba(255,255,255,0.7)', maxWidth: '50ch', lineHeight: 1.6 }}>
                    {door.desc}
                  </p>
                  <div style={{ marginTop: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 1.4rem', border: '1.5px solid #fff', color: '#fff', fontFamily: 'var(--body)', fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', borderRadius: '4px', transition: 'all 0.2s' }}>
                    Ingresar ↗
                  </div>
                </div>
              </div>
            </section>
          </Link>
        ))}

      </div>

      {/* Bounce animation */}
      <style>{`@keyframes bounce { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(8px); } }`}</style>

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
