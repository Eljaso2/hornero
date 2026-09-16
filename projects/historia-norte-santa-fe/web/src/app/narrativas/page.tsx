import { client } from '@/lib/sanity'
import { ALL_NARRATIVAS } from '@/lib/queries'
import Link from 'next/link'

export const revalidate = 60

export default async function NarrativasPage() {
  const narrativas = await client.fetch(ALL_NARRATIVAS)

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Section cover (Digital Benin style) */}
      <section style={{
        minHeight: '60vh', display: 'flex', alignItems: 'flex-end',
        padding: '5rem var(--pad-x) 3rem', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg, #1a1210 0%, #281a14 50%, #1a1210 100%)',
      }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'var(--body)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.42em', fontWeight: 700, color: 'var(--amber)', marginBottom: '0.8rem' }}>
            Divulgación
          </div>
          <h1 style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', lineHeight: 0.95, letterSpacing: '-0.025em', color: '#fff', marginBottom: '1rem' }}>
            Narrativas
          </h1>
          <p style={{ fontFamily: 'var(--disp)', fontWeight: 500, fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)', color: 'rgba(255,255,255,0.65)', maxWidth: '60ch', lineHeight: 1.6 }}>
            Historias cortas que contextualizan los documentos. La memoria del norte contada.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="section-body" style={{ paddingTop: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {narrativas.map((n: any) => (
            <Link key={n._id} href={`/narrativa/${n.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{
                background: 'var(--surface)', border: '1px solid var(--rule)', borderRadius: 10,
                overflow: 'hidden', transition: 'border-color 0.2s, transform 0.2s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--rule)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                {/* Cover image */}
                {n.imagenPortada?.asset?.url ? (
                  <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                    <img
                      src={n.imagenPortada.asset.url + '?w=600&h=340&fit=crop'}
                      alt={n.titulo}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div style={{ aspectRatio: '16/9', background: 'var(--surface-2)', display: 'grid', placeItems: 'center' }}>
                    <span style={{ fontSize: '2rem', opacity: 0.15 }}>📖</span>
                  </div>
                )}
                <div style={{ padding: '1.2rem 1.4rem 1.4rem' }}>
                  {n.encuentroSeminario && (
                    <div style={{ fontSize: '0.65rem', color: 'var(--amber)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                      {n.encuentroSeminario}
                    </div>
                  )}
                  <h2 style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: '1.2rem', color: 'var(--text)', marginBottom: '0.3rem', lineHeight: 1.2 }}>
                    {n.titulo}
                  </h2>
                  {n.subtitulo && (
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>{n.subtitulo}</div>
                  )}
                  {n.resumen && (
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.55, marginBottom: '0.8rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {n.resumen}
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {n.documentosCount > 0 && (
                      <span style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>
                        {n.documentosCount} documento{n.documentosCount !== 1 ? 's' : ''}
                      </span>
                    )}
                    {n.temas?.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                        {n.temas.slice(0, 2).map((t: any) => (
                          <span key={t._id} className="tag amber">{t.titulo}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {narrativas.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--muted)', fontSize: '0.95rem' }}>
            <div style={{ fontSize: '3rem', opacity: 0.2, marginBottom: '1rem' }}>📖</div>
            Aún no hay narrativas disponibles. Se pueden crear desde el Studio.
          </div>
        )}
      </div>
    </div>
  )
}
