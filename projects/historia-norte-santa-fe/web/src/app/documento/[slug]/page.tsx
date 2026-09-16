import { client } from '@/lib/sanity'
import { DOCUMENTO_BY_SLUG, ALL_DOCUMENTOS } from '@/lib/queries'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { RawDataPanel } from '@/components/RawDataPanel'

export const revalidate = 60

export async function generateStaticParams() {
  const documentos = await client.fetch(ALL_DOCUMENTOS)
  return documentos.map((doc: any) => ({ slug: doc.slug.current }))
}

export default async function DocumentoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = await client.fetch(DOCUMENTO_BY_SLUG, { slug })

  if (!doc) notFound()

  const dateDisplay = doc.fecha?.fechaDisplay ||
    (doc.fecha?.fechaInicio ? doc.fecha.fechaInicio.slice(0, 10) : '')
  const circa = doc.fecha?.circa ? 'c. ' : ''

  const rolLabels: Record<string, string> = {
    'empresa-desalojo': 'Empresa responsable de desalojos',
    'fuerza-represiva': 'Fuerza represiva',
    'organizador-huelga': 'Organizador de huelga',
    'sindicato': 'Sindicato',
    'autor-productor': 'Autor / productor',
    'destinatario': 'Destinatario',
    'legislador': 'Legislador',
    'fiscal-investigador': 'Fiscal / investigador',
    'testigo': 'Testigo',
    'otro': 'Otro',
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <div className="section-body" style={{ paddingTop: '2rem' }}>
        {/* Breadcrumb (Digital Benin: muted, uppercase, small) */}
        <div style={{ fontSize: '0.75rem', letterSpacing: '0.08em', color: '#6c757d', textTransform: 'uppercase', marginBottom: '1rem' }}>
          <Link href="/catalogo" style={{ color: '#6c757d' }}>Archivo</Link>
          <span style={{ margin: '0 0.4rem' }}>→</span>
          <span>Documento</span>
        </div>

        {/* Title + Date */}
        <div style={{ marginBottom: '0.5rem', display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {doc.tiposDocumento?.map((tipo: any) => (
            <span
              key={tipo._id}
              className="badge-tag custom"
              style={{ background: tipo.color || '#343a40' }}
            >
              {tipo.titulo}
            </span>
          ))}
        </div>
        <h1 style={{
          fontFamily: 'inherit', fontWeight: 800,
          fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: '#212529',
          marginBottom: '0.5rem', letterSpacing: '-0.02em', lineHeight: 1.15,
        }}>
          {doc.titulo}
        </h1>
        {dateDisplay && (
          <div style={{ fontSize: '0.88rem', color: '#6c757d', marginBottom: '1.5rem' }}>
            {circa}{dateDisplay}
          </div>
        )}

        {/* Description */}
        {doc.descripcion && (
          <div style={{ fontSize: '1rem', lineHeight: 1.7, color: '#495057', maxWidth: '72ch', marginBottom: '2rem' }}>
            {doc.descripcion}
          </div>
        )}

        {/* Taxonomy grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {doc.regiones?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.4rem' }}>Regiones</div>
              {doc.regiones.map((r: any) => <div key={r._id} style={{ fontSize: '0.88rem', color: '#495057' }}>{r.titulo}</div>)}
            </div>
          )}
          {doc.localidades?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.4rem' }}>Localidades</div>
              {doc.localidades.map((l: any) => <div key={l._id} style={{ fontSize: '0.88rem', color: '#495057' }}>{l.titulo}{l.departamento ? ` (${l.departamento})` : ''}</div>)}
            </div>
          )}
          {doc.periodos?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.4rem' }}>Períodos</div>
              {doc.periodos.map((p: any) => <div key={p._id} style={{ fontSize: '0.88rem', color: '#495057' }}>{p.titulo} ({p.anioInicio}{p.anioFin ? `-${p.anioFin}` : '+'})</div>)}
            </div>
          )}
          {doc.entesProductores?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.4rem' }}>Entes productores</div>
              {doc.entesProductores.map((e: any) => <div key={e._id} style={{ fontSize: '0.88rem', color: '#495057' }}>{e.titulo}{e.nombrePopular ? ` (${e.nombrePopular})` : ''}</div>)}
            </div>
          )}
          {doc.temas?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.4rem' }}>Temas</div>
              <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                {doc.temas.map((t: any) => <span key={t._id} className="badge-tag amber">{t.titulo}</span>)}
              </div>
            </div>
          )}
          {doc.formatosSalida?.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.4rem' }}>Formatos</div>
              {doc.formatosSalida.map((f: any) => <div key={f._id} style={{ fontSize: '0.88rem', color: '#495057' }}>{f.titulo}</div>)}
            </div>
          )}
        </div>

        {/* Actors */}
        {doc.actores?.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.6rem' }}>Actores involucrados</div>
            {doc.actores.map((a: any, i: number) => (
              <div key={i} style={{ padding: '0.5rem 0', borderBottom: '1px solid #dee2e6', display: 'flex', gap: '0.8rem', alignItems: 'baseline' }}>
                <span style={{ fontSize: '0.88rem', color: '#212529', fontWeight: 600 }}>{a.actor?.nombre}</span>
                <span style={{ fontSize: '0.72rem', color: '#a08841', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {rolLabels[a.rol] || a.rol}
                </span>
                {a.rolDetalle && <span style={{ fontSize: '0.78rem', color: '#6c757d' }}>({a.rolDetalle})</span>}
              </div>
            ))}
          </div>
        )}

        {/* Digital assets */}
        {doc.archivos?.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.6rem' }}>Archivos digitales</div>
            {doc.archivos.map((archivo: any, i: number) => {
              const url = archivo.asset?.url
              if (!url) return null
              const isImage = archivo.asset?.metadata?.dimensions
              const isPdf = url.endsWith('.pdf') || archivo.asset?.originalFilename?.endsWith('.pdf')

              if (isImage) {
                return (
                  <div key={i} style={{ background: '#f8f9fa', border: '1px solid #dee2e6', marginBottom: '1rem' }}>
                    <img
                      src={url}
                      alt={doc.titulo}
                      style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '80vh', objectFit: 'contain' }}
                      loading="lazy"
                    />
                  </div>
                )
              }

              if (isPdf) {
                return (
                  <div key={i} style={{ marginBottom: '1.5rem' }}>
                    <div style={{ background: '#f8f9fa', border: '1px solid #dee2e6', overflow: 'hidden' }}>
                      <iframe
                        src={url}
                        style={{ width: '100%', height: '70vh', border: 'none', display: 'block' }}
                        title={archivo.asset?.originalFilename || 'PDF'}
                      />
                    </div>
                    <a
                      href={url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                        marginTop: '0.6rem', fontSize: '0.85rem', fontWeight: 500,
                        color: '#a08841', textDecoration: 'none',
                      }}
                    >
                      📥 Descargar {archivo.asset?.originalFilename || 'PDF'}
                    </a>
                  </div>
                )
              }

              return (
                <div key={i} style={{ marginBottom: '0.8rem' }}>
                  <a
                    href={url}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                      fontSize: '0.88rem', fontWeight: 500,
                      color: '#a08841', textDecoration: 'none',
                      background: '#f8f9fa', border: '1px solid #dee2e6',
                      padding: '0.8rem 1.2rem',
                    }}
                  >
                    📎 {archivo.asset?.originalFilename || 'Descargar archivo'}
                  </a>
                </div>
              )
            })}
          </div>
        )}

        {/* Transcription */}
        {doc.transcripcion && (
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.6rem' }}>Transcripción</div>
            <div style={{ background: '#f8f9fa', border: '1px solid #dee2e6', padding: '1.4rem', fontSize: '0.92rem', lineHeight: 1.7, color: '#495057', whiteSpace: 'pre-wrap' }}>
              {doc.transcripcion}
            </div>
          </div>
        )}

        {/* Narrative link */}
        {doc.narrativa && (
          <div style={{ marginBottom: '2rem' }}>
            <Link href={`/narrativa/${doc.narrativa.slug}`} style={{ textDecoration: 'none' }}>
              <div style={{ background: '#fff', border: '1px solid #dee2e6', padding: '1.4rem', borderLeft: '3px solid #a08841' }}>
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 700, color: '#a08841', marginBottom: '0.4rem' }}>Narrativa asociada</div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#212529' }}>{doc.narrativa.titulo}</div>
                {doc.narrativa.resumen && <div style={{ fontSize: '0.88rem', color: '#6c757d', marginTop: '0.3rem' }}>{doc.narrativa.resumen}</div>}
              </div>
            </Link>
          </div>
        )}

        {/* Raw data panel */}
        <RawDataPanel
          fuenteArchivo={doc.fuenteArchivo}
          referenciaArchivo={doc.referenciaArchivo}
          datosOriginales={doc.datosOriginales}
        />
      </div>
    </div>
  )
}
