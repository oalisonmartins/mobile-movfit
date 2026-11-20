import {
  MUSCLE_RADAR_GROUP_IDS,
  MUSCLE_RADAR_GROUPS,
} from "@/constants/muscle-radar-groups"
import type { EmphasizedMuscle } from "@/enums/workout"
import type {
  RadarAxis,
  RadarAxisExercise,
  SetsByMuscle,
} from "@/types/training-volume"

interface RadarExerciseInput extends RadarAxisExercise {
  muscle: EmphasizedMuscle | null
}

export const groupSetsByRadar = (
  setsByMuscle: SetsByMuscle,
  exercises: RadarExerciseInput[] = [],
): RadarAxis[] =>
  MUSCLE_RADAR_GROUP_IDS.map(groupId => {
    const { label, muscles } = MUSCLE_RADAR_GROUPS[groupId]
    const isInGroup = (muscle: EmphasizedMuscle | null) =>
      muscle !== null && muscles.includes(muscle)

    return {
      groupId,
      label,
      value: muscles.reduce(
        (total, muscle) => total + (setsByMuscle[muscle] ?? 0),
        0,
      ),
      exercises: exercises
        .filter(exercise => isInGroup(exercise.muscle) && exercise.sets > 0)
        .map(({ name, sets }) => ({ name, sets })),
    }
  })
