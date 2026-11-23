export interface AppNotification {
  id: string
  type: "weight" | "water" | "workout" | "target"
  message: string
  receivedAt: string
  read: boolean
  sourceId?: string
}
