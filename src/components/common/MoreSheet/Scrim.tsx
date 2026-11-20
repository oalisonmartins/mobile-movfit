import { Pressable, StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { useMoreSheet } from "./context"

export const Scrim = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { onClose, scrimStyle } = useMoreSheet()

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: colors.sheet.scrim },
        scrimStyle,
      ]}
    >
      <Pressable
        style={styles.pressable}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Fechar"
      />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
  },
  pressable: {
    flex: 1,
  },
})
