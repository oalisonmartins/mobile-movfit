export function describeTimezone(timezone: string, locale: string) {
  try {
    const timezoneName = new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      timeZoneName: "longGeneric",
    })
      .formatToParts(new Date())
      .find(part => {
        return part.type === "timeZoneName"
      })?.value

    return timezoneName ?? timezone.replaceAll("_", " ")
  } catch {
    return timezone.replaceAll("_", " ")
  }
}
