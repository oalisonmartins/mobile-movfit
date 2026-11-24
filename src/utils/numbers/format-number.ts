import { getLocale } from "../user/get-locale"

export const formatNumber = (value: number, maximumFractionDigits = 0) => {
  return new Intl.NumberFormat(getLocale(), {
    maximumFractionDigits,
  }).format(value)
}
