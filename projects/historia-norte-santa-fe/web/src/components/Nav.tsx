'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from './ThemeToggle'

export function Nav() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/catalogo', label: 'Archivo' },
    { href: '/narrativas', label: 'Narrativas' },
  ]

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="nav-brand">
          <span className="nav-mark">HnSF</span>
          <span className="nav-label">
            <span className="nav-t1">Historia del Norte</span>
            <span className="nav-t2">de Santa Fe</span>
          </span>
        </Link>
        <div className="nav-right">
          <div className="nav-links">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
