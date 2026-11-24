import { isToday, isYesterday } from "date-fns"
import { GroupLabels } from "./types"

export const getGroupTitle = (receivedAt: Date, labels: GroupLabels) => {
  if (isToday(receivedAt)) {
    return labels.today
  }

  if (isYesterday(receivedAt)) {
    return labels.yesterday
  }

  return labels.formatDate(receivedAt)
}
