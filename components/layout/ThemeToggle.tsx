"use client"

import { MoonIcon, SunIcon } from "@/components/icons"
import { toggleTheme, useTheme } from "@/lib/theme"

export function ThemeToggle() {
  const theme = useTheme()
  const isDark = theme === "dark"
  const label = isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"

  return (
    <button
      type="button"
      onClick={() => {
        toggleTheme()
      }}
      aria-label={label}
      title={label}
      className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full border border-white/80 bg-white/60 px-3 text-[11px] font-semibold text-ink/70 shadow-sm backdrop-blur-md transition hover:border-sky-300 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream active:scale-95 sm:h-10 sm:px-3.5 sm:text-xs dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-400/50 dark:hover:bg-white/10"
    >
      {isDark ? (
        <SunIcon className="h-4 w-4" />
      ) : (
        <MoonIcon className="h-4 w-4" />
      )}
      <span className="hidden sm:inline">
        {isDark ? "Modo claro" : "Modo oscuro"}
      </span>
    </button>
  )
}
