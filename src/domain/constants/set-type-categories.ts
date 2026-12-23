import type { SetType } from "@/shared/enums/workout"
import type { SetTypeCategory } from "@/shared/types/set-type"

export const SET_TYPE_CATEGORIES = {
  WARM_UP: "preparation",
  FEEDER: "preparation",
  NORMAL: "working",
  DROP_SET: "technique",
  FAILURE: "technique",
} satisfies Record<SetType, SetTypeCategory>
