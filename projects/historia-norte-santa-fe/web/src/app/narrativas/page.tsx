import { client } from '@/lib/sanity'
import { ALL_NARRATIVAS } from '@/lib/queries'
import Link from 'next/link'

export const revalidate = 60

export default async function NarrativasPage() {
  const narrativas = await client.fetch(ALL_NARRATIVAS)

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="section-body" style={{ paddingTop: '2rem' }}>
        <div style={{ fontFamily: 'var(--body)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, color: 'var(--amber)', marginBottom: '0.5rem' }}>
          Divulgación
        </div>
        <h1 style={{ fontFamily: 'var(--disp)', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: 'var(--text)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Narrativas
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {narrativas.map((n: any) => (
            <Link key={n._id} href={`/narrativa/${n.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card" style={{ padding: '1.8rem' }}>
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
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-dim)', lineHeight: 1.6, marginBottom: '0.8rem' }}>{n.resumen}</div>
                )}
                <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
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
            </Link>
          ))}
        </div>

        {narrativas.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)', fontSize: '0.92rem' }}>
            Aún no hay narrativas disponibles. Próximamente.
          </div>
        )}
      </div>
    </div>
  )
}
