import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { styles } from "./styles"

type Props = {
  label: string
  value: string
}

export const Stat = ({ label, value }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[styles.stat, { gap: spacing[0.5] }]}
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
