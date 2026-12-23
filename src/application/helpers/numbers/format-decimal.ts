import { getLocale } from "@/application/helpers/user/get-locale"

export function formatDecimal(value: number, fractionDigits = 1) {
  return new Intl.NumberFormat(getLocale(), {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
}
