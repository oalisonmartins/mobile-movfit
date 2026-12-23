import { formatNumber } from "@/application/helpers/numbers/format-number"

export function formatTick(value: number): string {
  return formatNumber(value, 1)
}
