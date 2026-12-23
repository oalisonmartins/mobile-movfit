import { type ReactNode, useEffect, useState } from "react"
import { notificationController } from "@/application/controllers/notification-controller"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { getWeightReminderOccurrences } from "@/application/helpers/progress/get-weight-reminder-occurrences"
import { getWeightReminderStart } from "@/application/helpers/weight-reminder/get-weight-reminder-start"
import { useWeightReminder } from "@/application/stores/weight-reminder"
import {
  PREVIEW_COUNT,
  SHORT_DATE_FORMAT,
} from "@/presentation/constants/weight/reminder-sheet"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { WEEK_DAY_SHORT_LABELS } from "@/shared/constants/week-day-labels"
import { toast } from "@/shared/lib/toast"
import { WeightReminderSheetContext } from "./context"

const { reminderSheet: COPY } = PROGRESS_COPY

interface RootProps {
  children: ReactNode
  isVisible: boolean
  closeSheet: () => void
}

export function Root({ children, isVisible, closeSheet }: RootProps) {
  const settings = useWeightReminder(({ state }) => {
    return state.settings
  })
  const setSettings = useWeightReminder(({ actions }) => {
    return actions.setSettings
  })
  const [isEnabled, setIsEnabled] = useState(settings.isEnabled)
  const [weekDay, setWeekDay] = useState(settings.weekDay)

  useEffect(() => {
    if (!isVisible) {
      return
    }

    setIsEnabled(settings.isEnabled)
    setWeekDay(settings.weekDay)
  }, [isVisible, settings])

  const canKeepStart =
    settings.isEnabled && settings.weekDay === weekDay && settings.startsOn
  const startsOn = canKeepStart
    ? settings.startsOn
    : getWeightReminderStart(weekDay)

  const nextDates = getWeightReminderOccurrences({
    weekDay,
    startsOn,
    count: PREVIEW_COUNT,
  }).map(date => {
    return `${WEEK_DAY_SHORT_LABELS[weekDay].toLowerCase()}, ${formatInTimezone(date, SHORT_DATE_FORMAT)}`
  })

  async function submit() {
    if (
      isEnabled &&
      !(await notificationController.requestNotificationPermission())
    ) {
      toast.error(COPY.permissionDenied)
      return
    }

    setSettings({ isEnabled, weekDay, startsOn })
    toast.success(isEnabled ? COPY.saved : COPY.disabled)
    closeSheet()
  }

  return (
    <WeightReminderSheetContext
      value={{
        isEnabled,
        setIsEnabled,
        weekDay,
        setWeekDay,
        nextDates,
        submit,
      }}
    >
      <BottomSheet isVisible={isVisible} onClose={closeSheet}>
        {children}
      </BottomSheet>
    </WeightReminderSheetContext>
  )
}
