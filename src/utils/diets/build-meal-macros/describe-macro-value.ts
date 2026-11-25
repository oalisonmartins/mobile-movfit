import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import { DescribeMacroValueInput } from "./types"

export const describeMacroValue = ({
  status,
  difference,
}: DescribeMacroValueInput) => {
  if (status === "MISSING") {
    return DIET_EDITOR_COPY.macros.describeMissing(difference)
  }

  if (status === "EXCEEDED") {
    return DIET_EDITOR_COPY.macros.describeExceeded(difference)
  }

  return DIET_EDITOR_COPY.macros.onTarget
}
