import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"

interface SectionProps {
  children: ReactNode
  title?: string
  footer?: string
  variant?: "list" | "form" | "plain"
}

export const Section = ({
  children,
  title,
  footer,
  variant = "list",
}: SectionProps) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const isForm = variant === "form"
  const isPlain = variant === "plain"

  return (
    <View style={{ gap: spacing[2] }}>
      {!!title && (
        <Text
          variant="label"
          tone="muted"
          accessibilityRole="header"
          style={{ paddingHorizontal: spacing[1] }}
        >
          {title}
        </Text>
      )}

      <View
        style={[
          isPlain && { gap: spacing[2] },
          !isPlain && {
            gap: isForm ? sizes.panel.gap : 0,
            paddingHorizontal: sizes.panel.padding,
            paddingVertical: isForm ? sizes.panel.padding : spacing[0.5],
            borderRadius: radii["2xl"],
            backgroundColor: colors.panel.background,
          },
        ]}
      >
        {children}
      </View>

      {!!footer && (
        <Text
          variant="caption"
          tone="muted"
          style={{ paddingHorizontal: spacing[1] }}
        >
          {footer}
        </Text>
      )}
    </View>
  )
}
