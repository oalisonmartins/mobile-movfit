import { Plus } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  ACTION_SIZE,
  ACTION_STROKE_WIDTH,
  KCAL_FONT_SIZE,
  ROW_MIN_HEIGHT,
} from "@/presentation/constants/add-food/food-list"
import { Text } from "@/shared/components/text"
import { sizes } from "@/shared/theme"

type Action = {
  tone: "brand" | "outline"
  accessibilityLabel: string
  isDisabled?: boolean
  onPress: () => void
}

interface RowProps {
  name: string
  meta: string
  kcalLabel?: string
  isFirst: boolean
  accessibilityLabel?: string
  action: Action
  onPress?: () => void
}

export function Row({
  name,
  meta,
  kcalLabel,
  isFirst,
  accessibilityLabel,
  action,
  onPress,
}: RowProps) {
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
        style={({ pressed }) => {
          return [styles.content, pressed && styles.pressed]
        }}
      >
        <View style={styles.texts}>
          <Text variant="bodyLg" style={styles.name} numberOfLines={1}>
            {name}
          </Text>

          <Text variant="caption" tone="muted" numberOfLines={1}>
            {meta}
          </Text>
        </View>

        {!!kcalLabel && <Text style={styles.kcal}>{kcalLabel}</Text>}
      </Pressable>

      <Pressable
        onPress={action.onPress}
        disabled={action.isDisabled}
        accessibilityRole="button"
        accessibilityLabel={action.accessibilityLabel}
        accessibilityState={{ disabled: action.isDisabled }}
        hitSlop={(sizes.minTouch - ACTION_SIZE) / 2}
        style={({ pressed }) => {
          return [
            styles.action,
            isBrand
              ? { backgroundColor: addFood.brandAction.background }
              : { borderWidth: 1, borderColor: addFood.outlineAction.border },
            (pressed || action.isDisabled) && styles.pressed,
          ]
        }}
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

const styles = StyleSheet.create(theme => {
  return {
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing[3],
      minHeight: ROW_MIN_HEIGHT,
    },
    content: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing[3],
      alignSelf: "stretch",
    },
    pressed: {
      opacity: theme.motion.pressedOpacity,
    },
    texts: {
      flex: 1,
      justifyContent: "center",
      gap: 1,
    },
    name: {
      fontFamily: theme.fonts.semibold,
    },
    kcal: {
      fontFamily: theme.fonts.extrabold,
      fontSize: KCAL_FONT_SIZE,
      fontVariant: ["tabular-nums"],
    },
    action: {
      width: ACTION_SIZE,
      height: ACTION_SIZE,
      borderRadius: theme.radii.full,
      alignItems: "center",
      justifyContent: "center",
    },
  }
})
