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
      if (search) {
        const q = search.toLowerCase()
        const match = doc.titulo?.toLowerCase().includes(q) ||
          doc.descripcion?.toLowerCase().includes(q)
        if (!match) return false
      }
      if (filterTipo && !doc.tiposDocumento?.some((t: any) => t._id === filterTipo)) return false
      if (filterPeriodo && !doc.periodos?.some((p: any) => p._id === filterPeriodo)) return false
      if (filterRegion && !doc.regiones?.some((r: any) => r._id === filterRegion)) return false
      if (filterTema && !doc.temas?.some((t: any) => t._id === filterTema)) return false
      return true
    })
  }, [documentos, search, filterTipo, filterPeriodo, filterRegion, filterTema])

  const activeFilters = [filterTipo, filterPeriodo, filterRegion, filterTema].filter(Boolean).length

  return (
    <div>
      {/* Search (Digital Benin style: clean input) */}
      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Buscar documentos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            maxWidth: 400,
            padding: '0.5rem 0.75rem',
            fontFamily: 'inherit',
            fontSize: '0.9rem',
            background: '#fff',
            border: '1px solid #dee2e6',
            borderRadius: 0,
            color: '#212529',
            outline: 'none',
          }}
        />
      </div>

      {/* Filter bar (Digital Benin: badges + selects) */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', alignItems: 'center' }}>
        {/* Tipo badges */}
        <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
          {tiposDocumento.map((tipo: any) => (
            <button
              key={tipo._id}
              onClick={() => setFilterTipo(filterTipo === tipo._id ? null : tipo._id)}
              className="badge-tag custom"
              style={{
                background: filterTipo === tipo._id ? (tipo.color || '#a08841') : '#343a40',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s',
                padding: '0.2rem 0.5rem',
                fontFamily: 'inherit',
              }}
            >
              {tipo.titulo}
            </button>
          ))}
        </div>

        <span style={{ color: '#dee2e6' }}>|</span>

        {/* Selects */}
        <select
          value={filterPeriodo || ''}
          onChange={(e) => setFilterPeriodo(e.target.value || null)}
          style={{
            background: '#fff',
            color: '#495057',
            border: '1px solid #dee2e6',
            borderRadius: 0,
            padding: '0.3rem 0.6rem',
            fontFamily: 'inherit',
            fontSize: '0.8rem',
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

        <select
          value={filterRegion || ''}
          onChange={(e) => setFilterRegion(e.target.value || null)}
          style={{
            background: '#fff',
            color: '#495057',
            border: '1px solid #dee2e6',
            borderRadius: 0,
            padding: '0.3rem 0.6rem',
            fontFamily: 'inherit',
            fontSize: '0.8rem',
            cursor: 'pointer',
          }}
        >
          <option value="">Región</option>
          {regiones.map((r: any) => (
            <option key={r._id} value={r._id}>{r.titulo}</option>
          ))}
        </select>

        <select
          value={filterTema || ''}
          onChange={(e) => setFilterTema(e.target.value || null)}
          style={{
            background: '#fff',
            color: '#495057',
            border: '1px solid #dee2e6',
            borderRadius: 0,
            padding: '0.3rem 0.6rem',
            fontFamily: 'inherit',
            fontSize: '0.8rem',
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
              border: '1px solid #a08841',
              color: '#a08841',
              borderRadius: 0,
              padding: '0.25rem 0.5rem',
              fontFamily: 'inherit',
              fontSize: '0.75rem',
              cursor: 'pointer',
            }}
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Results count */}
      <div style={{ fontSize: '0.875rem', color: '#6c757d', marginBottom: '1rem' }}>
        {filtered.length} documento{filtered.length !== 1 ? 's' : ''}
      </div>

      {/* Card grid (Digital Benin: 1→2→3→4 cols) */}
      <div className="card-grid">
        {filtered.map((doc: any) => (
          <DocumentCard key={doc._id} documento={doc} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#6c757d', fontSize: '0.9rem' }}>
          No se encontraron documentos con los filtros seleccionados.
        </div>
      )}
    </div>
  )
}
