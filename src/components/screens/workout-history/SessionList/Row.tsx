import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, sizes, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 64
const DATE_WIDTH = 40
const DAY_FONT_SIZE = 18

type Props = {
  dayNumber: string
  weekDay: string
  name: string
  meta: string
  accessibilityLabel: string
  isFirst: boolean
  onPress: () => void
}

export const Row = ({
  dayNumber,
  weekDay,
  name,
  meta,
  accessibilityLabel,
  isFirst,
  onPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.row,
        !isFirst && {
          borderTopWidth: 1,
          borderTopColor: colors.surface.divider,
        },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.date}>
        <Text style={styles.day}>{dayNumber}</Text>
        <Text variant="micro" tone="muted">
          {weekDay}
        </Text>
      </View>
      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={1}>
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
  date: {
    width: DATE_WIDTH,
    alignItems: "center",
  },
  day: {
    fontFamily: fonts.extrabold,
    fontSize: DAY_FONT_SIZE,
    lineHeight: DAY_FONT_SIZE + spacing[1],
  },
  texts: {
    flex: 1,
  },
})
