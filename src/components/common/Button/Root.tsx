import type { ReactNode } from "react"
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  View,
  type ViewStyle,
} from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ButtonContext } from "./context"
import { styles } from "./styles"
import type { ButtonSize, ButtonVariant } from "./types"
import { useContentColor } from "./use-content-color"

export type Props = Omit<
  PressableProps,
  "style" | "children" | "disabled" | "onPress"
> & {
  children: ReactNode
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  style?: StyleProp<ViewStyle>
}

export const Root = ({
  children,
  variant = "primary",
  size = "default",
  loading,
  disabled,
  fullWidth,
  style,
  ...pressableProps
}: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  const isLoading = Boolean(loading)
  const isBlocked = Boolean(disabled) || isLoading
  const contentColor = useContentColor({ variant, isBlocked })

  styles.useVariants({
    color: variant,
    size: size === "default" ? undefined : size,
    fullWidth: Boolean(fullWidth),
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
          style,
        ]}
      >
        <View style={styles.content}>{children}</View>
      </Pressable>
    </ButtonContext>
  )
}
