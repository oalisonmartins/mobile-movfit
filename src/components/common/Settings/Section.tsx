import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  title?: string
  footer?: string
  variant?: "list" | "form" | "plain"
  children: ReactNode
}

export const Section = ({
  title,
  footer,
  variant = "list",
  children,
}: Props) => {
  const {
    theme: { colors, radii, shadows, sizes, spacing },
  } = useUnistyles()
  const isForm = variant === "form"
  const isPlain = variant === "plain"

  return (
    <View style={{ gap: spacing[2] }}>
      {title ? (
        <Text
          variant="overline"
          tone="muted"
          accessibilityRole="header"
          style={{ paddingHorizontal: spacing[1] }}
        >
          {title}
        </Text>
      ) : null}
      <View
        style={[
          isPlain && { gap: spacing[2] },
          !isPlain && {
            gap: isForm ? sizes.panel.gap : 0,
            paddingHorizontal: sizes.panel.padding,
            paddingVertical: isForm ? sizes.panel.padding : spacing[1],
            borderRadius: radii.card,
            borderWidth: 1,
            borderColor: colors.panel.border,
            backgroundColor: colors.panel.background,
          },
          !isPlain && shadows.card,
        ]}
      >
        {children}
      </View>
      {footer ? (
        <Text
          variant="caption"
          tone="muted"
          style={{ paddingHorizontal: spacing[1] }}
        >
          {footer}
        </Text>
      ) : null}
    </View>
  )
}
