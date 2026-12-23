import { isToday } from "date-fns"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { CONNECTIVITY_COPY } from "@/presentation/copies/screens/connectivity"
import { useConnectivity as useConnectivityStore } from "@/presentation/stores/connectivity"
import { CLOCK_FORMAT } from "@/shared/constants/date-formats"

const SHORT_DATE_FORMAT = "d MMM"

export function useConnectivity() {
  const isOffline = useConnectivityStore(({ state }) => {
    return state.isOffline
  })
  const lastOnlineAt = useConnectivityStore(({ state }) => {
    return state.lastOnlineAt
  })

  return {
    isOffline,
    message: CONNECTIVITY_COPY.describeOffline({
      day: isToday(lastOnlineAt)
        ? CONNECTIVITY_COPY.today
        : formatInTimezone(lastOnlineAt, SHORT_DATE_FORMAT),
      time: formatInTimezone(lastOnlineAt, CLOCK_FORMAT),
    }),
  }
}
