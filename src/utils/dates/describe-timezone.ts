export const describeTimezone = (timezone: string, locale: string) => {
  try {
    const timezoneName = new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      timeZoneName: "longGeneric",
    })
      .formatToParts(new Date())
      .find(part => part.type === "timeZoneName")?.value

    return timezoneName ?? timezone.replaceAll("_", " ")
  } catch {
    return timezone.replaceAll("_", " ")
  }
}
