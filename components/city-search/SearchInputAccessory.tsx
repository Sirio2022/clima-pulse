import { preventFocusLoss } from "@/components/city-search/helpers"
import { XIcon } from "@/components/icons"

interface SearchInputAccessoryProps {
  readonly isLoading: boolean
  readonly hasQuery: boolean
  readonly onClear: () => void
}

export function SearchInputAccessory({
  isLoading,
  hasQuery,
  onClear
}: SearchInputAccessoryProps) {
  if (isLoading) {
    return (
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center"
        aria-hidden="true"
      >
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/15 border-t-ink motion-reduce:animate-none" />
      </span>
    )
  }

  if (hasQuery) {
    return (
      <button
        type="button"
        onMouseDown={preventFocusLoss}
        onClick={onClear}
        aria-label="Limpiar búsqueda"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/40 transition hover:bg-ink/6 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <XIcon className="h-4 w-4" />
      </button>
    )
  }

  return (
    <kbd
      className="hidden shrink-0 items-center justify-center rounded-lg border border-ink/10 bg-white/70 px-2 py-1 font-sans text-[11px] font-semibold text-ink/40 shadow-sm sm:inline-flex dark:border-white/10 dark:bg-white/5"
      aria-hidden="true"
    >
      /
    </kbd>
  )
}
