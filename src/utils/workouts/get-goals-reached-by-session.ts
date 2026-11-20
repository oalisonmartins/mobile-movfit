import { WEEKLY_SETS_RANGE } from "@/constants/training-volume"
import { EMPHASIZED_MUSCLES } from "@/enums/workout"
import type { SetsByMuscle } from "@/types/training-volume"

interface GetGoalsReachedBySessionInput {
  doneBefore: SetsByMuscle
  added: SetsByMuscle
}

export const getGoalsReachedBySession = ({
  doneBefore,
  added,
}: GetGoalsReachedBySessionInput) =>
  EMPHASIZED_MUSCLES.filter(muscle => {
    const before = doneBefore[muscle] ?? 0
    const after = before + (added[muscle] ?? 0)

    return before < WEEKLY_SETS_RANGE.min && after >= WEEKLY_SETS_RANGE.min
  })
