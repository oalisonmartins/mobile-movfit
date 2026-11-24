import { Href } from "expo-router"
import { AppNotification } from "@/types/notification"

export const NOTIFICATION_TYPES = [
  "weight",
  "water",
  "workout",
  "target",
] as const

export const NOTIFICATION_ROUTES: Record<AppNotification["type"], Href> = {
  weight: "/progress",
  water: "/hydration",
  workout: "/workout",
  target: "/profile/target",
}

export const MAX_STORED_NOTIFICATIONS = 30

export const MAX_NOTIFICATION_AGE_IN_DAYS = 30
