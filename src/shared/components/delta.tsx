import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import type { ToneName } from "@/shared/theme"

interface DeltaProps {
  formatDecimal: (value: number, fractionDigits: number) => string
  value: number
  unit: string
  tone?: ToneName
}

function getDirectionLabel(value: number) {
  if (value > 0) {
    return "Aumento de"
  }
  if (value < 0) {
    return "Redução de"
  }
  return "Sem variação,"
}

export function Delta({
  formatDecimal,
  value,
  unit,
  tone = "neutral",
}: DeltaProps) {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const color = colors.tones[tone].ink
  const Icon = value > 0 ? ArrowUpRight : value < 0 ? ArrowDownRight : Minus
  const formattedValue = `${formatDecimal(Math.abs(value), 1)} ${unit}`

  return (
    <View
      accessible
      accessibilityLabel={`${getDirectionLabel(value)} ${formattedValue}`}
      style={[styles.container, { gap: spacing[0.5] }]}
    >
      <Icon size={sizes.icon.xs} color={color} strokeWidth={2.6} />

      <Text variant="label" color={color} style={styles.value}>
        {formattedValue}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  value: {
    fontVariant: ["tabular-nums"],
  },
})
