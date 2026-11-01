import { Href } from "expo-router"
import { AppNotification } from "@/types/notification"

export const WEIGHT_REMINDER_CHANNEL = { id: "weight-reminders", name: "Lembretes de pesagem" } as const

export const WEIGHT_REMINDER_ID_PREFIX = "weight-reminder-"

export const NOTIFICATION_TYPES = ["weight", "water", "workout"] as const

export const NOTIFICATION_ROUTES: Record<AppNotification["type"], Href> = {
  weight: "/weight",
  water: "/hydration",
  workout: "/workout",
}

export const MAX_STORED_NOTIFICATIONS = 30
