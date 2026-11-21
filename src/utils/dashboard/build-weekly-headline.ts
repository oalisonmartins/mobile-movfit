import { WEEKLY_SUMMARY_COPY } from "@/copies/screens/weekly-summary"

interface WeeklyAreaStatus {
  label: string
  isOnTrack: boolean
}

export const buildWeeklyHeadline = (areas: WeeklyAreaStatus[]) => {
  const onTrack = areas.filter(area => area.isOnTrack)
  const behind = areas.filter(area => !area.isOnTrack)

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
