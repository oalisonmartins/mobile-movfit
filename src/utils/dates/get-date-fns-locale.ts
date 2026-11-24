import { dateFnsLocales } from "@/constants/dates/date-fns-locales"
import { DEFAULT_LOCALE } from "@/constants/locale"
import { getLocale } from "../user/get-locale"

export const getDateFnsLocale = (locale = getLocale()) => {
  return dateFnsLocales[locale] ?? dateFnsLocales[DEFAULT_LOCALE]
}
