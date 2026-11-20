import { useWeightReminderSheet } from "./context"
import { WeightReminderConfig } from "./ReminderConfig"

export const Config = () => {
  const {
    remindersConfig,
    setRemindersConfig,
    remindersTime,
    setRemindersTime,
    timeError,
  } = useWeightReminderSheet()

  if (!remindersConfig.isAllowed) return null

  return (
    <WeightReminderConfig
      allowedWeekDays={remindersConfig.allowedWeekDays}
      remindersTime={remindersTime}
      setRemindersConfig={setRemindersConfig}
      setRemindersTime={setRemindersTime}
      timeError={timeError}
    />
  )
}
