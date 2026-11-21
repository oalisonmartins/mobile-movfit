import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { motion, radii, sizes } from "@/constants/theme"
import { ADD_FOOD_COPY } from "@/copies/screens/add-food"

const BUTTON_SIZE = 40

type Props = {
  onPress: () => void
}

export const ScanButton = ({ onPress }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { scan } = colors.addFood

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={ADD_FOOD_COPY.scan}
      hitSlop={(sizes.minTouch - BUTTON_SIZE) / 2}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: scan.background },
        pressed && styles.pressed,
      ]}
    >
      <Icon name="barcode" size={sizes.icon.lg} color={scan.icon} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
