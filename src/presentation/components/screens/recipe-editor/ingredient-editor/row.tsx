import { Pressable, TextInput, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  AMOUNT_FONT_SIZE,
  AMOUNT_HEIGHT,
  AMOUNT_WIDTH,
  REMOVE_ICON_SIZE,
  REMOVE_SIZE,
  ROW_MIN_HEIGHT,
} from "@/presentation/constants/recipe-editor/ingredient-editor"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"
import { fonts, radii, sizes, spacing } from "@/shared/theme"

interface RowProps {
  name: string
  amount: string
  unitLabel: string
  isFirst: boolean
  hasError: boolean
  onChangeAmount: (amount: string) => void
  onRemove: () => void
}

export function Row({
  name,
  amount,
  unitLabel,
  isFirst,
  hasError,
  onChangeAmount,
  onRemove,
}: RowProps) {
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
          style={styles.amountInput}
        />

        <Text variant="sm" tone="muted">
          {unitLabel}
        </Text>
      </View>

      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={RECIPE_EDITOR_COPY.describeRemove(name)}
        style={({ pressed }) => {
          return [styles.remove, pressed && styles.pressed]
        }}
      >
        <Icon name="close" size={REMOVE_ICON_SIZE} color={recipes.removeIcon} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
      color: theme.colors.text.primary,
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
  }
})
