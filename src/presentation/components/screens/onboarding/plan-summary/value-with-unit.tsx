import { Text } from "@/shared/components/text"

interface ValueWithUnitProps {
  value: string
  unit: string
}

export function ValueWithUnit({ value, unit }: ValueWithUnitProps) {
  return (
    <>
      {value}{" "}
      <Text variant="bodyStrong" tone="muted">
        {unit}
      </Text>
    </>
  )
}
