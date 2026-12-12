import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"
import { styles } from "./styles"

interface StatProps {
  label: string
  value: string
  isFullWidth?: boolean
}

export const Stat = ({ label, value, isFullWidth = false }: StatProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[isFullWidth ? null : styles.stat, { gap: spacing[0.5] }]}
    >
      <Text variant="caption" tone="muted">
        {label}
      </Text>

      <Text variant="sectionTitle" style={styles.value}>
        {value}
      </Text>
    </View>
  )
}
