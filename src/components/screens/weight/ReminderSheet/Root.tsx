import { type ReactNode, useEffect, useState } from "react"
import { BottomSheet } from "@/components/common/BottomSheet"
import { WEEK_DAY_SHORT_LABELS } from "@/constants/labels"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import { toast } from "@/lib/toast"
import { useWeightReminder } from "@/stores/weight-reminder"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { requestNotificationPermission } from "@/utils/notifications/request-notification-permission"
import { getWeightReminderOccurrences } from "@/utils/progress/get-weight-reminder-occurrences"
import { getWeightReminderStart } from "@/utils/weight-reminder/get-weight-reminder-start"
import { WeightReminderSheetContext } from "./context"

const { reminderSheet: COPY } = PROGRESS_COPY
const PREVIEW_COUNT = 2
const SHORT_DATE_FORMAT = "d MMM"

type Props = {
  isVisible: boolean
  closeSheet: () => void
  children: ReactNode
}

export const Root = ({ isVisible, closeSheet, children }: Props) => {
  const settings = useWeightReminder(({ state }) => state.settings)
  const setSettings = useWeightReminder(({ actions }) => actions.setSettings)
  const [isEnabled, setIsEnabled] = useState(settings.isEnabled)
  const [weekDay, setWeekDay] = useState(settings.weekDay)

  useEffect(() => {
    if (!isVisible) return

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
      <BottomSheet visible={isVisible} onClose={closeSheet}>
        {children}
      </BottomSheet>
    </WeightReminderSheetContext>
  )
}
