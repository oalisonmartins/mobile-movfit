import { type LucideIcon } from "lucide-react-native"
import Animated from "react-native-reanimated"
import { TOGGLE_TRANSITION } from "@/components/common/Dock/constants"
import { useTheme } from "@/contexts/theme"
import { styles } from "./styles"

type Props = {
  icon: LucideIcon
  isVisible: boolean
  hiddenRotation: string
}

export const ToggleIcon = ({ icon: Icon, isVisible, hiddenRotation }: Props) => {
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
