import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ACTION_MIN_HEIGHT,
  TILE_RADIUS,
  TILE_SIZE,
} from "@/constants/dashboard/quick-actions-sheet"
import { type AreaName, fonts, radii, sizes, spacing } from "@/constants/theme"
import { Icon, type IconName } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface ActionProps {
  icon: IconName
  area: AreaName
  label: string
  description: string
  onPress: () => void
}

export const Action = ({
  icon,
  area,
  label,
  description,
  onPress,
}: ActionProps) => {
  const {
    theme: { colors, motion },
  } = useUnistyles()

  styles.useVariants({ area })

  const areaColors = colors.area[area]

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}, ${description}`}
      style={({ pressed }) => [
        styles.action,
        { opacity: pressed ? motion.pressedOpacity : 1 },
      ]}
    >
      <View style={styles.tile}>
        <Icon name={icon} size={sizes.icon.lg} color={areaColors.accent} />
      </View>

      <View style={styles.texts}>
        <Text variant="bodyLg" style={styles.label}>
          {label}
        </Text>

        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => ({
  action: {
    flex: 1,
    minHeight: ACTION_MIN_HEIGHT,
    padding: spacing[4],
    gap: spacing[3.5],
    borderRadius: radii.card,
    backgroundColor: theme.colors.surface.background,
  },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: TILE_RADIUS,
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
    gap: spacing[0.5],
  },
  label: {
    fontFamily: fonts.bold,
  },
}))
