interface RawDataPanelProps {
  fuenteArchivo?: string
  referenciaArchivo?: string
  datosOriginales?: Array<{
    campo?: string
    campoOriginal?: string
    valor?: string
  }>
}

export function RawDataPanel({ fuenteArchivo, referenciaArchivo, datosOriginales }: RawDataPanelProps) {
  if (!fuenteArchivo && !referenciaArchivo && (!datosOriginales || datosOriginales.length === 0)) {
    return null
  }

  return (
    <div style={{ marginTop: '2rem' }}>
      <div style={{ fontFamily: 'var(--body)', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700, color: 'var(--muted)', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        🔒 Archivo de origen
      </div>
      <div style={{ background: 'var(--surface-2)', border: '1px solid var(--rule)', borderRadius: 8, padding: '1.4rem', opacity: 0.9 }}>
        {fuenteArchivo && (
          <div style={{ marginBottom: '0.8rem' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Fuente: </span>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-dim)' }}>{fuenteArchivo}</span>
          </div>
        )}
        {referenciaArchivo && (
          <div style={{ marginBottom: '0.8rem' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Referencia: </span>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-dim)' }}>{referenciaArchivo}</span>
          </div>
        )}
        {datosOriginales && datosOriginales.length > 0 && (
          <div className="data-table-wrap" style={{ marginTop: '0.8rem' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Campo normalizado</th>
                  <th>Campo original</th>
                  <th>Valor</th>
                </tr>
              </thead>
              <tbody>
                {datosOriginales.map((dato: any, i: number) => (
                  <tr key={i}>
                    <td>{dato.campo || '—'}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.78rem' }}>{dato.campoOriginal || '—'}</td>
                    <td>{dato.valor || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
