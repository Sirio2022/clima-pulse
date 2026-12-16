"use client"

import { useClickOutside } from "@/hooks/use-click-outside"
import { ApiClientError, fetchCities } from "@/lib/api-client"
import type { City } from "@/types/weather"
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type Dispatch,
  type FocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type SubmitEvent as ReactSubmitEvent,
  type RefObject,
  type SetStateAction
} from "react"

export const MIN_QUERY_LENGTH = 2
const DEBOUNCE_MS = 300
const SEARCH_ERROR_FALLBACK =
  "No pudimos buscar ciudades. Revisa tu conexión e inténtalo de nuevo."

export type CitySearchStatus = "idle" | "loading" | "success" | "error"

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

export interface CitySearchController {
  readonly query: string
  readonly trimmedQuery: string
  readonly results: readonly City[]
  readonly status: CitySearchStatus
  readonly errorMessage: string | null
  readonly isOpen: boolean
  readonly highlightedIndex: number
  readonly isSearching: boolean
  readonly isLoading: boolean
  readonly hasResults: boolean
  readonly activeOptionId: string | undefined
  readonly inputId: string
  readonly listboxId: string
  readonly inputRef: RefObject<HTMLInputElement | null>
  readonly containerRef: RefObject<HTMLDivElement | null>
  readonly optionRefs: RefObject<Array<HTMLButtonElement | null>>
  readonly setHighlightedIndex: Dispatch<SetStateAction<number>>
  readonly handleChange: (event: ChangeEvent<HTMLInputElement>) => void
  readonly handleFocus: () => void
  readonly handleBlur: (event: FocusEvent<HTMLDivElement>) => void
  readonly handleKeyDown: (event: ReactKeyboardEvent<HTMLInputElement>) => void
  readonly handleSubmit: (event: ReactSubmitEvent<HTMLFormElement>) => void
  readonly clearSearch: () => void
  readonly chooseCity: (city: City) => void
  readonly retrySearch: () => void
}

export function useCitySearch(
  onSelectCity: (city: City) => void
): CitySearchController {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<City[]>([])
  const [status, setStatus] = useState<CitySearchStatus>("idle")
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

  useClickOutside(
    containerRef,
    () => {
      setIsOpen(false)
    },
    isOpen
  )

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

  return {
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
  }
}
