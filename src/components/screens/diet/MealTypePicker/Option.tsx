import { Check, Trash2 } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import type { MealTypeOption } from "@/types/meal-type"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { getMealIcon } from "@/utils/meals/get-meal-icon"

const ICON_BOX_SIZE = 40
const CHECK_SIZE = 24

type Props = {
  option: MealTypeOption
  isSelected: boolean
  onToggle: () => void
  onRemove?: () => void
}

export const Option = ({ option, isSelected, onToggle, onRemove }: Props) => {
  const {
    theme: { colors, radii, spacing, sizes },
  } = useUnistyles()
  const meal = colors.meal
  const toggle = colors.chip.toggle
  const Icon = getMealIcon(parseClockToSeconds(option.defaultTime))

  return (
    <Pressable
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isSelected }}
      accessibilityLabel={`${option.name}, ${option.defaultTime}`}
      style={({ pressed }) => [
        styles.container,
        {
          gap: spacing[3],
          paddingVertical: spacing[2.5],
          paddingHorizontal: spacing[3],
          borderRadius: radii.field,
          borderWidth: 1.5,
          borderColor: isSelected
            ? toggle.selectedBorder
            : colors.surface.border,
          backgroundColor: isSelected
            ? toggle.selectedBackground
            : colors.surface.card,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.iconBox,
          { borderRadius: radii.lg, backgroundColor: meal.iconBackground },
        ]}
      >
        <Icon size={sizes.icon.sm} color={meal.icon} />
      </View>

      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={1}>
          {option.name}
        </Text>
        <Text variant="caption" tone="muted">
          {option.isCustom
            ? `${option.defaultTime} · Personalizada`
            : option.defaultTime}
        </Text>
      </View>

      {option.isCustom && onRemove && (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Excluir ${option.name}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [
            styles.remove,
            { opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <Trash2 size={sizes.icon.sm} color={colors.text.muted} />
        </Pressable>
      )}

      <View
        style={[
          styles.check,
          {
            borderRadius: radii.full,
            borderWidth: isSelected ? 0 : 1.5,
            borderColor: colors.surface.borderStrong,
            backgroundColor: isSelected
              ? colors.workout.builder.training
              : "transparent",
          },
        ]}
      >
        {isSelected && (
          <Check
            size={sizes.icon.xs}
            color={colors.workout.builder.trainingActive}
            strokeWidth={3}
          />
        )}
      </View>
    </Pressable>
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
  check: {
    width: CHECK_SIZE,
    height: CHECK_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
