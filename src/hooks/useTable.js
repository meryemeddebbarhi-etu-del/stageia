import { useMemo, useState } from 'react'
import { useDebounce } from './useDebounce'

// Hook générique pour piloter recherche + tri + pagination d'une table.
export function useTable(data, { searchKeys = [], pageSize = 5 } = {}) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({})

  const debouncedSearch = useDebounce(search, 250)

  const filtered = useMemo(() => {
    let rows = [...data]

    Object.entries(filters).forEach(([key, val]) => {
      if (val && val !== 'Tous') rows = rows.filter((r) => r[key] === val)
    })

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase()
      rows = rows.filter((row) =>
        searchKeys.some((key) => String(row[key] ?? '').toLowerCase().includes(q))
      )
    }

    if (sortKey) {
      rows.sort((a, b) => {
        const av = a[sortKey]
        const bv = b[sortKey]
        if (typeof av === 'number' && typeof bv === 'number') {
          return sortDir === 'asc' ? av - bv : bv - av
        }
        return sortDir === 'asc'
          ? String(av).localeCompare(String(bv), 'fr')
          : String(bv).localeCompare(String(av), 'fr')
      })
    }

    return rows
  }, [data, debouncedSearch, searchKeys, sortKey, sortDir, filters])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  return {
    rows: paged,
    total: filtered.length,
    page: Math.min(page, totalPages),
    totalPages,
    setPage,
    search,
    setSearch,
    sortKey,
    sortDir,
    toggleSort,
    filters,
    setFilters,
  }
}
