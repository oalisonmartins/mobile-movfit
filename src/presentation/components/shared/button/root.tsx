import type { ReactNode } from "react"
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  View,
  type ViewStyle,
} from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { useReduceMotion } from "@/presentation/hooks/use-reduce-motion"
import { ButtonContext } from "./context"
import { styles } from "./styles"
import type { ButtonSize, ButtonVariant } from "./types"
import { useContentColor } from "./use-content-color"

export interface RootProps
  extends Omit<PressableProps, "style" | "children" | "disabled" | "onPress"> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  isDisabled?: boolean
  isFullWidth?: boolean
  style?: StyleProp<ViewStyle>
  onPress?: () => void
}

export const Root = ({
  children,
  variant = "primary",
  size = "default",
  isLoading = false,
  isDisabled = false,
  isFullWidth = false,
  style,
  ...pressableProps
}: RootProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const reduceMotion = useReduceMotion()

  const isBlocked = isDisabled || isLoading
  const contentColor = useContentColor({ variant, isBlocked })

  styles.useVariants({
    color: variant,
    size: size === "default" ? undefined : size,
    fullWidth: isFullWidth,
    isBlocked,
  })

  return (
    <ButtonContext
      value={{ variant, size, isBlocked, isLoading, contentColor }}
    >
      <Pressable
        {...pressableProps}
        disabled={isBlocked}
        accessibilityRole="button"
        accessibilityState={{ disabled: isBlocked, busy: isLoading }}
        hitSlop={size === "sm" ? spacing[1] : 0}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.pressed,
          pressed && !reduceMotion && styles.pressedScale,
          style,
        ]}
      >
        <View style={styles.content}>{children}</View>
      </Pressable>
    </ButtonContext>
  )
}
