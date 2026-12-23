import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  LETTER_FONT_SIZE,
  LETTER_WIDTH,
  ROW_MIN_HEIGHT,
} from "@/presentation/constants/workout-plan-editor/workout-list"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, motion, sizes, spacing } from "@/shared/theme"

interface RowProps {
  letter: string
  name: string
  meta: string
  error?: string
  accessibilityLabel: string
  isFirst: boolean
  onPress: () => void
}

export function Row({
  letter,
  name,
  meta,
  error,
  accessibilityLabel,
  isFirst,
  onPress,
}: RowProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={error}
      style={({ pressed }) => {
        return [
          styles.row,
          !isFirst && {
            borderTopWidth: 1,
            borderTopColor: colors.surface.divider,
          },
          pressed && styles.pressed,
        ]
      }}
    >
      <Text style={styles.letter} color={colors.area.workout.accent}>
        {letter}
      </Text>

      <View style={styles.texts}>
        <Text variant="bodyStrong" numberOfLines={1}>
          {name}
        </Text>

        <Text variant="caption" tone={error ? "danger" : "muted"}>
          {error ?? meta}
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
    gap: spacing[3.5],
    minHeight: ROW_MIN_HEIGHT,
    paddingVertical: spacing[2],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  letter: {
    width: LETTER_WIDTH,
    textAlign: "center",
    fontFamily: fonts.extrabold,
    fontSize: LETTER_FONT_SIZE,
    lineHeight: LETTER_FONT_SIZE + spacing[1],
  },
  texts: {
    flex: 1,
  },
})
