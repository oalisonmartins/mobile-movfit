import { WeekDay } from "@/domain/enums/workout"
import {
  REST_WEEK_DAY_NAMES,
  WORKOUT_WEEK_COPY,
} from "@/presentation/copies/screens/onboarding"
import { joinWithAnd } from "@/utils/join-with-and"

export const describeRestDays = (restWeekDays: WeekDay[]) => {
  if (restWeekDays.length === 0) {
    return WORKOUT_WEEK_COPY.noRestDay
  }

  if (restWeekDays.length === 1) {
    return WORKOUT_WEEK_COPY.describeSingleRest(restWeekDays[0])
  }

  return WORKOUT_WEEK_COPY.describeRests(
    joinWithAnd(restWeekDays.map(weekDay => REST_WEEK_DAY_NAMES[weekDay])),
  )
}
