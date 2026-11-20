import { Dispatch, SetStateAction } from "react"
import { View } from "react-native"
import { ChipToggle, Input } from "@/components/common/Input"
import { spacing } from "@/constants/theme"
import { WEEK_DAYS, WeekDay } from "@/enums/workout"
import { ReminderConfig } from "@/stores/weight-reminder"

const WEEK: Record<WeekDay, string> = {
  MONDAY: "Seg",
  TUESDAY: "Ter",
  WEDNESDAY: "Qua",
  THURSDAY: "Qui",
  FRIDAY: "Sex",
  SATURDAY: "Sáb",
  SUNDAY: "Dom",
}

type Props = {
  allowedWeekDays: WeekDay[]
  remindersTime: string
  setRemindersTime: Dispatch<SetStateAction<string>>
  setRemindersConfig: Dispatch<SetStateAction<ReminderConfig>>
  timeError?: string
}

export const WeightReminderConfig = ({
  allowedWeekDays,
  remindersTime,
  setRemindersConfig,
  setRemindersTime,
  timeError,
}: Props) => {
  return (
    <>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2] }}>
        {WEEK_DAYS.map(weekDay => (
          <ChipToggle
            key={weekDay}
            label={WEEK[weekDay]}
            selected={allowedWeekDays.includes(weekDay)}
            onPress={() => {
              if (allowedWeekDays.includes(weekDay)) {
                return setRemindersConfig(config => ({
                  ...config,
                  allowedWeekDays: config.allowedWeekDays.filter(
                    day => day !== weekDay,
                  ),
                }))
              }

              setRemindersConfig(config => ({
                ...config,
                allowedWeekDays: [...config.allowedWeekDays, weekDay],
              }))
            }}
          />
        ))}
      </View>

      <Input
        label="Horário dos lembretes"
        keyboardType="number-pad"
        placeholder="07:00"
        value={remindersTime}
        onChangeText={value => setRemindersTime(maskTimeInput(value))}
        error={timeError}
        maxLength={5}
      />
    </>
  )
}

const maskTimeInput = (value: string): string => {
  const digits = value.replace(/\D/g, "").slice(0, 4)

  if (digits.length <= 2) return digits

  return `${digits.slice(0, 2)}:${digits.slice(2)}`
}
