import { WEEK_DAYS, type WeekDay } from "@/enums/workout"

export const toggleWeekDay = (
  selectedWeekDays: WeekDay[],
  weekDay: WeekDay,
) => {
  const isSelected = selectedWeekDays.includes(weekDay)

  return WEEK_DAYS.filter(candidate =>
    candidate === weekDay ? !isSelected : selectedWeekDays.includes(candidate),
  )
}
