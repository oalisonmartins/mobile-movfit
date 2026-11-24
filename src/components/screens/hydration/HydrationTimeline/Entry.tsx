import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, sizes, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 52
const TIME_WIDTH = 44
const REMOVE_BUTTON_SIZE = 40

type Props = {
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
}: Props) => {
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
