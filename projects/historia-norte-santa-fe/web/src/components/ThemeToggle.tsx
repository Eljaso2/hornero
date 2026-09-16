'use client'

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const current = root.getAttribute('data-theme')
    const next = current === 'dark' ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    try { localStorage.setItem('hn-theme', next) } catch {}
  }

  return (
    <button className="theme-toggle" onClick={toggle} aria-label="Cambiar tema">
      ☀
    </button>
  )
}
