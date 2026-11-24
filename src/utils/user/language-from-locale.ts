export const languageFromLocale = (locale: string) => {
  if (locale.startsWith("pt")) {
    return "pt"
  } else if (locale.startsWith("en")) {
    return "en"
  }

  return "es"
}
