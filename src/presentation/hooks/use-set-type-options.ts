import { useMemo } from "react"
import { useGetWorkoutSetTypes } from "@/application/hooks/data/workout/use-get-workout-set-types"
import {
  CUSTOM_SET_TYPE_CATEGORY,
  CUSTOM_SET_TYPE_DESCRIPTION,
  DEFAULT_SET_TYPE_OPTIONS,
} from "@/presentation/constants/set-types"
import type { SetTypeOption } from "@/shared/contracts/workout"

export function useSetTypeOptions() {
  const { data: workoutSetTypes } = useGetWorkoutSetTypes()

  return useMemo<SetTypeOption[]>(() => {
    return [
      ...DEFAULT_SET_TYPE_OPTIONS,
      ...(workoutSetTypes ?? [])
        .filter(workoutSetType => {
          return workoutSetType.isCustom
        })
        .map<SetTypeOption>(workoutSetType => {
          return {
            id: workoutSetType.id,
            label: workoutSetType.name,
            description: CUSTOM_SET_TYPE_DESCRIPTION,
            shortLabel: workoutSetType.name.charAt(0).toUpperCase(),
            category: CUSTOM_SET_TYPE_CATEGORY,
            isCustom: true,
          }
        }),
    ]
  }, [workoutSetTypes])
}
