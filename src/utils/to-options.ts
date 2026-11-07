import type { Option } from "@/components/common/Input"

export const toOptions = <T extends string>(
  values: readonly T[],
  labels?: Record<T, string>,
  descriptions?: Record<T, string>,
): Option<T>[] => {
  return values.map(value => ({
    value,
    label: labels?.[value] ?? value,
    description: descriptions?.[value],
  }))
}
