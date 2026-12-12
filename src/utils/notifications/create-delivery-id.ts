import { ReceiveNotificationInput } from "@/presentation/stores/notifications/types"
import { toApiDate } from "../dates/to-api-date"

export const createDeliveryId = ({
  sourceId,
  receivedAt,
}: Pick<ReceiveNotificationInput, "sourceId" | "receivedAt">) => {
  return `${sourceId}-${toApiDate(new Date(receivedAt))}`
}
