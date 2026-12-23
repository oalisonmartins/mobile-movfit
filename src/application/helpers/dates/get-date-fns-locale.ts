import { getLocale } from "@/application/helpers/user/get-locale"
import { dateFnsLocales } from "@/shared/constants/dates/date-fns-locales"
import { DEFAULT_LOCALE } from "@/shared/constants/locale"

export function getDateFnsLocale(locale = getLocale()) {
  return dateFnsLocales[locale] ?? dateFnsLocales[DEFAULT_LOCALE]
}
