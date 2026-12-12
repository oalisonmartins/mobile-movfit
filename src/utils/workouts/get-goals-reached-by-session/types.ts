import { SetsByMuscle } from "@/domain/types/workout-volume"

export type GetGoalsReachedBySessionInput = {
  doneBefore: SetsByMuscle
  added: SetsByMuscle
}
