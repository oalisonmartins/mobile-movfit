import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"
import { formatNumber } from "@/utils/numbers/format-number"
import { ProgressTrack } from "./ProgressTrack"

type Props = {
  label: string
  value: number
  goal: number
  unit: string
  color: string
}

export const MacroBar = ({ label, value, goal, unit, color }: Props) => {
  const { fonts, spacing } = useTheme()

  return (
    <View style={{ gap: spacing[1.5] }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text variant="label" tone="secondary">
          {label}
        </Text>
        <Text variant="sm" tone="muted">
          <Text variant="sm" style={{ fontFamily: fonts.extrabold }}>
            {formatNumber(value)}
          </Text>{" "}
          / {formatNumber(goal)} {unit}
        </Text>
      </View>
      <ProgressTrack value={goal > 0 ? value / goal : 0} color={color} />
    </View>
  )
}
