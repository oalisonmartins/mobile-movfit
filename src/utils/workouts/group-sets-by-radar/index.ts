import {
  MUSCLE_RADAR_GROUP_IDS,
  MUSCLE_RADAR_GROUPS,
} from "@/constants/muscle-radar-groups"
import type { EmphasizedMuscle } from "@/domain/enums/workout"
import type { RadarAxis, SetsByMuscle } from "@/domain/types/workout-volume"
import { RadarExerciseInput } from "./types"

export const groupSetsByRadar = (
  setsByMuscle: SetsByMuscle,
  exercises: RadarExerciseInput[] = [],
): RadarAxis[] => {
  return MUSCLE_RADAR_GROUP_IDS.map(groupId => {
    const { label, muscles } = MUSCLE_RADAR_GROUPS[groupId]

    const isInGroup = (muscle: EmphasizedMuscle | null) => {
      if (muscle !== null && muscles.includes(muscle)) {
        return true
      }

      return false
    }

    const value = muscles.reduce((total, muscle) => {
      return total + (setsByMuscle[muscle] ?? 0)
    }, 0)

    return {
      groupId,
      label,
      value,
      exercises: exercises
        .filter(exercise => isInGroup(exercise.muscle) && exercise.sets > 0)
        .map(({ name, sets }) => ({ name, sets })),
    }
  })
}
