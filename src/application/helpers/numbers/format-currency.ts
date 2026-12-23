import { getLocale } from "@/application/helpers/user/get-locale"
import { DEFAULT_CURRENCY } from "@/shared/constants/locale"

export function formatCurrency(value: number, currency = DEFAULT_CURRENCY) {
  return new Intl.NumberFormat(getLocale(), {
    style: "currency",
    currency,
  }).format(value)
}
