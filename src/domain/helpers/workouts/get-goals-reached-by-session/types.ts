import { SetsByMuscle } from "@/shared/types/workout-volume"

export type GetGoalsReachedBySessionInput = {
  doneBefore: SetsByMuscle
  added: SetsByMuscle
}
