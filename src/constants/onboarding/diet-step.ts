import type { Option } from "@/domain/types/option"

export const MEALS_PER_DAY_OPTIONS: Option<string>[] = [3, 4, 5, 6].map(
  count => ({
    value: String(count),
    label: String(count),
  }),
)
