import { type ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  actions?: ReactNode
  trailing?: ReactNode
}

export const PageHeader = ({
  eyebrow,
  title,
  subtitle,
  actions,
  trailing,
}: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const headerColors = colors.header

  return (
    <View style={{ gap: spacing[3.5] }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          gap: spacing[1],
        }}
      >
        <View style={{ flex: 1 }}>
          {eyebrow ? (
            <Text variant="eyebrow" color={headerColors.eyebrow}>
              {eyebrow}
            </Text>
          ) : null}
          <Text
            variant="pageTitle"
            color={headerColors.title}
            accessibilityRole="header"
            style={{ marginTop: eyebrow ? spacing[1] : 0 }}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              variant="body"
              color={headerColors.subtitle}
              style={{ marginTop: spacing[1.5] }}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
        {trailing ? (
          <View style={{ flexDirection: "row", marginTop: -spacing[1.5] }}>
            {trailing}
          </View>
        ) : null}
      </View>
      {actions ? (
        <View
          style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2.5] }}
        >
          {actions}
        </View>
      ) : null}
    </View>
  )
}
