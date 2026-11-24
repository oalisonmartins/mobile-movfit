export interface AppNotification {
  id: string
  type: "weight" | "water" | "workout" | "target" | "meal" | "summary"
  message: string
  receivedAt: string
  read: boolean
  sourceId?: string
}
