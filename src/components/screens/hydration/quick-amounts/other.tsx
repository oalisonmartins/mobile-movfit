import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
import { HYDRATION_COPY } from "@/copies/screens/hydration"
import { styles } from "./styles"

interface OtherProps {
  onPress: () => void
}

export const Other = ({ onPress }: OtherProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { quickAmount } = colors.hydration

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={HYDRATION_COPY.otherLabel}
      style={({ pressed }) => [
        styles.button,
        { borderWidth: 1, borderColor: quickAmount.otherBorder },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.otherLabel} color={quickAmount.otherText}>
        {HYDRATION_COPY.other}
      </Text>
    </Pressable>
  )
}
