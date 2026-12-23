import { Plus, X } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { SUGGESTIONS_ROW_MIN_HEIGHT } from "@/presentation/constants/diet-editor/meal-block"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"

interface RowProps {
  name: string
  description: string
  addLabel: string
  rejectLabel: string
  onAdd: () => void
  onReject: () => void
}

export function Row({
  name,
  description,
  addLabel,
  rejectLabel,
  onAdd,
  onReject,
}: RowProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        <Text variant="body" style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      <Pressable
        onPress={onReject}
        accessibilityRole="button"
        accessibilityLabel={rejectLabel}
        style={({ pressed }) => {
          return [styles.action, pressed && styles.pressed]
        }}
      >
        <X size={sizes.icon.md} color={colors.text.muted} />
      </Pressable>
      <Pressable
        onPress={onAdd}
        accessibilityRole="button"
        accessibilityLabel={addLabel}
        style={({ pressed }) => {
          return [styles.action, styles.add, pressed && styles.pressed]
        }}
      >
        <Plus size={sizes.icon.md} color={colors.text.primary} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[1.5],
      minHeight: SUGGESTIONS_ROW_MIN_HEIGHT,
    },
    texts: {
      flex: 1,
      gap: spacing[0.5],
    },
    name: {
      fontFamily: fonts.semibold,
    },
    action: {
      width: sizes.minTouch,
      height: sizes.minTouch,
      borderRadius: radii.full,
      alignItems: "center",
      justifyContent: "center",
    },
    add: {
      borderWidth: 1,
      borderColor: theme.colors.palette.line2,
    },
    pressed: {
      opacity: motion.pressedOpacity,
    },
  }
})
