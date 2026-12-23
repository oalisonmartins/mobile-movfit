import type { Option } from "@/shared/types/option"

export function toOptions<T extends string>(
  values: readonly T[],
  labels?: Record<T, string>,
  descriptions?: Record<T, string>,
): Option<T>[] {
  return values.map(value => {
    return {
      value,
      label: labels?.[value] ?? value,
      description: descriptions?.[value],
    }
  })
}
