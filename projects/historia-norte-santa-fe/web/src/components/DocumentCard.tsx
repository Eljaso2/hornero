import Link from 'next/link'
import { Badge } from './Badge'

interface DocumentCardProps {
  documento: {
    _id: string
    titulo: string
    slug: { current: string }
    descripcion?: string
    fecha?: {
      fechaDisplay?: string
      fechaInicio?: string
      circa?: boolean
    }
    tiposDocumento?: Array<{
      _id: string
      titulo: string
      slug: string
      color?: string
    }>
    periodos?: Array<{
      _id: string
      titulo: string
      slug: string
    }>
    temas?: Array<{
      _id: string
      titulo: string
      slug: string
    }>
    archivos?: Array<{
      asset?: {
        _id: string
        url: string
        metadata?: { dimensions?: { width: number; height: number } }
      }
    }>
  }
}

export function DocumentCard({ documento }: DocumentCardProps) {
  const dateDisplay = documento.fecha?.fechaDisplay || documento.fecha?.fechaInicio?.slice(0, 4) || ''
  const circa = documento.fecha?.circa ? 'c. ' : ''
  const hasImage = documento.archivos?.[0]?.asset?.url

  return (
    <Link href={`/documento/${documento.slug.current}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--rule)',
        borderRadius: 10,
        overflow: 'hidden',
        transition: 'border-color 0.2s, transform 0.2s',
      }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--rule)'; e.currentTarget.style.transform = 'translateY(0)' }}
      >
        {/* Thumbnail (square, like Digital Benin) */}
        {hasImage && (
          <div style={{ aspectRatio: '16/9', background: 'var(--surface-2)', overflow: 'hidden' }}>
            <img
              src={documento.archivos![0].asset!.url + '?w=600&h=340&fit=crop'}
              alt={documento.titulo}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              loading="lazy"
            />
          </div>
        )}
        {/* Placeholder if no image */}
        {!hasImage && (
          <div style={{ aspectRatio: '16/9', background: 'var(--surface-2)', display: 'grid', placeItems: 'center' }}>
            <span style={{ fontSize: '2rem', opacity: 0.15 }}>📄</span>
          </div>
        )}

        {/* Content */}
        <div style={{ padding: '1.2rem 1.4rem 1.4rem' }}>
          {/* Type badges */}
          <div style={{ marginBottom: '0.6rem', display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            {documento.tiposDocumento?.map((tipo) => (
              <Badge key={tipo._id} titulo={tipo.titulo} color={tipo.color} />
            ))}
          </div>

          {/* Title */}
          <h3 style={{
            fontFamily: 'var(--disp)', fontWeight: 700,
            fontSize: '1.1rem', lineHeight: 1.25,
            color: 'var(--text)', marginBottom: '0.4rem',
            display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {documento.titulo}
          </h3>

          {/* Date */}
          {dateDisplay && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.5rem', fontFamily: 'var(--body)', fontWeight: 500 }}>
              {circa}{dateDisplay}
            </div>
          )}

          {/* Description preview */}
          {documento.descripcion && (
            <div style={{
              fontSize: '0.85rem', lineHeight: 1.55, color: 'var(--text-dim)',
              display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
              marginBottom: '0.6rem',
            }}>
              {documento.descripcion}
            </div>
          )}

          {/* Theme tags */}
          {documento.temas && documento.temas.length > 0 && (
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {documento.temas.slice(0, 2).map((tema) => (
                <span key={tema._id} className="tag amber">{tema.titulo}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
