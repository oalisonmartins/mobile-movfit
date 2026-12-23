import { useState } from "react"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ICON_BOX_SIZE,
  KCAL_FONT_SIZE,
  ROW_MIN_HEIGHT,
} from "@/presentation/constants/diet-detail/diet-meal-list"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"
import type { IconName } from "@/shared/types/icon"

type Food = {
  key: string
  name: string
  meta: string
}

interface MealProps {
  name: string
  meta: string
  caloriesLabel: string
  kcalUnit: string
  icon: IconName
  accessibilityLabel: string
  foods: Food[]
  isFirst: boolean
}

export function Meal({
  name,
  meta,
  caloriesLabel,
  kcalUnit,
  icon,
  accessibilityLabel,
  foods,
  isFirst,
}: MealProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietDetail } = colors
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <View
      style={
        !isFirst && { borderTopWidth: 1, borderTopColor: dietDetail.divider }
      }
    >
      <Pressable
        onPress={() => {
          setIsExpanded(expanded => {
            return !expanded
          })
        }}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ expanded: isExpanded }}
        style={({ pressed }) => {
          return [styles.row, pressed && styles.pressed]
        }}
      >
        <View
          style={[
            styles.iconBox,
            { backgroundColor: dietDetail.mealIcon.background },
          ]}
        >
          <Icon
            name={icon}
            size={sizes.icon.md}
            color={dietDetail.mealIcon.icon}
          />
        </View>

        <View style={styles.texts}>
          <Text variant="bodyLg" style={styles.name} numberOfLines={1}>
            {name}
          </Text>

          <Text variant="caption" tone="muted">
            {meta}
          </Text>
        </View>

        <Text style={styles.kcal}>
          {caloriesLabel}

          <Text variant="caption" tone="muted" style={styles.kcalUnit}>
            {` ${kcalUnit}`}
          </Text>
        </Text>

        <Icon
          name={isExpanded ? "chevronUp" : "chevronDown"}
          size={sizes.icon.sm}
          color={dietDetail.chevron}
        />
      </Pressable>

      {isExpanded && (
        <View style={styles.foods}>
          {foods.map(food => {
            return (
              <View key={food.key} style={styles.food}>
                <Text variant="body" numberOfLines={1} style={styles.foodName}>
                  {food.name}
                </Text>

                <Text variant="caption" tone="muted">
                  {food.meta}
                </Text>
              </View>
            )
          })}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    borderRadius: radii.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  texts: {
    flex: 1,
  },
  name: {
    fontFamily: fonts.bold,
  },
  kcal: {
    fontFamily: fonts.extrabold,
    fontSize: KCAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  kcalUnit: {
    fontFamily: fonts.semibold,
  },
  foods: {
    paddingLeft: ICON_BOX_SIZE + spacing[3],
    paddingBottom: spacing[3],
    gap: spacing[2],
  },
  food: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  foodName: {
    flex: 1,
  },
})
