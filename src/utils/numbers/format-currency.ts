import { DEFAULT_CURRENCY } from "@/constants/locale"
import { getLocale } from "../get-locale"

export const formatCurrency = (value: number, currency = DEFAULT_CURRENCY) => {
  return new Intl.NumberFormat(getLocale(), {
    style: "currency",
    currency,
  }).format(value)
}
