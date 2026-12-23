import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
  VALUE_FONT_SIZE,
  VALUE_LINE_HEIGHT,
} from "@/presentation/constants/onboarding/plan-summary"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, sizes, spacing, type ToneName } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

interface SummaryRowProps {
  children?: ReactNode
  icon: IconName
  tone: ToneName
  label: string
  value: ReactNode
  isFirst?: boolean
}

export function SummaryRow({
  children,
  icon,
  tone,
  label,
  value,
  isFirst = false,
}: SummaryRowProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  styles.useVariants({ tone })

  const toneColors = colors.tones[tone]
  const iconColor = tone === "brand" ? colors.text.brand : toneColors.dot

  return (
    <View
      style={[
        styles.row,
        !isFirst && {
          borderTopWidth: StyleSheet.hairlineWidth * 2,
          borderTopColor: colors.onboarding.summary.divider,
        },
      ]}
    >
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.iconTile}
      >
        <Icon name={icon} size={sizes.icon.lg} color={iconColor} />
      </View>

      <View style={styles.content}>
        <View>
          <Text variant="captionStrong" tone="muted">
            {label}
          </Text>

          <Text variant="panelTitle" style={styles.value}>
            {value}
          </Text>
        </View>

        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    row: {
      flexDirection: "row",
      gap: spacing[3],
      paddingVertical: spacing[3.5],
    },
    iconTile: {
      width: ICON_TILE_SIZE,
      height: ICON_TILE_SIZE,
      borderRadius: ICON_TILE_RADIUS,
      alignItems: "center",
      justifyContent: "center",
      variants: {
        tone: {
          success: { backgroundColor: theme.colors.tones.success.soft },
          info: { backgroundColor: theme.colors.tones.info.soft },
          warning: { backgroundColor: theme.colors.tones.warning.soft },
          brand: { backgroundColor: theme.colors.tones.brand.soft },
          neutral: { backgroundColor: theme.colors.tones.neutral.soft },
          pink: { backgroundColor: theme.colors.tones.pink.soft },
          danger: { backgroundColor: theme.colors.tones.danger.soft },
        },
      },
    },
    content: {
      flex: 1,
      minWidth: 0,
      gap: spacing[2],
    },
    value: {
      fontFamily: fonts.extrabold,
      fontSize: VALUE_FONT_SIZE,
      lineHeight: VALUE_LINE_HEIGHT,
      fontVariant: ["tabular-nums"],
    },
  }
})
