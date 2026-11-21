import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, motion, sizes, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 62
const LETTER_FONT_SIZE = 24
const LETTER_WIDTH = 24

type Props = {
  letter: string
  name: string
  meta: string
  error?: string
  accessibilityLabel: string
  isFirst: boolean
  onPress: () => void
}

export const Row = ({
  letter,
  name,
  meta,
  error,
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
      accessibilityHint={error}
      style={({ pressed }) => [
        styles.row,
        !isFirst && {
          borderTopWidth: 1,
          borderTopColor: colors.surface.divider,
        },
        pressed && styles.pressed,
      ]}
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
