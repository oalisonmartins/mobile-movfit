import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing, type ToneName } from "@/constants/theme"

const ICON_TILE_SIZE = 40
const ICON_TILE_RADIUS = 12
const VALUE_FONT_SIZE = 20
const VALUE_LINE_HEIGHT = 24

type Props = {
  icon: IconName
  tone: ToneName
  label: string
  value: ReactNode
  isFirst?: boolean
  children?: ReactNode
}

export const SummaryRow = ({
  icon,
  tone,
  label,
  value,
  isFirst = false,
  children,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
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
        style={[styles.iconTile, { backgroundColor: toneColors.soft }]}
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

const styles = StyleSheet.create({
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
})
