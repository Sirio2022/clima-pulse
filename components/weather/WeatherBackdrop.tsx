export function WeatherBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0)_70%)]" />
      <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0)_70%)]" />
      <div className="absolute -right-12 top-10 h-64 w-64 rounded-full border border-white/10 sm:h-72 sm:w-72" />
      <div className="absolute right-10 top-32 h-44 w-44 rounded-full border border-white/7 sm:h-52 sm:w-52" />
      <div className="absolute inset-0 bg-linear-to-b from-[#07101e]/15 via-transparent to-[#07101e]/25" />
      <div className="weather-texture absolute inset-0" />
    </div>
  )
}
