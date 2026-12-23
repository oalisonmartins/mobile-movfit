import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ICON_SIZE,
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
} from "@/presentation/constants/dashboard/week-summary-link"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { radii, sizes, spacing } from "@/shared/theme"

interface WeekSummaryLinkProps {
  title: string
  description: string
  onPress: () => void
}

export function WeekSummaryLink({
  title,
  description,
  onPress,
}: WeekSummaryLinkProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const workoutArea = colors.area.workout

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      accessibilityLabel={`${title}. ${description}`}
      style={({ pressed }) => {
        return [styles.link, { opacity: pressed ? motion.pressedOpacity : 1 }]
      }}
    >
      <View style={styles.iconTile}>
        <Icon name="calendar" size={ICON_SIZE} color={workoutArea.accent} />
      </View>

      <View style={styles.texts}>
        <Text variant="bodyStrong">{title}</Text>

        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>

      <Icon
        name="chevronRight"
        size={sizes.icon.md}
        color={colors.text.muted}
      />
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    link: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
      paddingVertical: spacing[3.5],
      paddingHorizontal: spacing[4],
      borderRadius: radii["2xl"] + spacing[1],
      backgroundColor: theme.colors.surface.card,
    },
    iconTile: {
      width: ICON_TILE_SIZE,
      height: ICON_TILE_SIZE,
      borderRadius: ICON_TILE_RADIUS,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.colors.area.workout.soft,
    },
    texts: {
      flex: 1,
    },
  }
})
