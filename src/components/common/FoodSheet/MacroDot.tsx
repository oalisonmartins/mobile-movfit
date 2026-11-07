import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"
import { formatNumber } from "@/utils/numbers/format-number"
import { styles } from "./styles"

type Props = {
  label: string
  value: number
  color: string
}

export const MacroDot = ({ label, value, color }: Props) => {
  const { spacing } = useTheme()

  return (
    <View style={[styles.row, { gap: spacing[1] }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text variant="micro" tone="muted">
        {label} {formatNumber(value, 1)}
      </Text>
    </View>
  )
}
