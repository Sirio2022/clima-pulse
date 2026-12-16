import { CitySearch } from "@/components/CitySearch"
import type { City } from "@/types/weather"

interface HeroSectionProps {
  readonly onSelectCity: (city: City) => void
}

function HeroCopy() {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/45">
        <span className="h-px w-8 bg-ink/25" aria-hidden="true" />
        {"Tu clima, al instante"}
      </p>
      <h1 className="mt-4 font-display text-[36px] leading-[0.97] tracking-[-0.02em] text-ink min-[400px]:text-[42px] sm:text-[58px] lg:text-[68px]">
        <span className="block">El pulso del cielo,</span>
        <span className="block italic text-[#1b66c9] dark:text-sky-300">
          donde estés.
        </span>
      </h1>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/60 sm:text-base">
        Busca cualquier ciudad del mundo, consulta su clima al momento y guarda
        tus lugares favoritos para tenerlos siempre a mano.
      </p>
    </div>
  )
}

export function HeroSection({ onSelectCity }: HeroSectionProps) {
  return (
    <section className="relative z-30 pb-8 pt-3 sm:pb-10 sm:pt-7 lg:pt-9">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <HeroCopy />
        <CitySearch onSelectCity={onSelectCity} />
      </div>
    </section>
  )
}
