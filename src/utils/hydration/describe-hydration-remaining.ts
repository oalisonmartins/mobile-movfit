import type { UnitSystem } from "@/enums/profile"
import { formatVolume } from "../units/format-volume"

export const describeHydrationRemaining = (
  consumed: number,
  target: number,
  unitSystem: UnitSystem,
) => {
  if (target <= 0) {
    return "Registre sua água ao longo do dia."
  }

  if (consumed >= target) {
    return "Meta batida! Continue se hidratando ao longo do dia. 💧"
  }

  return `Faltam ${formatVolume(target - consumed, unitSystem)} para a meta de hoje. Beba um copo a cada hora.`
}
