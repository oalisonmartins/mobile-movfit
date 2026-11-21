import { Pressable, StyleSheet, TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { fonts, radii, sizes, spacing } from "@/constants/theme"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"

const ROW_MIN_HEIGHT = 54
const AMOUNT_WIDTH = 84
const AMOUNT_HEIGHT = 36
const REMOVE_SIZE = 40
const REMOVE_ICON_SIZE = 16
const AMOUNT_FONT_SIZE = 14

type Props = {
  name: string
  amount: string
  unitLabel: string
  isFirst: boolean
  hasError: boolean
  onChangeAmount: (amount: string) => void
  onRemove: () => void
}

export const Row = ({
  name,
  amount,
  unitLabel,
  isFirst,
  hasError,
  onChangeAmount,
  onRemove,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { recipes } = colors

  return (
    <View
      style={[
        styles.row,
        !isFirst && { borderTopWidth: 1, borderTopColor: recipes.divider },
      ]}
    >
      <Text variant="body" style={styles.name} numberOfLines={2}>
        {name}
      </Text>
      <View
        style={[
          styles.amount,
          {
            backgroundColor: recipes.amountBackground,
            borderColor: hasError ? colors.text.danger : recipes.amountBorder,
          },
        ]}
      >
        <TextInput
          value={amount}
          onChangeText={onChangeAmount}
          keyboardType="decimal-pad"
          selectTextOnFocus
          accessibilityLabel={RECIPE_EDITOR_COPY.describeAmountLabel(name)}
          style={[styles.amountInput, { color: colors.text.primary }]}
        />
        <Text variant="sm" tone="muted">
          {unitLabel}
        </Text>
      </View>
      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={RECIPE_EDITOR_COPY.describeRemove(name)}
        style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
      >
        <Icon name="close" size={REMOVE_ICON_SIZE} color={recipes.removeIcon} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    minHeight: ROW_MIN_HEIGHT,
  },
  name: {
    flex: 1,
    fontFamily: fonts.semibold,
  },
  amount: {
    width: AMOUNT_WIDTH,
    height: AMOUNT_HEIGHT,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing[2],
    gap: spacing[0.5],
  },
  amountInput: {
    flexShrink: 1,
    minWidth: spacing[6],
    padding: 0,
    textAlign: "right",
    fontFamily: fonts.extrabold,
    fontSize: AMOUNT_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  remove: {
    width: REMOVE_SIZE,
    height: REMOVE_SIZE,
    alignItems: "center",
    justifyContent: "center",
    minWidth: sizes.minTouch - spacing[1],
  },
  pressed: {
    opacity: 0.6,
  },
})
