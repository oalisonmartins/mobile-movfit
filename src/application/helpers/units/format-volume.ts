import { formatNumber } from "@/application/helpers/numbers/format-number"
import { UNIT_LABELS } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"

export function formatVolume(value: number, unitSystem: UnitSystem) {
  // biome-ignore format: ternário legível
  const fractionDigits = unitSystem === "IMPERIAL"
    ? 1
    : 0

  return `${formatNumber(value, fractionDigits)} ${UNIT_LABELS[unitSystem].volume}`
}
