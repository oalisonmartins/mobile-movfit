import {
  REST_WEEK_DAY_NAMES,
  WORKOUT_WEEK_COPY,
} from "@/presentation/copies/screens/onboarding"
import { WeekDay } from "@/shared/enums/week-day"
import { joinWithAnd } from "@/shared/helpers/join-with-and"

export function describeRestDays(restWeekDays: WeekDay[]) {
  if (restWeekDays.length === 0) {
    return WORKOUT_WEEK_COPY.noRestDay
  }

  if (restWeekDays.length === 1) {
    return WORKOUT_WEEK_COPY.describeSingleRest(restWeekDays[0])
  }

  return WORKOUT_WEEK_COPY.describeRests(
    joinWithAnd(
      restWeekDays.map(weekDay => {
        return REST_WEEK_DAY_NAMES[weekDay]
      }),
    ),
  )
}
