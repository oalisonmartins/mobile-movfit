import { useMemo } from "react"
import { CUSTOM_SET_TYPE_DESCRIPTION, DEFAULT_SET_TYPE_OPTIONS } from "@/constants/set-types"
import { useCustomSetTypes } from "@/stores/custom-set-types"
import type { SetTypeOption } from "@/types/set-type"

export const useSetTypeOptions = () => {
  const customSetTypes = useCustomSetTypes(state => state.items)

  return useMemo<SetTypeOption[]>(
    () => [
      ...DEFAULT_SET_TYPE_OPTIONS,
      ...customSetTypes.map(item => ({
        id: item.id,
        label: item.label,
        description: CUSTOM_SET_TYPE_DESCRIPTION,
        shortLabel: item.label.charAt(0).toUpperCase(),
        isWorkingSet: true,
        isCustom: true,
      })),
    ],
    [customSetTypes],
  )
}
