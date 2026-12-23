import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"
import { WeeklyAreaStatus } from "./types"

export function buildWeeklyHeadline(areas: WeeklyAreaStatus[]) {
  const onTrack = areas.filter(area => {
    return area.isOnTrack
  })
  const behind = areas.filter(area => {
    return !area.isOnTrack
  })

  if (behind.length === 0) {
    return WEEKLY_SUMMARY_COPY.headlines.allOnTrack
  }

  if (onTrack.length === 0) {
    return WEEKLY_SUMMARY_COPY.headlines.noneOnTrack
  }

  return WEEKLY_SUMMARY_COPY.headlines.describeMixed(
    onTrack[0].label,
    behind[0].label,
  )
}
