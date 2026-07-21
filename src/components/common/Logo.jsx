import { cn } from '../../utils/classNames'

export default function Logo({ collapsed = false, className }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center shrink-0 shadow-soft">
        <span className="text-white font-display font-bold text-sm">SIA</span>
      </div>
      {!collapsed && (
        <div className="leading-tight">
          <p className="font-display font-bold text-ink dark:text-white text-base">StageIA</p>
          <p className="text-[10px] text-slate-400 tracking-wide uppercase">IAAI Academy</p>
        </div>
      )}
    </div>
  )
}
