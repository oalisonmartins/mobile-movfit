import { Locale } from "date-fns"
import { enUS, ptBR } from "date-fns/locale"
import { DEFAULT_LOCALE } from "@/constants/locale"
import { getLocale } from "../get-locale"

const dateFnsLocales: Record<string, Locale> = {
  "pt-BR": ptBR,
  "en-US": enUS,
}

export const getDateFnsLocale = (locale = getLocale()) => {
  return dateFnsLocales[locale] ?? dateFnsLocales[DEFAULT_LOCALE]
}
