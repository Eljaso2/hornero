'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuSections = [
  {
    href: '/catalogo',
    title: 'Catálogo',
    icon: '📋',
    desc: 'Explorá los documentos por región, período, tipo o tema. Filtros cruzados para investigadores.',
  },
  {
    href: '/narrativas',
    title: 'Narrativas',
    icon: '📖',
    desc: 'Historias cortas que contextualizan los documentos. La memoria del norte contada.',
  },
  {
    href: '/actores',
    title: 'Actores',
    icon: '👥',
    desc: 'Empresas, sindicatos, fuerzas represivas, investigadores. Quiénes son y qué roles cumplieron.',
  },
  {
    href: '/seminario',
    title: 'Presentaciones',
    icon: '🗺️',
    desc: 'Las presentaciones interactivas del seminario: mapas, cronologías, visualizaciones.',
  },
  {
    href: '/claves',
    title: 'Claves Forestal',
    icon: '🌲',
    desc: 'La Forestal e imperialismo británico en el norte de Santa Fe.',
  },
  {
    href: '/concesion',
    title: 'Concesión El Amargo',
    icon: '🏛️',
    desc: 'Concesión arqueológica del Sitio El Amargo, Villa Ana.',
  },
  {
    href: '#',
    title: 'Documentación',
    icon: '📄',
    desc: 'Metodología, fuentes y criterios editoriales del archivo.',
  },
]

export function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Determine section title for navbar
  const sectionTitle = pathname === '/catalogo' ? 'Catálogo'
    : pathname === '/narrativas' ? 'Narrativas'
    : pathname.startsWith('/documento/') ? 'Catálogo'
    : pathname.startsWith('/narrativa/') ? 'Narrativas'
    : ''

  return (
    <>
      {/* Navbar (Digital Benin exact: black, fixed, py-2) */}
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/" className="navbar-brand">
            <img src="/header_logo.svg" alt="Historia del Norte" onError={(e) => {
              const el = e.target as HTMLImageElement
              el.style.display = 'none'
            }} />
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>Historia del Norte</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>de Santa Fe</span>
            </span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {sectionTitle && (
              <div className="navbar-section-title">{sectionTitle}</div>
            )}
            <button
              className="navbar-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              <span style={{ display: 'block' }}>Menú</span>
              <span className="menu-icon">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Menu overlay (Digital Benin exact: gold bg, full screen) */}
      <div className={`menu-overlay ${menuOpen ? '' : 'menu-hidden'}`}>
        <div className="menu-items">
          {menuSections.map((section, i) => (
            <Link key={section.href} href={section.href} className="menu-item">
              <div className="no-img">{section.icon}</div>
              <div>
                <h4>{section.title}</h4>
                <p>{section.desc}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link href="#" className="menu-about-link">
          <h4>Sobre el proyecto</h4>
        </Link>
      </div>
    </>
  )
}
