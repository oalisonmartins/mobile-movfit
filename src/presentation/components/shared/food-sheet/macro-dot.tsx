import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"
import { formatNumber } from "@/utils/numbers/format-number"
import { styles } from "./styles"

interface MacroDotProps {
  label: string
  value: number
  color: string
}

export const MacroDot = ({ label, value, color }: MacroDotProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View style={[styles.row, { gap: spacing[1] }]}>
      <View style={[styles.dot, { backgroundColor: color }]} />

      <Text variant="micro" tone="muted">
        {label} {formatNumber(value, 1)}
      </Text>
    </View>
  )
}
