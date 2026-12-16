"use client"

import { SearchDropdown } from "@/components/city-search/SearchDropdown"
import { SearchInputAccessory } from "@/components/city-search/SearchInputAccessory"
import { SearchIcon } from "@/components/icons"
import { useCitySearch } from "@/hooks/use-city-search"
import type { City } from "@/types/weather"

interface CitySearchProps {
  readonly onSelectCity: (city: City) => void
}

export function CitySearch({ onSelectCity }: CitySearchProps) {
  const {
    query,
    trimmedQuery,
    results,
    status,
    errorMessage,
    isOpen,
    highlightedIndex,
    isSearching,
    isLoading,
    hasResults,
    activeOptionId,
    inputId,
    listboxId,
    inputRef,
    containerRef,
    optionRefs,
    setHighlightedIndex,
    handleChange,
    handleFocus,
    handleBlur,
    handleKeyDown,
    handleSubmit,
    clearSearch,
    chooseCity,
    retrySearch
  } = useCitySearch(onSelectCity)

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
              aria-haspopup="listbox"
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
              <SearchDropdown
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
