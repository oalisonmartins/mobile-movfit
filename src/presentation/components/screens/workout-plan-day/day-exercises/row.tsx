import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { motion, sizes, spacing } from "@/constants/theme"
import { ROW_MIN_HEIGHT } from "@/constants/workout-plan-day/day-exercises"
import { Icon } from "@/presentation/components/shared/icon"
import { SortableList } from "@/presentation/components/shared/sortable-list"
import { Text } from "@/presentation/components/shared/text"

interface RowProps {
  index: number
  name: string
  meta: string
  reorderLabel: string
  isSortable: boolean
  onPress: () => void
}

export const Row = ({
  index,
  name,
  meta,
  reorderLabel,
  isSortable,
  onPress,
}: RowProps) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <SortableList.Item index={index}>
      <View
        style={[
          styles.row,
          index > 0 && {
            borderTopWidth: 1,
            borderTopColor: colors.surface.divider,
          },
        ]}
      >
        {isSortable && (
          <SortableList.Handle accessibilityLabel={reorderLabel} />
        )}

        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={`${name}, ${meta}`}
          style={({ pressed }) => [styles.content, pressed && styles.pressed]}
        >
          <View style={styles.texts}>
            <Text variant="bodyStrong" numberOfLines={2}>
              {name}
            </Text>

            <Text variant="caption" tone="muted">
              {meta}
            </Text>
          </View>

          <Icon
            name="chevronRight"
            size={sizes.icon.md}
            color={colors.text.muted}
          />
        </Pressable>
      </View>
    </SortableList.Item>
  )
}

const styles = StyleSheet.create(theme => ({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
    minHeight: ROW_MIN_HEIGHT,
    backgroundColor: theme.colors.surface.card,
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    paddingVertical: spacing[2],
    paddingLeft: spacing[1],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  texts: {
    flex: 1,
  },
}))
