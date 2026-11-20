import { ChevronDown } from "lucide-react-native"
import { Pressable, StyleSheet } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { useDisclosure } from "./context"

const ROTATE_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "200ms",
} as const

type Props = {
  openLabel: string
  closeLabel: string
}

export const Trigger = ({ openLabel, closeLabel }: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const { isOpen, toggle } = useDisclosure()

  return (
    <Pressable
      onPress={toggle}
      accessibilityRole="button"
      accessibilityState={{ expanded: isOpen }}
      hitSlop={spacing[2]}
      style={({ pressed }) => [
        styles.container,
        { gap: spacing[1], opacity: pressed ? 0.6 : 1 },
      ]}
    >
      <Text variant="label" color={colors.text.link}>
        {isOpen ? closeLabel : openLabel}
      </Text>
      <Animated.View
        style={[
          { transform: [{ rotate: isOpen ? "180deg" : "0deg" }] },
          ROTATE_TRANSITION,
        ]}
      >
        <ChevronDown size={sizes.icon.sm} color={colors.text.link} />
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },
})
