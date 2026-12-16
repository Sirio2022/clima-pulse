import type { ReactNode } from "react"

interface MetricTileProps {
  readonly icon: ReactNode
  readonly label: string
  readonly value: string
  readonly detail: string
}

export function MetricTile({ icon, label, value, detail }: MetricTileProps) {
  return (
    <div className="rounded-2xl border border-white/15 bg-slate-950/20 px-3 py-3.5 backdrop-blur-md sm:px-4">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/65 sm:text-[11px] sm:tracking-[0.16em]">
        {icon}
        <span>{label}</span>
      </div>
      <p className="mt-2 text-[21px] font-semibold leading-none tracking-[-0.02em] text-white sm:text-[22px]">
        {value}
      </p>
      <p
        className="mt-1.5 truncate text-[11px] font-medium text-white/60 sm:text-xs"
        title={detail}
      >
        {detail}
      </p>
    </div>
  )
}
