import { WEEK_DAYS, type WeekDay } from "@/enums/workout"

export const toggleWeekDay = (
  selectedWeekDays: WeekDay[],
  weekDay: WeekDay,
) => {
  const isSelected = selectedWeekDays.includes(weekDay)

  return WEEK_DAYS.filter(candidate => {
    if (candidate === weekDay) {
      return !isSelected
    }

    return selectedWeekDays.includes(candidate)
  })
}
