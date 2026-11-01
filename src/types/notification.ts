export interface AppNotification {
  id: string
  type: "weight" | "water" | "workout"
  message: string
  receivedAt: string
  read: boolean
  sourceId?: string
}
