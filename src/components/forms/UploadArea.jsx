import { useCallback, useState } from 'react'
import { UploadCloud, File as FileIcon, X } from 'lucide-react'
import { cn } from '../../utils/classNames'

export default function UploadArea({ onFiles, multiple = true }) {
  const [dragging, setDragging] = useState(false)
  const [files, setFiles] = useState([])

  const addFiles = useCallback((list) => {
    const arr = Array.from(list)
    setFiles((prev) => (multiple ? [...prev, ...arr] : arr))
    onFiles?.(arr)
  }, [multiple, onFiles])

  return (
    <div>
      <label
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files) }}
        className={cn(
          'flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-10 text-center cursor-pointer transition-colors',
          dragging ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-primary-300'
        )}
      >
        <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center">
          <UploadCloud className="w-6 h-6 text-primary-600 dark:text-primary-300" />
        </div>
        <p className="text-sm font-medium text-ink dark:text-white">Glissez-déposez vos fichiers ici</p>
        <p className="text-xs text-slate-400">ou cliquez pour parcourir — PDF, DOCX, ZIP jusqu'à 25 Mo</p>
        <input type="file" multiple={multiple} className="hidden" onChange={(e) => addFiles(e.target.files)} />
      </label>

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f, i) => (
            <li key={i} className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <FileIcon className="w-4 h-4 text-primary-500 shrink-0" />
              <span className="text-sm text-ink dark:text-slate-200 truncate flex-1">{f.name}</span>
              <button type="button" onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))} className="text-slate-400 hover:text-rose-500">
                <X className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
