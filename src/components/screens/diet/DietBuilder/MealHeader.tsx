import { Trash2 } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { isValidClock } from "@/utils/dates/is-valid-clock"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { getMealIcon } from "@/utils/meals/get-meal-icon"
import { formatNumber } from "@/utils/numbers/format-number"

const ICON_BOX_SIZE = 40

type Props = {
  title: string
  time: string
  calories: number
  onRemove?: () => void
}

export const MealHeader = ({ title, time, calories, onRemove }: Props) => {
  const {
    theme: { colors, radii, spacing, sizes },
  } = useUnistyles()
  const meal = colors.meal
  const Icon = getMealIcon(isValidClock(time) ? parseClockToSeconds(time) : 0)

  return (
    <View style={[styles.container, { gap: spacing[3] }]}>
      <View
        style={[
          styles.iconBox,
          { borderRadius: radii.lg, backgroundColor: meal.iconBackground },
        ]}
      >
        <Icon size={sizes.icon.md} color={meal.icon} />
      </View>

      <View style={styles.texts}>
        <Text variant="panelTitle" numberOfLines={1} accessibilityRole="header">
          {title}
        </Text>
        <Text variant="caption" color={meal.kcalText}>
          {formatNumber(calories)} kcal
        </Text>
      </View>

      {onRemove ? (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remover ${title}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [
            styles.remove,
            {
              borderRadius: radii.full,
              backgroundColor: pressed
                ? colors.panel.link.pressed
                : "transparent",
            },
          ]}
        >
          <Trash2 size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  remove: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
})
