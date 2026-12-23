import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { KCAL_FONT_SIZE } from "@/presentation/constants/diet/meal-timeline"
import { DIET_COPY } from "@/presentation/copies/screens/diet"
import { Icon } from "@/shared/components/icon"
import { SortableList } from "@/shared/components/sortable-list"
import { Text } from "@/shared/components/text"
import { fonts, motion, sizes, spacing } from "@/shared/theme"

type Entry = {
  id: string
  name: string
  detail: string
  kcalLabel: string
}

interface EntriesProps {
  mealName: string
  entries: Entry[]
  onReorder: (from: number, to: number) => void
  onAddFood: () => void
}

export function Entries({
  mealName,
  entries,
  onReorder,
  onAddFood,
}: EntriesProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { timeline } = colors.diet
  const isSortable = entries.length > 1

  return (
    <View style={[styles.container, { borderTopColor: timeline.line }]}>
      <SortableList.Root onReorder={onReorder}>
        {entries.map((entry, entryIndex) => {
          return (
            <SortableList.Item key={entry.id} index={entryIndex}>
              <View
                style={[
                  styles.row,
                  { backgroundColor: timeline.card },
                  entryIndex > 0 && {
                    borderTopWidth: 1,
                    borderTopColor: timeline.line,
                  },
                ]}
              >
                {isSortable && (
                  <SortableList.Handle
                    accessibilityLabel={DIET_COPY.describeReorderFood(
                      entry.name,
                    )}
                  />
                )}

                <View style={styles.texts}>
                  <Text variant="body" style={styles.name} numberOfLines={1}>
                    {entry.name}
                  </Text>

                  <Text variant="caption" tone="muted" numberOfLines={1}>
                    {entry.detail}
                  </Text>
                </View>

                <Text style={styles.kcal}>{entry.kcalLabel}</Text>
              </View>
            </SortableList.Item>
          )
        })}
      </SortableList.Root>

      <Pressable
        onPress={onAddFood}
        accessibilityRole="button"
        accessibilityLabel={DIET_COPY.describeAddFoodTo(mealName)}
        style={({ pressed }) => {
          return [styles.add, pressed && styles.pressed]
        }}
      >
        <Icon name="plus" size={sizes.icon.sm} color={colors.meal.addText} />

        <Text variant="label" color={colors.meal.addText}>
          {DIET_COPY.addFood}
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    paddingVertical: spacing[2],
  },
  texts: {
    flex: 1,
    gap: spacing[0.5],
  },
  name: {
    fontFamily: fonts.semibold,
  },
  kcal: {
    fontFamily: fonts.bold,
    fontSize: KCAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  add: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
    minHeight: sizes.minTouch - spacing[2],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
