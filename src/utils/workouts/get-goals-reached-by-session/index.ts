import { WEEKLY_SETS_RANGE } from "@/constants/workout-volume"
import { EMPHASIZED_MUSCLES } from "@/domain/enums/workout"
import { GetGoalsReachedBySessionInput } from "./types"

export const getGoalsReachedBySession = ({
  doneBefore,
  added,
}: GetGoalsReachedBySessionInput) => {
  return EMPHASIZED_MUSCLES.filter(muscle => {
    const setsBefore = doneBefore[muscle] ?? 0
    const setsAfter = setsBefore + (added[muscle] ?? 0)

    return (
      setsBefore < WEEKLY_SETS_RANGE.min && setsAfter >= WEEKLY_SETS_RANGE.min
    )
  })
}
