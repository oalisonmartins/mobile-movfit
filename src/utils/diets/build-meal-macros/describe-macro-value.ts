import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { DescribeMacroValueInput } from "./types"

export const describeMacroValue = ({
  isOnTarget,
  deviation,
  difference,
}: DescribeMacroValueInput) => {
  if (isOnTarget) {
    return DIET_EDITOR_COPY.macros.onTarget
  }

  if (deviation < 0) {
    return DIET_EDITOR_COPY.macros.describeMissing(difference)
  }

  return DIET_EDITOR_COPY.macros.describeExceeded(difference)
}
