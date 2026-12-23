export const REMINDER_CHANNEL = {
  id: "reminders",
  name: "Lembretes",
} as const

// Daily slots use one repeating trigger each; on iOS a slot skipped today falls back to this many one-shot days.
// Worst case stays well under Android's 50 and iOS's 64 pending triggers.
export const DAILY_REMINDER_SCHEDULED_DAYS = 2
