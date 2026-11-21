import type { ReactNode } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { type AreaName, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 60
const ICON_TILE_SIZE = 36
const ICON_TILE_RADIUS = 12
const ICON_SIZE = 18

type Props = {
  icon: IconName
  area: AreaName
  title: string
  description: string
  isFirst?: boolean
  onPress?: () => void
  trailing?: ReactNode
}

export const Row = ({
  icon,
  area,
  title,
  description,
  isFirst = false,
  onPress,
  trailing,
}: Props) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const areaColors = colors.area[area]

  return (
    <View
      style={[
        styles.row,
        !isFirst && {
          borderTopWidth: StyleSheet.hairlineWidth * 2,
          borderTopColor: colors.today.agendaDivider,
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole={onPress ? "button" : undefined}
        accessibilityLabel={`${title}. ${description}`}
        style={({ pressed }) => [
          styles.main,
          { opacity: pressed ? motion.pressedOpacity : 1 },
        ]}
      >
        <View style={[styles.iconTile, { backgroundColor: areaColors.soft }]}>
          <Icon name={icon} size={ICON_SIZE} color={areaColors.accent} />
        </View>
        <View style={styles.texts}>
          <Text variant="bodyStrong">{title}</Text>
          <Text variant="caption" tone="muted">
            {description}
          </Text>
        </View>
      </Pressable>
      {trailing}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    minHeight: ROW_MIN_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  main: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[2],
  },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    borderRadius: ICON_TILE_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
})
