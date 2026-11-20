import { ChevronRight } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"

const LINK_SIZE = 28

type Props = {
  onPress: () => void
  accessibilityLabel: string
}

export const Link = ({ onPress, accessibilityLabel }: Props) => {
  const {
    theme: { colors, radii, sizes },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      hitSlop={(sizes.minTouch - LINK_SIZE) / 2}
      style={({ pressed }) => [
        styles.container,
        {
          borderRadius: radii.full,
          backgroundColor: pressed ? colors.panel.link.pressed : "transparent",
        },
      ]}
    >
      <ChevronRight size={sizes.icon.sm} color={colors.panel.link.icon} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    width: LINK_SIZE,
    height: LINK_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
