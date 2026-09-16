interface BadgeProps {
  titulo: string
  color?: string
  slug?: string
}

export function Badge({ titulo, color }: BadgeProps) {
  const style: React.CSSProperties = {
    fontSize: '0.6rem',
    fontWeight: 700,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    padding: '0.15rem 0.5rem',
    borderRadius: '3px',
    border: '1px solid transparent',
  }

  if (color) {
    // Use the tipoDocumento color for both text and bg
    // Generate a light bg version
    style.color = color
    style.backgroundColor = `${color}18` // 18 = ~10% opacity hex
    style.borderColor = `${color}30`
  } else {
    style.color = 'var(--accent)'
    style.backgroundColor = 'var(--accent-glow)'
    style.borderColor = 'rgba(168,65,43,0.2)'
  }

  return <span style={style}>{titulo}</span>
}
