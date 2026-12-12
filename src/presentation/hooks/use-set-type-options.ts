import { useMemo } from "react"
import {
  CUSTOM_SET_TYPE_CATEGORY,
  CUSTOM_SET_TYPE_DESCRIPTION,
  DEFAULT_SET_TYPE_OPTIONS,
} from "@/constants/set-types"
import type { SetTypeOption } from "@/domain/types/set-type"
import { useWorkoutSetTypes } from "@/presentation/hooks/data/workout/use-workout-set-types"

export const useSetTypeOptions = () => {
  const { data: workoutSetTypes } = useWorkoutSetTypes()

  return useMemo<SetTypeOption[]>(
    () => [
      ...DEFAULT_SET_TYPE_OPTIONS,
      ...(workoutSetTypes ?? [])
        .filter(workoutSetType => workoutSetType.isCustom)
        .map(workoutSetType => ({
          id: workoutSetType.id,
          label: workoutSetType.name,
          description: CUSTOM_SET_TYPE_DESCRIPTION,
          shortLabel: workoutSetType.name.charAt(0).toUpperCase(),
          category: CUSTOM_SET_TYPE_CATEGORY,
          isCustom: true,
        })),
    ],
    [workoutSetTypes],
  )
}
