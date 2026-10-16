export const languageFromLocale = (locale: string) => {
  return locale.startsWith("pt") ? "pt" : "en"
}
