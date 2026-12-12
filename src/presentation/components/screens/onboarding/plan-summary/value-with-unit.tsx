import { Text } from "@/presentation/components/shared/text"

interface ValueWithUnitProps {
  value: string
  unit: string
}

export const ValueWithUnit = ({ value, unit }: ValueWithUnitProps) => {
  return (
    <>
      {value}{" "}
      <Text variant="bodyStrong" tone="muted">
        {unit}
      </Text>
    </>
  )
}
