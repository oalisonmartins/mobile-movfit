import { Pressable, TextInput, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { SET_NOTES_MAX_LENGTH } from "@/presentation/constants/set-details"
import {
  FIELD_RADIUS,
  INPUT_LINE_HEIGHT,
  INPUT_MIN_HEIGHT,
  SUGGESTION_HEIGHT,
} from "@/presentation/constants/workout/session/set-details-sheet"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { Text } from "@/shared/components/text"
import { fontSize, fonts, motion, radii, spacing } from "@/shared/theme"

const { details: COPY } = WORKOUT_EXECUTION_COPY

interface NoteFieldProps {
  value: string
  onChange: (value: string) => void
  onAddSuggestion: (suggestion: string) => void
}

export function NoteField({
  value,
  onChange,
  onAddSuggestion,
}: NoteFieldProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const details = colors.workout.run.details

  return (
    <View style={styles.container}>
      <Text variant="bodyStrong" style={styles.title}>
        {COPY.noteTitle}
      </Text>

      <View style={styles.field}>
        <TextInput
          value={value}
          onChangeText={onChange}
          multiline
          maxLength={SET_NOTES_MAX_LENGTH}
          placeholder={COPY.notePlaceholder}
          placeholderTextColor={colors.input.placeholder}
          selectionColor={colors.input.selection}
          accessibilityLabel={COPY.noteTitle}
          style={styles.input}
        />

        <Text variant="micro" tone="muted" style={styles.count}>
          {COPY.describeCount(value.length, SET_NOTES_MAX_LENGTH)}
        </Text>
      </View>

      <View style={styles.suggestions}>
        {COPY.suggestions.map(suggestion => {
          return (
            <Pressable
              key={suggestion}
              onPress={() => {
                onAddSuggestion(suggestion)
              }}
              accessibilityRole="button"
              style={({ pressed }) => {
                return [styles.suggestion, pressed && styles.pressed]
              }}
            >
              <Text
                variant="sm"
                color={details.suggestionText}
                style={styles.suggestionText}
              >
                {COPY.describeSuggestion(suggestion)}
              </Text>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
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
      borderColor: theme.colors.input.border,
      backgroundColor: theme.colors.input.backgroundSubtle,
    },
    input: {
      minHeight: INPUT_MIN_HEIGHT,
      padding: 0,
      fontFamily: fonts.medium,
      fontSize: fontSize.md,
      lineHeight: INPUT_LINE_HEIGHT,
      textAlignVertical: "top",
      color: theme.colors.input.text,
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
      borderColor: theme.colors.workout.run.details.suggestionBorder,
    },
    suggestionText: {
      fontFamily: fonts.semibold,
    },
    pressed: {
      opacity: motion.pressedOpacity,
    },
  }
})
