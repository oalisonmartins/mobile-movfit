import { ReactNode } from "react"
import { Pressable, StyleProp, View, ViewStyle } from "react-native"
import { useUnistyles } from "react-native-unistyles"

interface RootProps {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  padding?: number
  tone?: "card" | "featured" | "subtle"
  onPress?: () => void
}

export function Root({
  children,
  style,
  padding,
  tone = "card",
  onPress,
}: RootProps) {
  const {
    theme: {
      colors: { panel, surface },
      shadows,
      radii,
      sizes,
    },
  } = useUnistyles()

  const backgroundColor =
    tone === "featured"
      ? panel.featured.background
      : tone === "subtle"
        ? surface.subtle
        : panel.background

  const styles: StyleProp<ViewStyle> = [
    {
      backgroundColor,
      borderRadius: radii.card,
      padding: padding ?? sizes.panel.padding,
      gap: sizes.panel.gap,
      borderWidth: 1,
      borderColor: tone === "featured" ? panel.featured.border : panel.border,
      overflow: tone === "featured" ? "hidden" : "visible",
      ...(tone === "subtle" ? null : shadows.card),
    },
    style,
  ]

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => {
          return [...styles, pressed && { opacity: 0.9 }]
        }}
      >
        {children}
      </Pressable>
    )
  }

  return <View style={styles}>{children}</View>
}
