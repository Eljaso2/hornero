interface BadgeProps {
  titulo: string
  color?: string
  slug?: string
}

export function Badge({ titulo, color }: BadgeProps) {
  const style: React.CSSProperties = {
    fontSize: '0.65rem',
    fontWeight: 700,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
    padding: '0.2rem 0.6rem',
    borderRadius: '4px',
    border: '1px solid transparent',
    lineHeight: 1.4,
  }

  if (color) {
    style.color = color
    style.backgroundColor = `${color}18`
    style.borderColor = `${color}35`
  } else {
    style.color = 'var(--accent)'
    style.backgroundColor = 'var(--accent-glow)'
    style.borderColor = 'rgba(168,65,43,0.25)'
  }

  return <span style={style}>{titulo}</span>
}
