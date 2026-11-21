import { Pressable, StyleSheet, TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { SET_NOTES_MAX_LENGTH } from "@/constants/set-details"
import { fontSize, fonts, motion, radii, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"

const { details: COPY } = WORKOUT_EXECUTION_COPY

const FIELD_RADIUS = 16
const INPUT_MIN_HEIGHT = 40
const INPUT_LINE_HEIGHT = 20
const SUGGESTION_HEIGHT = 34

type Props = {
  value: string
  onChange: (value: string) => void
  onAddSuggestion: (suggestion: string) => void
}

export const NoteField = ({ value, onChange, onAddSuggestion }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const details = colors.workout.run.details

  return (
    <View style={styles.container}>
      <Text variant="bodyStrong" style={styles.title}>
        {COPY.noteTitle}
      </Text>
      <View
        style={[
          styles.field,
          {
            borderColor: colors.input.border,
            backgroundColor: colors.input.backgroundSubtle,
          },
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChange}
          multiline
          maxLength={SET_NOTES_MAX_LENGTH}
          placeholder={COPY.notePlaceholder}
          placeholderTextColor={colors.input.placeholder}
          selectionColor={colors.input.selection}
          accessibilityLabel={COPY.noteTitle}
          style={[styles.input, { color: colors.input.text }]}
        />
        <Text variant="micro" tone="muted" style={styles.count}>
          {COPY.describeCount(value.length, SET_NOTES_MAX_LENGTH)}
        </Text>
      </View>
      <View style={styles.suggestions}>
        {COPY.suggestions.map(suggestion => (
          <Pressable
            key={suggestion}
            onPress={() => onAddSuggestion(suggestion)}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.suggestion,
              { borderColor: details.suggestionBorder },
              pressed && styles.pressed,
            ]}
          >
            <Text
              variant="sm"
              color={details.suggestionText}
              style={styles.suggestionText}
            >
              {COPY.describeSuggestion(suggestion)}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  title: {
    fontFamily: fonts.extrabold,
  },
  field: {
    gap: spacing[1],
    paddingTop: spacing[3],
    paddingBottom: spacing[2],
    paddingHorizontal: spacing[3.5],
    borderRadius: FIELD_RADIUS,
    borderWidth: 1,
  },
  input: {
    minHeight: INPUT_MIN_HEIGHT,
    padding: 0,
    fontFamily: fonts.medium,
    fontSize: fontSize.md,
    lineHeight: INPUT_LINE_HEIGHT,
    textAlignVertical: "top",
  },
  count: {
    alignSelf: "flex-end",
    fontVariant: ["tabular-nums"],
  },
  suggestions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[1.5],
  },
  suggestion: {
    height: SUGGESTION_HEIGHT,
    paddingHorizontal: spacing[3],
    borderRadius: radii.full,
    borderWidth: 1,
    justifyContent: "center",
  },
  suggestionText: {
    fontFamily: fonts.semibold,
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
