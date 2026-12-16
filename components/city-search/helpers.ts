import type { City } from "@/types/weather"
import type { MouseEvent as ReactMouseEvent } from "react"

export function preventFocusLoss(
  event: ReactMouseEvent<HTMLButtonElement>
): void {
  event.preventDefault()
}

export function getCitySecondaryLabel(city: City): string {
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
