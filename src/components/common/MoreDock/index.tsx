import { Menu, X } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { Dock, useDockMetrics } from "@/components/common/Dock"
import { PRESS_TRANSITION } from "@/components/common/Dock/constants"
import { useReduceMotion } from "@/hooks/use-reduce-motion"
import { styles } from "./styles"
import { ToggleIcon } from "./ToggleIcon"

const PRESSED_OPACITY = 0.7

type Props = {
  isOpen: boolean
  onPress: () => void
}

export const MoreDock = ({ isOpen, onPress }: Props) => {
  const {
    theme: { sizes, zIndex },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()
  const { bottom, moreButtonSize } = useDockMetrics()
  const [isPressed, setIsPressed] = useState(false)

  const pressedStyle = isPressed
    ? {
        opacity: PRESSED_OPACITY,
        transform: [{ scale: reduceMotion ? 1 : sizes.dock.pressedScale }],
      }
    : { opacity: 1, transform: [{ scale: 1 }] }

  return (
    <View
      style={[
        styles.container,
        { right: sizes.dock.sideGutter, bottom, zIndex: zIndex.dock },
      ]}
    >
      <Animated.View style={[pressedStyle, PRESS_TRANSITION]}>
        <Dock.Surface style={{ width: moreButtonSize, height: moreButtonSize }}>
          <Pressable
            onPress={onPress}
            onPressIn={() => setIsPressed(true)}
            onPressOut={() => setIsPressed(false)}
            pressRetentionOffset={16}
            accessibilityRole="button"
            accessibilityLabel={
              isOpen ? "Fechar mais opções" : "Abrir mais opções"
            }
            accessibilityState={{ expanded: isOpen }}
            style={styles.pressable}
          >
            <View
              style={{
                width: sizes.dock.iconSize,
                height: sizes.dock.iconSize,
              }}
            >
              <ToggleIcon
                icon={Menu}
                isVisible={!isOpen}
                hiddenRotation="90deg"
              />
              <ToggleIcon icon={X} isVisible={isOpen} hiddenRotation="-90deg" />
            </View>
          </Pressable>
        </Dock.Surface>
      </Animated.View>
    </View>
  )
}
