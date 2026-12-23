import { Plus, Sparkles } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  SUGGESTIONS_ROW_MIN_HEIGHT,
  TITLE_ICON_SIZE,
} from "@/presentation/constants/diet-editor/meal-block"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { Text } from "@/shared/components/text"
import { fonts, motion, radii, sizes, spacing } from "@/shared/theme"

type Suggestion = {
  key: string
  name: string
  description: string
  outcome?: string
  onAdd: () => void
}

interface SuggestionsProps {
  guidance: {
    title: string
    description: string
  } | null
  suggestions: Suggestion[]
}

export function Suggestions({ guidance, suggestions }: SuggestionsProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { dietEditor } = colors

  if (!guidance) {
    return null
  }

  return (
    <View style={[styles.container, { borderTopColor: dietEditor.divider }]}>
      <View style={styles.guidance} accessibilityLiveRegion="polite">
        <View style={styles.title}>
          <Sparkles size={TITLE_ICON_SIZE} color={dietEditor.dashedIcon} />

          <Text variant="bodyStrong" accessibilityRole="header">
            {guidance.title}
          </Text>
        </View>

        <Text variant="caption" tone="muted">
          {guidance.description}
        </Text>
      </View>

      {suggestions.map(suggestion => {
        return (
          <View key={suggestion.key} style={styles.row}>
            <View style={styles.texts}>
              <Text variant="body" style={styles.name} numberOfLines={1}>
                {suggestion.name}
              </Text>

              <Text variant="caption" tone="muted">
                {suggestion.description}
              </Text>

              {!!suggestion.outcome && (
                <Text variant="captionStrong" color={dietEditor.onTarget}>
                  {suggestion.outcome}
                </Text>
              )}
            </View>

            <Pressable
              onPress={suggestion.onAdd}
              accessibilityRole="button"
              accessibilityLabel={DIET_EDITOR_COPY.addSuggestion(
                suggestion.name,
              )}
              style={({ pressed }) => {
                return [styles.add, pressed && styles.pressed]
              }}
            >
              <Plus size={sizes.icon.md} color={colors.text.primary} />
            </Pressable>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[1.5],
      paddingTop: spacing[2.5],
      paddingBottom: spacing[1],
      borderTopWidth: 1,
    },
    guidance: {
      gap: spacing[0.5],
    },
    title: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[1.5],
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2.5],
      minHeight: SUGGESTIONS_ROW_MIN_HEIGHT,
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
      borderColor: theme.colors.palette.line2,
    },
    pressed: {
      opacity: motion.pressedOpacity,
    },
  }
})
