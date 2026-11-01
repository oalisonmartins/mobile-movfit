import { ChevronRight } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import { useTheme } from "@/contexts/theme"

const LINK_SIZE = 28

interface LinkProps {
  onPress: () => void
  accessibilityLabel: string
}

export const Link = ({ onPress, accessibilityLabel }: LinkProps) => {
  const { colors, radii, sizes } = useTheme()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      hitSlop={(sizes.minTouch - LINK_SIZE) / 2}
      style={({ pressed }) => [
        styles.container,
        { borderRadius: radii.full, backgroundColor: pressed ? colors.panel.link.pressed : "transparent" },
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
