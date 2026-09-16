'use client'

import { useState, useMemo } from 'react'
import { DocumentCard } from './DocumentCard'

interface DocumentCatalogProps {
  documentos: any[]
  regiones: any[]
  periodos: any[]
  tiposDocumento: any[]
  temas: any[]
}

export function DocumentCatalog({ documentos, regiones, periodos, tiposDocumento, temas }: DocumentCatalogProps) {
  const [search, setSearch] = useState('')
  const [filterTipo, setFilterTipo] = useState<string | null>(null)
  const [filterPeriodo, setFilterPeriodo] = useState<string | null>(null)
  const [filterRegion, setFilterRegion] = useState<string | null>(null)
  const [filterTema, setFilterTema] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return documentos.filter((doc: any) => {
      // Text search
      if (search) {
        const q = search.toLowerCase()
        const match = doc.titulo?.toLowerCase().includes(q) ||
          doc.descripcion?.toLowerCase().includes(q)
        if (!match) return false
      }
      // Type filter
      if (filterTipo && !doc.tiposDocumento?.some((t: any) => t._id === filterTipo)) return false
      // Period filter
      if (filterPeriodo && !doc.periodos?.some((p: any) => p._id === filterPeriodo)) return false
      // Region filter
      if (filterRegion && !doc.regiones?.some((r: any) => r._id === filterRegion)) return false
      // Theme filter
      if (filterTema && !doc.temas?.some((t: any) => t._id === filterTema)) return false
      return true
    })
  }, [documentos, search, filterTipo, filterPeriodo, filterRegion, filterTema])

  const activeFilters = [filterTipo, filterPeriodo, filterRegion, filterTema].filter(Boolean).length

  return (
    <div>
      {/* Search */}
      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Buscar documentos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            maxWidth: 400,
            padding: '0.6rem 1rem',
            fontFamily: 'var(--body)',
            fontSize: '0.92rem',
            background: 'var(--surface)',
            border: '1px solid var(--rule)',
            borderRadius: 6,
            color: 'var(--text)',
            outline: 'none',
          }}
        />
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '2rem', alignItems: 'center' }}>
        {/* Tipo */}
        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
          {tiposDocumento.map((tipo: any) => (
            <button
              key={tipo._id}
              onClick={() => setFilterTipo(filterTipo === tipo._id ? null : tipo._id)}
              style={{
                background: filterTipo === tipo._id ? (tipo.color || 'var(--accent)') : 'var(--surface)',
                color: filterTipo === tipo._id ? '#fff' : 'var(--text-dim)',
                border: `1px solid ${filterTipo === tipo._id ? (tipo.color || 'var(--accent)') : 'var(--rule)'}`,
                borderRadius: 3,
                padding: '0.2rem 0.5rem',
                fontFamily: 'var(--body)',
                fontSize: '0.6rem',
                fontWeight: 700,
                textTransform: 'uppercase' as const,
                letterSpacing: '0.1em',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {tipo.titulo}
            </button>
          ))}
        </div>

        <span style={{ color: 'var(--rule)' }}>|</span>

        {/* Periodo */}
        <select
          value={filterPeriodo || ''}
          onChange={(e) => setFilterPeriodo(e.target.value || null)}
          style={{
            background: 'var(--surface)',
            color: 'var(--text-dim)',
            border: '1px solid var(--rule)',
            borderRadius: 3,
            padding: '0.25rem 0.5rem',
            fontFamily: 'var(--body)',
            fontSize: '0.72rem',
            cursor: 'pointer',
          }}
        >
          <option value="">Período</option>
          {periodos.map((p: any) => (
            <option key={p._id} value={p._id}>
              {p.titulo} ({p.anioInicio}{p.anioFin ? `-${p.anioFin}` : '+'})
            </option>
          ))}
        </select>

        {/* Región */}
        <select
          value={filterRegion || ''}
          onChange={(e) => setFilterRegion(e.target.value || null)}
          style={{
            background: 'var(--surface)',
            color: 'var(--text-dim)',
            border: '1px solid var(--rule)',
            borderRadius: 3,
            padding: '0.25rem 0.5rem',
            fontFamily: 'var(--body)',
            fontSize: '0.72rem',
            cursor: 'pointer',
          }}
        >
          <option value="">Región</option>
          {regiones.map((r: any) => (
            <option key={r._id} value={r._id}>{r.titulo}</option>
          ))}
        </select>

        {/* Tema */}
        <select
          value={filterTema || ''}
          onChange={(e) => setFilterTema(e.target.value || null)}
          style={{
            background: 'var(--surface)',
            color: 'var(--text-dim)',
            border: '1px solid var(--rule)',
            borderRadius: 3,
            padding: '0.25rem 0.5rem',
            fontFamily: 'var(--body)',
            fontSize: '0.72rem',
            cursor: 'pointer',
          }}
        >
          <option value="">Tema</option>
          {temas.map((t: any) => (
            <option key={t._id} value={t._id}>{t.titulo}</option>
          ))}
        </select>

        {/* Clear */}
        {activeFilters > 0 && (
          <button
            onClick={() => { setFilterTipo(null); setFilterPeriodo(null); setFilterRegion(null); setFilterTema(null) }}
            style={{
              background: 'none',
              border: '1px solid var(--accent)',
              color: 'var(--accent)',
              borderRadius: 3,
              padding: '0.25rem 0.5rem',
              fontFamily: 'var(--body)',
              fontSize: '0.68rem',
              cursor: 'pointer',
            }}
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Results count */}
      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '1rem' }}>
        {filtered.length} documento{filtered.length !== 1 ? 's' : ''}
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.2rem' }}>
        {filtered.map((doc: any) => (
          <DocumentCard key={doc._id} documento={doc} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)', fontSize: '0.92rem' }}>
          No se encontraron documentos con los filtros seleccionados.
        </div>
      )}
    </div>
  )
}
