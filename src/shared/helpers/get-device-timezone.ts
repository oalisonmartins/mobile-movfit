import { DEFAULT_TIMEZONE } from "@/shared/constants/locale"

export function getDeviceTimezone() {
  const { timeZone } = new Intl.DateTimeFormat().resolvedOptions()
  return timeZone || DEFAULT_TIMEZONE
}
