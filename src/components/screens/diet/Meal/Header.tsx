import { ChevronDown } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import Animated from "react-native-reanimated"
import { useUnistyles } from "react-native-unistyles"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import {
  MEAL_ON_TARGET_RATIO,
  MEAL_STATUS_LABELS,
  MEAL_STATUS_TONES,
} from "@/constants/meal-status"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { getMealIcon } from "@/utils/meals/get-meal-icon"
import { formatNumber } from "@/utils/numbers/format-number"
import { useMeal } from "./context"

const ROTATE_TRANSITION = {
  transitionProperty: "transform",
  transitionDuration: "200ms",
} as const

export const Header = () => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const {
    meal,
    entries,
    status,
    plannedCalories,
    loggedCalories,
    isCollapsed,
    onToggleCollapsed,
  } = useMeal()
  const mealColors = colors.meal

  const Icon = getMealIcon(meal.scheduledTimeInSeconds)
  const statusLabel = MEAL_STATUS_LABELS[status]
  const statusTone = colors.tones[MEAL_STATUS_TONES[status]]
  const isOnTarget =
    plannedCalories > 0 &&
    loggedCalories >= plannedCalories * MEAL_ON_TARGET_RATIO
  const time = formatClockFromSeconds(meal.scheduledTimeInSeconds)
  const itemsLabel = entries.length === 1 ? "1 item" : `${entries.length} itens`

  return (
    <Pressable
      onPress={onToggleCollapsed}
      accessibilityRole="button"
      accessibilityState={{ expanded: !isCollapsed }}
      accessibilityHint={
        isCollapsed
          ? "Toque para mostrar os alimentos"
          : "Toque para recolher os alimentos"
      }
      style={({ pressed }) => ({ gap: spacing[3], opacity: pressed ? 0.7 : 1 })}
    >
      <View style={[styles.row, { gap: spacing[3] }]}>
        <View
          style={[
            styles.icon,
            {
              width: sizes.iconBox.md,
              height: sizes.iconBox.md,
              borderRadius: radii.lg,
              backgroundColor: mealColors.iconBackground,
            },
          ]}
        >
          <Icon size={sizes.icon.md} color={mealColors.icon} />
        </View>

        <View style={styles.title}>
          <Text
            variant="panelTitle"
            accessibilityRole="header"
            numberOfLines={1}
          >
            {meal.name}
          </Text>
          <Text variant="caption" tone="muted" numberOfLines={1}>
            {time}
            {statusLabel ? (
              <Text variant="captionStrong" color={statusTone.ink}>
                {` · ${statusLabel}`}
              </Text>
            ) : null}
            {isCollapsed && entries.length > 0 ? ` · ${itemsLabel}` : null}
          </Text>
        </View>

        <View
          accessible
          accessibilityLabel={`${formatNumber(loggedCalories)} de ${formatNumber(plannedCalories)} quilocalorias planejadas`}
          style={[styles.calories, { gap: spacing[1] }]}
        >
          <Text
            variant="bodyStrong"
            color={isOnTarget ? colors.tones.success.ink : mealColors.item}
          >
            {formatNumber(loggedCalories)}
          </Text>
          <Text variant="caption" color={mealColors.itemMeta}>
            {plannedCalories > 0
              ? `/ ${formatNumber(plannedCalories)} kcal`
              : "kcal"}
          </Text>
        </View>

        <Animated.View
          style={[
            { transform: [{ rotate: isCollapsed ? "0deg" : "180deg" }] },
            ROTATE_TRANSITION,
          ]}
        >
          <ChevronDown size={sizes.icon.md} color={colors.text.muted} />
        </Animated.View>
      </View>

      {plannedCalories > 0 ? (
        <ProgressTrack
          value={loggedCalories / plannedCalories}
          height={sizes.progress.heightSm}
          color={isOnTarget ? colors.tones.success.dot : mealColors.icon}
        />
      ) : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
  },
  calories: {
    flexDirection: "row",
    alignItems: "baseline",
  },
})
