import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { BUTTON_SIZE } from "@/presentation/constants/add-food/scan-button"
import { ADD_FOOD_COPY } from "@/presentation/copies/screens/add-food"
import { Icon } from "@/shared/components/icon"
import { motion, radii, sizes } from "@/shared/theme"

interface ScanButtonProps {
  onPress: () => void
}

export function ScanButton({ onPress }: ScanButtonProps) {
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
      style={({ pressed }) => {
        return [
          styles.button,
          { backgroundColor: scan.background },
          pressed && styles.pressed,
        ]
      }}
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
