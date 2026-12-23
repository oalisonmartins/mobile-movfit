import { isToday, isYesterday } from "date-fns"
import { GroupLabels } from "./types"

export function getGroupTitle(receivedAt: Date, labels: GroupLabels) {
  if (isToday(receivedAt)) {
    return labels.today
  }

  if (isYesterday(receivedAt)) {
    return labels.yesterday
  }

  return labels.formatDate(receivedAt)
}
