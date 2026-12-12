import { Href } from "expo-router"
import { AppNotification } from "@/domain/types/notification"

export const NOTIFICATION_TYPES = [
  "weight",
  "hydration",
  "workout",
  "target",
  "meal",
  "summary",
] as const

export const NOTIFICATION_ROUTES: Record<AppNotification["type"], Href> = {
  weight: "/progress",
  hydration: "/hydration",
  workout: "/workout",
  target: "/profile/target",
  meal: "/diet",
  summary: "/weekly-summary",
}

export const MAX_STORED_NOTIFICATIONS = 30

export const MAX_NOTIFICATION_AGE_IN_DAYS = 30
