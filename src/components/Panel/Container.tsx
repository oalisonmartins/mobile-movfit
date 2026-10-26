import { ReactNode } from "react"
import { Pressable, StyleProp, View, ViewStyle } from "react-native"
import { useTheme } from "@/contexts/theme"

type ContainerProps = {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  padding?: number
  tone?: "card" | "featured" | "subtle"
  onPress?: () => void
}

export const Container = ({ children, style, padding, tone = "card", onPress }: ContainerProps) => {
  const {
    colors: { panel, surface },
    shadows,
    radii,
    sizes,
  } = useTheme()

  const backgroundColor =
    tone === "featured" ? panel.featured.background : tone === "subtle" ? surface.subtle : panel.background

  const styles: StyleProp<ViewStyle> = [
    {
      backgroundColor,
      borderRadius: radii["2xl"],
      padding: padding ?? sizes.panel.padding,
      gap: sizes.panel.gap,
      borderWidth: 1,
      borderColor: tone === "featured" ? panel.featured.border : panel.border,
      overflow: tone === "featured" ? "hidden" : "visible",
      ...(tone === "featured" ? shadows.glow : tone === "card" ? shadows.card : null),
    },
    style,
  ]

  if (onPress)
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [...styles, pressed && { opacity: 0.9 }]}>
        {children}
      </Pressable>
    )

  return <View style={styles}>{children}</View>
}
