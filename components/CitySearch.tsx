"use client"

import {
  AlertIcon,
  MapPinIcon,
  RefreshIcon,
  SearchIcon,
  XIcon
} from "@/components/icons"
import { ApiClientError, fetchCities } from "@/lib/api-client"
import { SUGGESTED_CITIES } from "@/lib/cities"
import { countryFlag } from "@/lib/format"
import type { City } from "@/types/weather"
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type SubmitEvent as ReactSubmitEvent,
  type RefObject
} from "react"

const MIN_QUERY_LENGTH = 2
const DEBOUNCE_MS = 300
const SEARCH_ERROR_FALLBACK =
  "No pudimos buscar ciudades. Revisa tu conexión e inténtalo de nuevo."
const SEARCH_SKELETON_ITEMS = [
  "skeleton-1",
  "skeleton-2",
  "skeleton-3"
] as const

type SearchStatus = "idle" | "loading" | "success" | "error"

interface CitySearchProps {
  readonly onSelectCity: (city: City) => void
}

interface ResultsListProps {
  readonly listboxId: string
  readonly results: readonly City[]
  readonly highlightedIndex: number
  readonly optionRefs: RefObject<Array<HTMLButtonElement | null>>
  readonly onHighlight: (index: number) => void
  readonly onChoose: (city: City) => void
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  )
}

function isSearchShortcutKey(event: KeyboardEvent): boolean {
  const isSlash = event.key === "/"
  const isCommandK =
    (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k"
  return isSlash || isCommandK
}

function getNextHighlightIndex(
  current: number,
  delta: 1 | -1,
  total: number
): number {
  if (delta === 1) {
    return current < 0 ? 0 : (current + 1) % total
  }
  return current <= 0 ? total - 1 : current - 1
}

function getCitySecondaryLabel(city: City): string {
  const parts: string[] = []
  const admin = city.admin1
  if (
    admin &&
    admin.toLocaleLowerCase("es") !== city.name.toLocaleLowerCase("es")
  ) {
    parts.push(admin)
  }
  if (city.country) {
    parts.push(city.country)
  }
  return parts.join(", ")
}

function preventFocusLoss(event: ReactMouseEvent<HTMLButtonElement>): void {
  event.preventDefault()
}

function SuggestionPanel({
  onChoose
}: {
  readonly onChoose: (city: City) => void
}) {
  return (
    <div className="p-3.5 sm:p-4">
      <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">
        Explora algunas ciudades
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTED_CITIES.map((city) => (
          <button
            key={city.id}
            type="button"
            onClick={() => onChoose(city)}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/8 bg-cream/70 px-3 py-1.5 text-[13px] font-medium text-ink/75 transition hover:border-sky-300 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/60 dark:hover:bg-white/10"
          >
            <span aria-hidden="true">{countryFlag(city.countryCode)}</span>
            {city.name}
          </button>
        ))}
      </div>
      <p className="mt-3.5 px-1 text-xs leading-relaxed text-ink/45">
        Escribe al menos 2 letras para buscar en cualquier parte del mundo.
      </p>
    </div>
  )
}

function LoadingPanel() {
  return (
    <output className="block p-3" aria-label="Buscando ciudades">
      {SEARCH_SKELETON_ITEMS.map((item) => (
        <div
          key={item}
          className="flex animate-pulse items-center gap-3 px-2 py-2.5 motion-reduce:animate-none"
        >
          <div className="h-10 w-10 shrink-0 rounded-xl bg-ink/6" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-1/2 rounded-full bg-ink/8" />
            <div className="h-3 w-2/3 rounded-full bg-ink/5" />
          </div>
        </div>
      ))}
    </output>
  )
}

function ErrorPanel({
  message,
  onRetry
}: {
  readonly message: string | null
  readonly onRetry: () => void
}) {
  return (
    <div className="p-5 text-center" role="alert">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300">
        <AlertIcon className="h-5 w-5" />
      </div>
      <p className="mt-3 text-sm font-semibold text-ink">
        No pudimos completar la búsqueda
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/55">{message}</p>
      <button
        type="button"
        onMouseDown={preventFocusLoss}
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-95 dark:bg-sky-600 dark:hover:bg-sky-500 dark:focus-visible:ring-offset-slate-900"
      >
        <RefreshIcon className="h-3.5 w-3.5" />
        Reintentar
      </button>
    </div>
  )
}

function EmptyPanel({ query }: { readonly query: string }) {
  return (
    <div className="p-6 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-ink/4.5 text-ink/45">
        <SearchIcon className="h-5 w-5" />
      </div>
      <p className="mt-3 text-sm font-semibold text-ink">
        Sin resultados para “{query}”
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink/55">
        Revisa la ortografía o prueba con el nombre de otra ciudad cercana.
      </p>
    </div>
  )
}

interface SearchInputAccessoryProps {
  readonly isLoading: boolean
  readonly hasQuery: boolean
  readonly onClear: () => void
}

function SearchInputAccessory({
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

interface SearchDropdownPanelProps extends ResultsListProps {
  readonly isSearching: boolean
  readonly isLoading: boolean
  readonly status: SearchStatus
  readonly errorMessage: string | null
  readonly trimmedQuery: string
  readonly onRetry: () => void
}

function SearchDropdownPanel({
  isSearching,
  isLoading,
  status,
  errorMessage,
  trimmedQuery,
  onRetry,
  ...resultsProps
}: SearchDropdownPanelProps) {
  if (!isSearching) {
    return <SuggestionPanel onChoose={resultsProps.onChoose} />
  }
  if (isLoading) {
    return <LoadingPanel />
  }
  if (status === "error") {
    return <ErrorPanel message={errorMessage} onRetry={onRetry} />
  }
  if (resultsProps.results.length === 0) {
    return <EmptyPanel query={trimmedQuery} />
  }
  return <ResultsList {...resultsProps} />
}

function ResultsList({
  listboxId,
  results,
  highlightedIndex,
  optionRefs,
  onHighlight,
  onChoose
}: ResultsListProps) {
  return (
    <div>
      <p className="px-4 pb-1 pt-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">
        Resultados
      </p>
      <div
        id={listboxId}
        role="listbox"
        aria-label="Ciudades encontradas"
        className="favorites-scroll max-h-84 overflow-y-auto p-2"
      >
        {results.map((city, index) => {
          const isActive = index === highlightedIndex
          const secondary = getCitySecondaryLabel(city)

          return (
            <button
              key={city.id}
              ref={(element) => {
                optionRefs.current[index] = element
              }}
              id={`${listboxId}-option-${index}`}
              type="button"
              role="option"
              aria-selected={isActive}
              tabIndex={-1}
              onMouseEnter={() => onHighlight(index)}
              onMouseDown={preventFocusLoss}
              onClick={() => onChoose(city)}
              className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors focus:outline-none ${
                isActive
                  ? "bg-ink text-white dark:bg-sky-600"
                  : "text-ink hover:bg-ink/4.5"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[21px] leading-none ${
                  isActive ? "bg-white/10" : "bg-cream"
                }`}
                aria-hidden="true"
              >
                {countryFlag(city.countryCode)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">
                  {city.name}
                </span>
                <span
                  className={`mt-0.5 block truncate text-xs ${
                    isActive ? "text-white/65 dark:text-white/80" : "text-ink/50"
                  }`}
                >
                  {secondary || "Ubicación"}
                </span>
              </span>
              <MapPinIcon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? "text-sky-200" : "text-ink/25"
                }`}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function CitySearch({ onSelectCity }: CitySearchProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<City[]>([])
  const [status, setStatus] = useState<SearchStatus>("idle")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [searchNonce, setSearchNonce] = useState(0)

  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])

  const rawId = useId().replaceAll(/[^a-zA-Z0-9_-]/g, "")
  const inputId = `city-search-${rawId}`
  const listboxId = `city-results-${rawId}`

  const trimmedQuery = query.trim()
  const isSearching = trimmedQuery.length >= MIN_QUERY_LENGTH
  const isLoading = isSearching && (status === "loading" || status === "idle")
  const hasResults = isOpen && status === "success" && results.length > 0
  const activeOptionId =
    hasResults && highlightedIndex >= 0
      ? `${listboxId}-option-${highlightedIndex}`
      : undefined

  useEffect(() => {
    if (!isSearching) return

    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      fetchCities(trimmedQuery, controller.signal)
        .then((cities) => {
          if (controller.signal.aborted) return
          setResults(cities)
          setStatus("success")
          setHighlightedIndex(cities.length > 0 ? 0 : -1)
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted) return
          setResults([])
          setStatus("error")
          setErrorMessage(
            error instanceof ApiClientError
              ? error.message
              : SEARCH_ERROR_FALLBACK
          )
        })
    }, DEBOUNCE_MS)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [trimmedQuery, searchNonce, isSearching])

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat) return
      if (isEditableTarget(event.target)) return
      if (!isSearchShortcutKey(event)) return

      event.preventDefault()
      inputRef.current?.focus()
      setIsOpen(true)
    }

    document.addEventListener("keydown", handleGlobalKeyDown)
    return () => document.removeEventListener("keydown", handleGlobalKeyDown)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handlePointerDown = (event: PointerEvent) => {
      const container = containerRef.current
      if (!container) return
      if (event.target instanceof Node && !container.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || highlightedIndex < 0) return
    optionRefs.current[highlightedIndex]?.scrollIntoView({ block: "nearest" })
  }, [highlightedIndex, isOpen, results])

  const resetResults = () => {
    setResults([])
    setErrorMessage(null)
    setHighlightedIndex(-1)
  }

  const clearSearch = () => {
    setQuery("")
    setStatus("idle")
    resetResults()
    setIsOpen(true)
    inputRef.current?.focus()
  }

  const chooseCity = (city: City) => {
    setIsOpen(false)
    setQuery("")
    setStatus("idle")
    resetResults()
    onSelectCity(city)
    inputRef.current?.blur()
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setQuery(value)
    setIsOpen(true)

    const nextTrimmed = value.trim()
    if (nextTrimmed.length < MIN_QUERY_LENGTH) {
      setStatus("idle")
      resetResults()
      return
    }
    if (nextTrimmed === trimmedQuery) return

    setStatus("loading")
    resetResults()
  }

  const handleFocus = () => {
    setIsOpen(true)
  }

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget
    if (
      nextTarget instanceof Node &&
      containerRef.current?.contains(nextTarget)
    ) {
      return
    }
    setIsOpen(false)
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
        return
      }
      if (results.length === 0) return
      const delta = event.key === "ArrowDown" ? 1 : -1
      setHighlightedIndex((current) =>
        getNextHighlightIndex(current, delta, results.length)
      )
      return
    }
    if (event.key === "Escape" && isOpen) {
      event.preventDefault()
      setIsOpen(false)
    }
  }

  const handleSubmit = (event: ReactSubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === "success" && results.length > 0) {
      const city = results[highlightedIndex] ?? results[0]
      if (city) {
        chooseCity(city)
        return
      }
    }
    setIsOpen(true)
  }

  const retrySearch = () => {
    setStatus("loading")
    resetResults()
    setSearchNonce((nonce) => nonce + 1)
  }

  return (
    <div className="relative z-40 w-full lg:w-100 lg:shrink-0">
      <form role="search" onSubmit={handleSubmit} noValidate>
        <div ref={containerRef} className="relative" onBlur={handleBlur}>
          <div className="flex h-14 items-center gap-3 rounded-[22px] border border-white/85 bg-white/80 px-4 shadow-[0_22px_55px_-28px_rgba(20,33,43,0.45)] backdrop-blur-xl transition duration-300 focus-within:border-sky-400/70 focus-within:bg-white/95 focus-within:shadow-[0_26px_60px_-26px_rgba(31,111,214,0.42)] focus-within:ring-4 focus-within:ring-sky-300/20 sm:h-15 sm:px-5 dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_22px_55px_-28px_rgba(0,0,0,0.75)] dark:focus-within:border-sky-400/60 dark:focus-within:bg-slate-900/90 dark:focus-within:shadow-[0_26px_60px_-26px_rgba(56,189,248,0.35)]">
            <SearchIcon className="h-5 w-5 shrink-0 text-ink/45" />
            <label htmlFor={inputId} className="sr-only">
              Buscar ciudad
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              role="combobox"
              aria-expanded={isOpen}
              aria-controls={hasResults ? listboxId : undefined}
              aria-autocomplete="list"
              aria-activedescendant={activeOptionId}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="search"
              placeholder="Busca una ciudad…"
              value={query}
              onChange={handleChange}
              onFocus={handleFocus}
              onKeyDown={handleKeyDown}
              className="h-full min-w-0 flex-1 bg-transparent text-[15px] font-medium text-ink outline-none placeholder:font-normal placeholder:text-ink/40 sm:text-base"
            />
            <SearchInputAccessory
              isLoading={isLoading}
              hasQuery={query.length > 0}
              onClear={clearSearch}
            />
          </div>

          {isOpen ? (
            <div className="absolute inset-x-0 top-[calc(100%+10px)] z-50 overflow-hidden rounded-3xl border border-white/85 bg-white/95 shadow-[0_32px_80px_-28px_rgba(20,33,43,0.5)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/95 dark:shadow-[0_32px_80px_-28px_rgba(0,0,0,0.8)]">
              <SearchDropdownPanel
                isSearching={isSearching}
                isLoading={isLoading}
                status={status}
                errorMessage={errorMessage}
                trimmedQuery={trimmedQuery}
                onRetry={retrySearch}
                listboxId={listboxId}
                results={results}
                highlightedIndex={highlightedIndex}
                optionRefs={optionRefs}
                onHighlight={setHighlightedIndex}
                onChoose={chooseCity}
              />
            </div>
          ) : null}
        </div>
      </form>
    </div>
  )
}
