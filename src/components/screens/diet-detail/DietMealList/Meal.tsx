import { useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon, type IconName } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 60
const ICON_BOX_SIZE = 36
const KCAL_FONT_SIZE = 14

type Food = {
  key: string
  name: string
  meta: string
}

type Props = {
  name: string
  meta: string
  caloriesLabel: string
  kcalUnit: string
  icon: IconName
  accessibilityLabel: string
  foods: Food[]
  isFirst: boolean
}

export const Meal = ({
  name,
  meta,
  caloriesLabel,
  kcalUnit,
  icon,
  accessibilityLabel,
  foods,
  isFirst,
}: Props) => {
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
        onPress={() => setIsExpanded(expanded => !expanded)}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ expanded: isExpanded }}
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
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
      {isExpanded ? (
        <View style={styles.foods}>
          {foods.map(food => (
            <View key={food.key} style={styles.food}>
              <Text variant="body" numberOfLines={1} style={styles.foodName}>
                {food.name}
              </Text>
              <Text variant="caption" tone="muted">
                {food.meta}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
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
