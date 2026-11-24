import { getLocale } from "../user/get-locale"

export const formatDecimal = (value: number, fractionDigits = 1) => {
  return new Intl.NumberFormat(getLocale(), {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
}
