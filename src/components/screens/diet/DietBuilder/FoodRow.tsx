import { X } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { formatNumber } from "@/utils/numbers/format-number"

type Props = {
  name: string
  grams: number
  calories: number
  isFirst: boolean
  onRemove?: () => void
}

export const FoodRow = ({ name, grams, calories, isFirst, onRemove }: Props) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const meal = colors.meal

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[3],
          paddingVertical: spacing[2.5],
          borderTopWidth: isFirst ? 0 : 1,
          borderTopColor: meal.divider,
        },
      ]}
    >
      <View style={styles.texts}>
        <Text variant="bodyStrong" color={meal.item} numberOfLines={1}>
          {name}
        </Text>
        <Text variant="caption" color={meal.itemMeta}>
          {formatNumber(grams)} g · {formatNumber(calories)} kcal
        </Text>
      </View>

      {onRemove ? (
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remover ${name}`}
          hitSlop={spacing[1.5]}
          style={({ pressed }) => [styles.remove, { opacity: pressed ? 0.6 : 1 }]}
        >
          <X size={sizes.icon.sm} color={colors.text.muted} />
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
