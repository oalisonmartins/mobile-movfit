import { getLocale } from "@/application/helpers/user/get-locale"

export function formatNumber(value: number, maximumFractionDigits = 0) {
  return new Intl.NumberFormat(getLocale(), {
    maximumFractionDigits,
  }).format(value)
}
