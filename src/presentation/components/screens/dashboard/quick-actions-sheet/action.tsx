import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ACTION_MIN_HEIGHT,
  TILE_RADIUS,
  TILE_SIZE,
} from "@/presentation/constants/dashboard/quick-actions-sheet"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, radii, sizes, spacing } from "@/shared/theme"
import type { AreaName } from "@/shared/types/components/area-glow"
import type { IconName } from "@/shared/types/icon"

interface ActionProps {
  icon: IconName
  area: AreaName
  label: string
  description: string
  onPress: () => void
}

export function Action({
  icon,
  area,
  label,
  description,
  onPress,
}: ActionProps) {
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
      style={({ pressed }) => {
        return [styles.action, { opacity: pressed ? motion.pressedOpacity : 1 }]
      }}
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

const styles = StyleSheet.create(theme => {
  return {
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
  }
})
