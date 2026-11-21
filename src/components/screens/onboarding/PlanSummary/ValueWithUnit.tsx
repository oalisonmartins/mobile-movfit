import { Text } from "@/components/common/Text"

type Props = {
  value: string
  unit: string
}

export const ValueWithUnit = ({ value, unit }: Props) => {
  return (
    <>
      {value}{" "}
      <Text variant="bodyStrong" tone="muted">
        {unit}
      </Text>
    </>
  )
}
