import Link from 'next/link'
import { Badge } from './Badge'

interface DocumentCardProps {
  documento: {
    _id: string
    titulo: string
    slug: { current: string }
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

  return (
    <Link href={`/documento/${documento.slug.current}`} className="card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
      <div style={{ marginBottom: '0.5rem', display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
        {documento.tiposDocumento?.map((tipo) => (
          <Badge key={tipo._id} titulo={tipo.titulo} color={tipo.color} />
        ))}
      </div>
      <h3 style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.3, color: 'var(--text)', marginBottom: '0.4rem' }}>
        {documento.titulo}
      </h3>
      {dateDisplay && (
        <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>
          {circa}{dateDisplay}
        </div>
      )}
      {documento.temas && documento.temas.length > 0 && (
        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {documento.temas.slice(0, 3).map((tema) => (
            <span key={tema._id} className="tag amber">{tema.titulo}</span>
          ))}
        </div>
      )}
    </Link>
  )
}
