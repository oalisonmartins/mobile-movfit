import type { Option } from "@/shared/types/option"

export const MEALS_PER_DAY_OPTIONS: Option<string>[] = [3, 4, 5, 6].map(
  count => {
    return {
      value: String(count),
      label: String(count),
    }
  },
)
