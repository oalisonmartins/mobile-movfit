import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { Text } from "@/shared/components/text"
import { styles } from "./styles"

interface OtherProps {
  onPress: () => void
}

export function Other({ onPress }: OtherProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { quickAmount } = colors.hydration

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={HYDRATION_COPY.otherLabel}
      style={({ pressed }) => {
        return [
          styles.button,
          { borderWidth: 1, borderColor: quickAmount.otherBorder },
          pressed && styles.pressed,
        ]
      }}
    >
      <Text style={styles.otherLabel} color={quickAmount.otherText}>
        {HYDRATION_COPY.other}
      </Text>
    </Pressable>
  )
}
