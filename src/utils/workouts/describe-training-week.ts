import { getWeekDayLetters } from "@/components/common/WeekDayPicker/get-week-day-letters"
import {
  REST_WEEK_DAY_NAMES,
  TRAINING_WEEK_COPY,
} from "@/copies/screens/onboarding"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { joinWithAnd } from "@/utils/join-with-and"

const describeRestDays = (restWeekDays: WeekDay[]) => {
  if (restWeekDays.length === 0) {
    return TRAINING_WEEK_COPY.noRestDay
  }

  if (restWeekDays.length === 1) {
    return TRAINING_WEEK_COPY.describeSingleRest(restWeekDays[0])
  }

  return TRAINING_WEEK_COPY.describeRests(
    joinWithAnd(restWeekDays.map(weekDay => REST_WEEK_DAY_NAMES[weekDay])),
  )
}

export const describeTrainingWeek = (selectedWeekDays: WeekDay[]) => {
  if (selectedWeekDays.length === 0) {
    return TRAINING_WEEK_COPY.chooseAtLeastOne
  }

  const letters = [...getWeekDayLetters(selectedWeekDays).values()]
  const restWeekDays = WEEK_DAYS.filter(
    weekDay => !selectedWeekDays.includes(weekDay),
  )
  const workouts =
    letters.length === 1
      ? TRAINING_WEEK_COPY.singleWorkout
      : TRAINING_WEEK_COPY.describeWorkouts(
          letters.length,
          letters[letters.length - 1],
        )

  return `${workouts} ${describeRestDays(restWeekDays)}`
}
