import { Plus } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { fonts, motion, radii, sizes, spacing } from "@/constants/theme"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"

const ROW_MIN_HEIGHT = 48

type Suggestion = {
  key: string
  name: string
  description: string
  onAdd: () => void
}

type Props = {
  suggestions: Suggestion[]
}

export const Suggestions = ({ suggestions }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors

  if (suggestions.length === 0) return null

  return (
    <View style={[styles.container, { borderTopColor: dietEditor.divider }]}>
      <Text variant="captionStrong" tone="muted">
        {DIET_EDITOR_COPY.suggestionsTitle}
      </Text>
      {suggestions.map(suggestion => (
        <View key={suggestion.key} style={styles.row}>
          <View style={styles.texts}>
            <Text variant="body" style={styles.name} numberOfLines={1}>
              {suggestion.name}
            </Text>
            <Text variant="caption" tone="muted">
              {suggestion.description}
            </Text>
          </View>
          <Pressable
            onPress={suggestion.onAdd}
            accessibilityRole="button"
            accessibilityLabel={DIET_EDITOR_COPY.addSuggestion(suggestion.name)}
            style={({ pressed }) => [
              styles.add,
              { borderColor: colors.palette.line2 },
              pressed && styles.pressed,
            ]}
          >
            <Plus size={sizes.icon.md} color={colors.text.primary} />
          </Pressable>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1.5],
    paddingTop: spacing[2.5],
    paddingBottom: spacing[1],
    borderTopWidth: 1,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2.5],
    minHeight: ROW_MIN_HEIGHT,
  },
  texts: {
    flex: 1,
    gap: spacing[0.5],
  },
  name: {
    fontFamily: fonts.semibold,
  },
  add: {
    width: sizes.minTouch,
    height: sizes.minTouch,
    borderRadius: radii.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
