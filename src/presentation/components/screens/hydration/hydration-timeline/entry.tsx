import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  REMOVE_BUTTON_SIZE,
  ROW_MIN_HEIGHT,
  TIME_WIDTH,
} from "@/constants/hydration/hydration-timeline"
import { fonts, sizes, spacing } from "@/constants/theme"
import { Icon } from "@/presentation/components/shared/icon"
import { Text } from "@/presentation/components/shared/text"

interface EntryProps {
  time: string
  amountLabel: string
  removeLabel: string
  editLabel: string
  isFirst: boolean
  onRemove: () => void
  onEdit: () => void
}

export const Entry = ({
  time,
  amountLabel,
  removeLabel,
  editLabel,
  isFirst,
  onRemove,
  onEdit,
}: EntryProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { timeline } = colors.hydration

  return (
    <View
      style={[
        styles.row,
        !isFirst && { borderTopWidth: 1, borderTopColor: timeline.divider },
      ]}
    >
      <Pressable
        onPress={onEdit}
        accessibilityRole="button"
        accessibilityLabel={editLabel}
        style={styles.details}
      >
        <Text variant="sm" tone="muted" style={styles.time}>
          {time}
        </Text>

        <Text variant="bodyLg" style={styles.amount}>
          {amountLabel}
        </Text>
      </Pressable>

      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={removeLabel}
        hitSlop={(sizes.minTouch - REMOVE_BUTTON_SIZE) / 2}
        style={styles.removeButton}
      >
        <Icon name="trash" size={sizes.icon.md} color={timeline.icon} />
      </Pressable>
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
  details: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    alignSelf: "stretch",
  },
  time: {
    width: TIME_WIDTH,
    fontVariant: ["tabular-nums"],
  },
  amount: {
    flex: 1,
    fontFamily: fonts.bold,
    fontVariant: ["tabular-nums"],
  },
  removeButton: {
    width: REMOVE_BUTTON_SIZE,
    height: REMOVE_BUTTON_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
})
