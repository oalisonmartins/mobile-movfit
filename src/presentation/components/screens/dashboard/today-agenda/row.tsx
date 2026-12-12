import type { ReactNode } from "react"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ICON_SIZE,
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
  ROW_MIN_HEIGHT,
} from "@/constants/dashboard/today-agenda"
import { type AreaName, spacing } from "@/constants/theme"
import { Icon, type IconName } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface RowProps {
  icon: IconName
  area: AreaName
  title: string
  description: string
  isFirst?: boolean
  trailing?: ReactNode
  onPress?: () => void
}

export const Row = ({
  icon,
  area,
  title,
  description,
  isFirst = false,
  trailing,
  onPress,
}: RowProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()

  styles.useVariants({ area })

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
        <View style={styles.iconTile}>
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

const styles = StyleSheet.create(theme => ({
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
    variants: {
      area: {
        today: { backgroundColor: theme.colors.area.today.soft },
        diet: { backgroundColor: theme.colors.area.diet.soft },
        hydration: { backgroundColor: theme.colors.area.hydration.soft },
        workout: { backgroundColor: theme.colors.area.workout.soft },
        progress: { backgroundColor: theme.colors.area.progress.soft },
        profile: { backgroundColor: theme.colors.area.profile.soft },
      },
    },
  },
  texts: {
    flex: 1,
  },
}))
