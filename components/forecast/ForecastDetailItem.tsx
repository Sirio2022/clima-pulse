import type { ReactNode } from "react"

interface ForecastDetailItemProps {
  readonly icon: ReactNode
  readonly label: string
  readonly value: string
}

export function ForecastDetailItem({
  icon,
  label,
  value
}: ForecastDetailItemProps) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] bg-white/75 text-ink/55 dark:bg-white/10">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/40">
          {label}
        </p>
        <p className="mt-1 truncate text-sm font-semibold text-ink">{value}</p>
      </div>
    </div>
  )
}
