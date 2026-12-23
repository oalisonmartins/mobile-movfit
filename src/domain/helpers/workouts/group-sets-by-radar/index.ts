import {
  MUSCLE_RADAR_GROUP_IDS,
  MUSCLE_RADAR_GROUPS,
} from "@/shared/constants/muscle-radar-groups"
import type { EmphasizedMuscle } from "@/shared/enums/workout"
import type { RadarAxis, SetsByMuscle } from "@/shared/types/workout-volume"
import { RadarExerciseInput } from "./types"

export function groupSetsByRadar(
  setsByMuscle: SetsByMuscle,
  exercises: RadarExerciseInput[] = [],
): RadarAxis[] {
  return MUSCLE_RADAR_GROUP_IDS.map(groupId => {
    const { label, muscles } = MUSCLE_RADAR_GROUPS[groupId]

    function isInGroup(muscle: EmphasizedMuscle | null) {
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
        .filter(exercise => {
          return isInGroup(exercise.muscle) && exercise.sets > 0
        })
        .map(({ name, sets }) => {
          return { name, sets }
        }),
    }
  })
}
