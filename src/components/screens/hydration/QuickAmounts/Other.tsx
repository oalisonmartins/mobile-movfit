import { Pressable } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { HYDRATION_COPY } from "@/copies/screens/hydration"
import { styles } from "./styles"

type Props = {
  onPress: () => void
}

export const Other = ({ onPress }: Props) => {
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
