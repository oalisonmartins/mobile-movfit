import { ChevronRight } from "lucide-react-native"
import { Pressable } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { LINK_SIZE } from "@/shared/constants/panel"
import { radii } from "@/shared/theme"

interface LinkProps {
  accessibilityLabel: string
  onPress: () => void
}

export function Link({ accessibilityLabel, onPress }: LinkProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      hitSlop={(sizes.minTouch - LINK_SIZE) / 2}
      style={({ pressed }) => {
        return [
          styles.container,
          {
            backgroundColor: pressed
              ? colors.panel.link.pressed
              : "transparent",
          },
        ]
      }}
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
    borderRadius: radii.full,
  },
})
