import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/shared/icon"
import { Text } from "@/components/shared/text"
import {
  REMOVE_BUTTON_SIZE,
  ROW_MIN_HEIGHT,
  TIME_WIDTH,
} from "@/constants/hydration/hydration-timeline"
import { fonts, sizes, spacing } from "@/constants/theme"

interface EntryProps {
  time: string
  amountLabel: string
  removeLabel: string
  isFirst: boolean
  onRemove: () => void
}

export const Entry = ({
  time,
  amountLabel,
  removeLabel,
  isFirst,
  onRemove,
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
      <Text variant="sm" tone="muted" style={styles.time}>
        {time}
      </Text>

      <Text variant="bodyLg" style={styles.amount}>
        {amountLabel}
      </Text>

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
