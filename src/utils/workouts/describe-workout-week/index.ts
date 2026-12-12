import { WEEK_DAYS, type WeekDay } from "@/domain/enums/workout"
import { getWeekDayLetters } from "@/presentation/components/shared/week-day-picker/get-week-day-letters"
import { WORKOUT_WEEK_COPY } from "@/presentation/copies/screens/onboarding"
import { describeRestDays } from "./describe-rest-days"

export const describeWorkoutWeek = (selectedWeekDays: WeekDay[]) => {
  if (selectedWeekDays.length === 0) {
    return WORKOUT_WEEK_COPY.chooseAtLeastOne
  }

  const letters = Array.from(getWeekDayLetters(selectedWeekDays).values())
  const restWeekDays = WEEK_DAYS.filter(
    weekDay => !selectedWeekDays.includes(weekDay),
  )

  // biome-ignore format: ternário legível
  const workouts = letters.length === 1
    ? WORKOUT_WEEK_COPY.singleWorkout
    : WORKOUT_WEEK_COPY.describeWorkouts(letters.length, letters[letters.length - 1])

  return `${workouts} ${describeRestDays(restWeekDays)}`
}
