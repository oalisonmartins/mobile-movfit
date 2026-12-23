import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CHECK_SIZE,
  CHECK_STROKE_WIDTH,
  ICON_SIZE,
  ICON_TILE_RADIUS,
  ICON_TILE_SIZE,
  ITEM_MIN_HEIGHT,
  MARKER_BORDER_WIDTH,
  MARKER_SIZE,
} from "@/presentation/constants/dashboard/first-day-checklist"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { motion, radii, spacing } from "@/shared/theme"
import type { AreaName } from "@/shared/types/components/area-glow"
import type { IconName } from "@/shared/types/icon"

interface ItemProps {
  title: string
  description: string
  icon: IconName
  area: AreaName
  isDone: boolean
  isFirst?: boolean
  onPress: () => void
}

export function Item({
  title,
  description,
  icon,
  area,
  isDone,
  isFirst = false,
  onPress,
}: ItemProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  styles.useVariants({
    area,
    isDone,
    isFirst,
  })

  return (
    <Pressable
      onPress={onPress}
      disabled={isDone}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDone }}
      accessibilityLabel={`${title}, ${isDone ? TODAY_COPY.firstDay.done : TODAY_COPY.firstDay.pending}. ${description}`}
      style={({ pressed }) => {
        return [styles.item, { opacity: pressed ? motion.pressedOpacity : 1 }]
      }}
    >
      <View style={styles.marker}>
        {isDone && (
          <Icon
            name="check"
            size={CHECK_SIZE}
            color={colors.today.doneIcon}
            strokeWidth={CHECK_STROKE_WIDTH}
          />
        )}
      </View>

      <View style={styles.texts}>
        <Text
          variant="bodyStrong"
          tone={isDone ? "muted" : "primary"}
          style={isDone && styles.doneTitle}
        >
          {title}
        </Text>

        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>

      <View style={styles.iconTile}>
        <Icon name={icon} size={ICON_SIZE} color={colors.area[area].accent} />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    item: {
      minHeight: ITEM_MIN_HEIGHT,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
      variants: {
        isFirst: {
          false: {
            borderTopWidth: StyleSheet.hairlineWidth * 2,
            borderTopColor: theme.colors.today.agendaDivider,
          },
        },
      },
    },
    marker: {
      width: MARKER_SIZE,
      height: MARKER_SIZE,
      borderRadius: radii.full,
      alignItems: "center",
      justifyContent: "center",
      variants: {
        isDone: {
          true: {
            backgroundColor: theme.colors.today.doneBackground,
          },
          false: {
            borderWidth: MARKER_BORDER_WIDTH,
            borderColor: theme.colors.choice.border,
          },
        },
      },
    },
    texts: {
      flex: 1,
    },
    doneTitle: {
      textDecorationLine: "line-through",
    },
    iconTile: {
      width: ICON_TILE_SIZE,
      height: ICON_TILE_SIZE,
      borderRadius: ICON_TILE_RADIUS,
      alignItems: "center",
      justifyContent: "center",
      variants: {
        area: {
          diet: {
            backgroundColor: theme.colors.area.diet.soft,
          },
          hydration: {
            backgroundColor: theme.colors.area.hydration.soft,
          },
          workout: {
            backgroundColor: theme.colors.area.workout.soft,
          },
          progress: {
            backgroundColor: theme.colors.area.progress.soft,
          },
          profile: {
            backgroundColor: theme.colors.area.profile.soft,
          },
          today: {
            backgroundColor: theme.colors.area.today.soft,
          },
        },
      },
    },
  }
})
