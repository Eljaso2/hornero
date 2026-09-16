'use client'

import Link from 'next/link'

interface HomeClientProps {
  counts: { documentos: number; narrativas: number; actores: number }
}

const sections = [
  {
    href: '/catalogo',
    title: 'Catálogo',
    desc: 'Explorá los documentos por región, período, tipo o tema. Filtros cruzados para investigadores.',
    icon: '📋',
    headerClass: 'light-primary',
  },
  {
    href: '/narrativas',
    title: 'Narrativas',
    desc: 'Historias cortas que contextualizan los documentos. La memoria del norte contada.',
    icon: '📖',
    headerClass: 'dark-primary',
  },
  {
    href: '/actores',
    title: 'Actores',
    desc: 'Empresas, sindicatos, fuerzas represivas, investigadores. Quiénes son y qué roles cumplieron.',
    icon: '👥',
    headerClass: 'light-primary',
  },
  {
    href: '/seminario',
    title: 'Presentaciones',
    desc: 'Las presentaciones interactivas del seminario: mapas, cronologías, visualizaciones.',
    icon: '🗺️',
    headerClass: 'dark-primary',
  },
]

export function HomeClient({ counts }: HomeClientProps) {
  return (
    <div>
      {/* ===== VIDEO HERO (Digital Benin exact) ===== */}
      <div className="video-hero">
        <video autoPlay muted loop playsInline>
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="video-controls">
          <button aria-label="Silenciar" onClick={(e) => {
            const video = document.querySelector('.video-hero video') as HTMLVideoElement
            if (video) {
              video.muted = !video.muted
              e.currentTarget.textContent = video.muted ? '🔇' : '🔊'
            }
          }}>🔇</button>
          <button aria-label="Pausar" onClick={(e) => {
            const video = document.querySelector('.video-hero video') as HTMLVideoElement
            if (video) {
              if (video.paused) { video.play(); e.currentTarget.textContent = '⏸' }
              else { video.pause(); e.currentTarget.textContent = '▶' }
            }
          }}>⏸</button>
        </div>
      </div>

      {/* ===== EXPLORE SECTION (card grid, Digital Benin exact) ===== */}
      <div className="explore-section">
        <h2 className="explore-title">Explorar Historia del Norte</h2>
        <div className="card-grid">
          {sections.map((section) => (
            <Link key={section.href} href={section.href} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="section-card">
                <div className={`card-img-header ${section.headerClass}`}>
                  <div className="icon-placeholder">{section.icon}</div>
                </div>
                <div className="card-body-inner">
                  <div className="list-item">
                    <h3 className="card-title">{section.title}</h3>
                  </div>
                  <div className="list-item">
                    <p className="card-desc">{section.desc}</p>
                  </div>
                </div>
                <div className="card-footer-inner">
                  <span className="btn-enter">Ingresar</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ===== ABOUT SECTION (Digital Benin two-column) ===== */}
      <div className="about-section">
        <div className="about-grid">
          <div className="about-image-col">
            <img
              src="https://cdn.sanity.io/images/06aqvaal/production/about-norte-santa-fe.jpg"
              alt="Norte de Santa Fe"
              style={{ display: 'block' }}
            />
            <div className="about-caption">
              Archivo documental del Seminario Permanente de Historia del Norte de Santa Fe.
            </div>
          </div>
          <div>
            <h2 className="about-title">Sobre el proyecto</h2>
            <div className="about-text">
              <p>
                Este proyecto reúne documentos históricos, fotografías y material de investigación
                sobre la historia del norte de la provincia de Santa Fe. El archivo abarca desde
                las políticas forestales de La Forestal y la ocupación del territorio qom, hasta
                las luchas obreras y la memoria de las comunidades del norte santafesino.
              </p>
              <p style={{ marginTop: '1rem' }}>
                La plataforma digital introduce nuevas formas de conectar la documentación sobre
                los procesos históricos con narrativas que contextualizan y dan sentido a los
                archivos. Explorá el catálogo de {counts.documentos} documentos, las narrativas
                de divulgación y los actores que participaron de estos procesos.
              </p>
            </div>
            <Link href="/catalogo" className="btn-about">
              Explorar el archivo
            </Link>
          </div>
        </div>
      </div>

      {/* ===== STATS BAR ===== */}
      <div style={{ padding: '2rem 0', borderTop: '1px solid #dee2e6', maxWidth: 'var(--max-w)', margin: '0 auto', paddingLeft: 'var(--pad-x)', paddingRight: 'var(--pad-x)' }}>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center', fontSize: '1.1rem', color: '#6c757d' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#212529' }}>{counts.documentos}</div>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Documentos</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#212529' }}>{counts.narrativas}</div>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Narrativas</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#212529' }}>{counts.actores}</div>
            <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Actores</div>
          </div>
        </div>
      </div>

      {/* ===== FOOTER (Digital Benin exact) ===== */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src="/footer_logo.svg" alt="Historia del Norte" />
            </div>
            <div className="footer-col">
              <div className="footer-col-title">EXPLORAR</div>
              <Link href="/catalogo">Catálogo</Link>
              <Link href="/narrativas">Narrativas</Link>
              <Link href="/actores">Actores</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">SEMINARIO</div>
              <Link href="/seminario">Presentaciones</Link>
              <Link href="/claves">Claves Forestal</Link>
              <Link href="/concesion">Concesión El Amargo</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">INFO</div>
              <Link href="#">Documentación</Link>
              <Link href="#">Bibliografía</Link>
            </div>
            <div className="footer-back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="back-icon">↑</span>
              <span className="back-label">VOLVER ARRIBA</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
