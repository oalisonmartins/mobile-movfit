import { getLocale } from "../get-locale"

export const formatPercent = (value: number) => {
  return new Intl.NumberFormat(getLocale(), {
    style: "percent",
    maximumFractionDigits: 0,
  }).format(value)
}
