import { type ReactNode, useEffect, useState } from "react"
import { WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import {
  PREVIEW_COUNT,
  SHORT_DATE_FORMAT,
} from "@/constants/weight/reminder-sheet"
import { toast } from "@/infrastructure/lib/toast"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useWeightReminder } from "@/presentation/stores/weight-reminder"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { requestNotificationPermission } from "@/utils/notifications/request-notification-permission"
import { getWeightReminderOccurrences } from "@/utils/progress/get-weight-reminder-occurrences"
import { getWeightReminderStart } from "@/utils/weight-reminder/get-weight-reminder-start"
import { WeightReminderSheetContext } from "./context"

const { reminderSheet: COPY } = PROGRESS_COPY

interface RootProps {
  children: ReactNode
  isVisible: boolean
  closeSheet: () => void
}

export const Root = ({ children, isVisible, closeSheet }: RootProps) => {
  const settings = useWeightReminder(({ state }) => state.settings)
  const setSettings = useWeightReminder(({ actions }) => actions.setSettings)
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
  }).map(
    date =>
      `${WEEK_DAY_SHORT_LABELS[weekDay].toLowerCase()}, ${formatInTimezone(date, SHORT_DATE_FORMAT)}`,
  )

  const submit = async () => {
    if (isEnabled && !(await requestNotificationPermission())) {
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
