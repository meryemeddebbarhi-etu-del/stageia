import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useTable } from '../../hooks/useTable'
import Select from '../ui/Select'
import EmptyState from '../common/EmptyState'
import { cn } from '../../utils/classNames'

// Table réutilisable : recherche, tri, pagination, filtres, actions.
// columns: [{ key, label, sortable, render(row) }]
// filters: [{ key, label, options }]
export default function DataTable({ data, columns, searchKeys = [], searchPlaceholder = 'Rechercher…', filters = [], pageSize = 5, actions }) {
  const table = useTable(data, { searchKeys, pageSize })

  return (
    <div className="card overflow-hidden">
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-800">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={table.search}
            onChange={(e) => { table.setSearch(e.target.value); table.setPage(1) }}
            placeholder={searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-3 py-2.5 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none"
          />
        </div>
        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <select
                key={f.key}
                onChange={(e) => { table.setFilters((prev) => ({ ...prev, [f.key]: e.target.value })); table.setPage(1) }}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 focus:border-primary-500 outline-none"
              >
                <option value="Tous">{f.label}</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            ))}
          </div>
        )}
      </div>

      {table.rows.length === 0 ? (
        <EmptyState title="Aucun résultat" description="Essayez d'ajuster votre recherche ou vos filtres." />
      ) : (
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-left">
                {columns.map((col) => (
                  <th key={col.key} className="px-5 py-3 font-medium text-slate-400 whitespace-nowrap">
                    {col.sortable ? (
                      <button onClick={() => table.toggleSort(col.key)} className="flex items-center gap-1 hover:text-slate-600 dark:hover:text-slate-300">
                        {col.label}
                        {table.sortKey === col.key ? (
                          table.sortDir === 'asc' ? <ArrowUp className="w-3.5 h-3.5" /> : <ArrowDown className="w-3.5 h-3.5" />
                        ) : <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />}
                      </button>
                    ) : col.label}
                  </th>
                ))}
                {actions && <th className="px-5 py-3 font-medium text-slate-400 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, idx) => (
                <tr key={row.id ?? idx} className="border-b border-slate-50 dark:border-slate-800/60 last:border-0 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-3.5 text-ink dark:text-slate-200 align-middle">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                  {actions && <td className="px-5 py-3.5 text-right">{actions(row)}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {table.rows.length > 0 && (
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-400">{table.total} résultat{table.total > 1 ? 's' : ''}</p>
          <div className="flex items-center gap-1">
            <button
              disabled={table.page <= 1}
              onClick={() => table.setPage((p) => p - 1)}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
            ><ChevronLeft className="w-4 h-4" /></button>
            <span className="text-xs text-slate-500 px-2">{table.page} / {table.totalPages}</span>
            <button
              disabled={table.page >= table.totalPages}
              onClick={() => table.setPage((p) => p + 1)}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
            ><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    </div>
  )
}
