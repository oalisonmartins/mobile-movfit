import { type LucideIcon, Menu, X } from "lucide-react-native"
import { useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import Animated from "react-native-reanimated"
import { useTheme } from "@/contexts/theme"
import { Dock, useDockMetrics } from "./Dock"
import { PRESS_TRANSITION, TOGGLE_TRANSITION } from "./Dock/constants"

const PRESSED_OPACITY = 0.7

interface MoreDockProps {
  isOpen: boolean
  onPress: () => void
}

interface ToggleIconProps {
  icon: LucideIcon
  isVisible: boolean
  hiddenRotation: string
}

const ToggleIcon = ({ icon: Icon, isVisible, hiddenRotation }: ToggleIconProps) => {
  const { colors, sizes, reduceMotion } = useTheme()

  const visibilityStyle = reduceMotion
    ? { opacity: isVisible ? 1 : 0 }
    : {
        opacity: isVisible ? 1 : 0,
        transform: [{ rotate: isVisible ? "0deg" : hiddenRotation }, { scale: isVisible ? 1 : 0.6 }],
      }

  return (
    <Animated.View style={[styles.toggleIcon, visibilityStyle, TOGGLE_TRANSITION]}>
      <Icon size={sizes.dock.iconSize} color={colors.dock.item.icon} strokeWidth={2} />
    </Animated.View>
  )
}

export const MoreDock = ({ isOpen, onPress }: MoreDockProps) => {
  const { sizes, zIndex, reduceMotion } = useTheme()
  const { bottom, moreButtonSize } = useDockMetrics()
  const [isPressed, setIsPressed] = useState(false)

  const pressedStyle = isPressed
    ? { opacity: PRESSED_OPACITY, transform: [{ scale: reduceMotion ? 1 : sizes.dock.pressedScale }] }
    : { opacity: 1, transform: [{ scale: 1 }] }

  return (
    <View style={[styles.container, { right: sizes.dock.sideGutter, bottom, zIndex: zIndex.dock }]}>
      <Animated.View style={[pressedStyle, PRESS_TRANSITION]}>
        <Dock.Surface style={{ width: moreButtonSize, height: moreButtonSize }}>
          <Pressable
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            pressRetentionOffset={16}
            accessibilityRole="button"
            accessibilityLabel={isOpen ? "Fechar mais opções" : "Abrir mais opções"}
            accessibilityState={{ expanded: isOpen }}
            style={styles.pressable}
          >
            <View style={{ width: sizes.dock.iconSize, height: sizes.dock.iconSize }}>
              <ToggleIcon icon={Menu} isVisible={!isOpen} hiddenRotation="90deg" />
              <ToggleIcon icon={X} isVisible={isOpen} hiddenRotation="-90deg" />
            </View>
          </Pressable>
        </Dock.Surface>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
  },
  pressable: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleIcon: {
    position: "absolute",
  },
})
