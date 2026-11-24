import { SetsByMuscle } from "@/types/workout-volume"

export type GetGoalsReachedBySessionInput = {
  doneBefore: SetsByMuscle
  added: SetsByMuscle
}
