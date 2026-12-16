import {
  getCitySecondaryLabel,
  preventFocusLoss
} from "@/components/city-search/helpers"
import {
  EmptyPanel,
  ErrorPanel,
  LoadingPanel,
  SuggestionPanel
} from "@/components/city-search/SearchPanels"
import { MapPinIcon } from "@/components/icons"
import type { CitySearchStatus } from "@/hooks/use-city-search"
import { countryFlag } from "@/lib/format"
import type { City } from "@/types/weather"
import type { RefObject } from "react"

interface ResultsListProps {
  readonly listboxId: string
  readonly results: readonly City[]
  readonly highlightedIndex: number
  readonly optionRefs: RefObject<Array<HTMLButtonElement | null>>
  readonly onHighlight: (index: number) => void
  readonly onChoose: (city: City) => void
}

interface SearchDropdownProps extends ResultsListProps {
  readonly isSearching: boolean
  readonly isLoading: boolean
  readonly status: CitySearchStatus
  readonly errorMessage: string | null
  readonly trimmedQuery: string
  readonly onRetry: () => void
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
                    isActive
                      ? "text-white/65 dark:text-white/80"
                      : "text-ink/50"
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

export function SearchDropdown({
  isSearching,
  isLoading,
  status,
  errorMessage,
  trimmedQuery,
  onRetry,
  ...resultsProps
}: SearchDropdownProps) {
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
