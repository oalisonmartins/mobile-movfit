import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"
import { styles } from "./styles"

interface AmountProps {
  label: string
  accessibilityLabel: string
  onPress: () => void
}

export const Amount = ({ label, accessibilityLabel, onPress }: AmountProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { quickAmount } = colors.hydration

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: quickAmount.background },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.amountLabel} color={quickAmount.text}>
        {label}
      </Text>
    </Pressable>
  )
}
