import { type ReactNode } from "react"
import { View } from "react-native"
import { Text } from "@/components/common/Text"
import { useTheme } from "@/contexts/theme"

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  actions?: ReactNode
}

export const PageHeader = ({ eyebrow, title, subtitle, actions }: Props) => {
  const { colors, spacing } = useTheme()
  const h = colors.header
  return (
    <View style={{ gap: spacing[3.5] }}>
      <View>
        {eyebrow ? (
          <Text variant="eyebrow" color={h.eyebrow}>
            {eyebrow}
          </Text>
        ) : null}
        <Text
          variant="pageTitle"
          color={h.title}
          accessibilityRole="header"
          style={{ marginTop: eyebrow ? spacing[1] : 0 }}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text variant="body" color={h.subtitle} style={{ marginTop: spacing[1.5] }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actions ? <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2.5] }}>{actions}</View> : null}
    </View>
  )
}
