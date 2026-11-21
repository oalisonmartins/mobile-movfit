import { Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"

const ROW_MIN_HEIGHT = 64
const ACTION_SIZE = 40
const ACTION_STROKE_WIDTH = 2.4
const KCAL_FONT_SIZE = 13

type Action = {
  tone: "brand" | "outline"
  accessibilityLabel: string
  isDisabled?: boolean
  onPress: () => void
}

type Props = {
  name: string
  meta: string
  kcalLabel?: string
  isFirst: boolean
  accessibilityLabel?: string
  action: Action
  onPress?: () => void
}

export const Row = ({
  name,
  meta,
  kcalLabel,
  isFirst,
  accessibilityLabel,
  action,
  onPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { addFood } = colors
  const isBrand = action.tone === "brand"

  return (
    <View
      style={[
        styles.row,
        !isFirst && { borderTopWidth: 1, borderTopColor: addFood.divider },
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole={onPress ? "button" : undefined}
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        <View style={styles.texts}>
          <Text variant="bodyLg" style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          <Text variant="caption" tone="muted" numberOfLines={1}>
            {meta}
          </Text>
        </View>
        {kcalLabel ? <Text style={styles.kcal}>{kcalLabel}</Text> : null}
      </Pressable>
      <Pressable
        onPress={action.onPress}
        disabled={action.isDisabled}
        accessibilityRole="button"
        accessibilityLabel={action.accessibilityLabel}
        accessibilityState={{ disabled: action.isDisabled }}
        hitSlop={(sizes.minTouch - ACTION_SIZE) / 2}
        style={({ pressed }) => [
          styles.action,
          isBrand
            ? { backgroundColor: addFood.brandAction.background }
            : { borderWidth: 1, borderColor: addFood.outlineAction.border },
          (pressed || action.isDisabled) && styles.pressed,
        ]}
      >
        <Plus
          size={sizes.icon.md}
          color={
            isBrand ? addFood.brandAction.icon : addFood.outlineAction.icon
          }
          strokeWidth={isBrand ? ACTION_STROKE_WIDTH : undefined}
        />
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
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    alignSelf: "stretch",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  texts: {
    flex: 1,
    justifyContent: "center",
    gap: 1,
  },
  name: {
    fontFamily: fonts.semibold,
  },
  kcal: {
    fontFamily: fonts.extrabold,
    fontSize: KCAL_FONT_SIZE,
    fontVariant: ["tabular-nums"],
  },
  action: {
    width: ACTION_SIZE,
    height: ACTION_SIZE,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
})
