import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { REPS_IN_RESERVE_OPTIONS } from "@/constants/set-details"
import { fonts, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"

const { details: COPY } = WORKOUT_EXECUTION_COPY

const OPTION_HEIGHT = 56
const OPTION_RADIUS = 16
const OPTION_GAP = 6
const VALUE_FONT_SIZE = 18
const CAPTION_FONT_SIZE = 10.5
const SELECTED_BORDER_WIDTH = 2
const MARK_BORDER_WIDTH = 2
const IDEAL_COUNT = REPS_IN_RESERVE_OPTIONS.filter(
  option => option.isIdeal,
).length

type Props = {
  value: number | null
  onChange: (value: number | null) => void
}

export const RepsInReservePicker = ({ value, onChange }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const details = colors.workout.run.details

  return (
    <View style={styles.container}>
      <View>
        <Text variant="bodyStrong" style={styles.title}>
          {COPY.repsInReserveTitle}
        </Text>
        <Text variant="caption" tone="muted">
          {COPY.repsInReserveHint}
        </Text>
      </View>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={COPY.repsInReserveLabel}
        style={styles.row}
      >
        {REPS_IN_RESERVE_OPTIONS.map(option => {
          const isSelected = option.value === value

          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(isSelected ? null : option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={COPY.describeOption(
                option.label,
                option.caption,
              )}
              style={[
                styles.option,
                isSelected
                  ? {
                      borderWidth: SELECTED_BORDER_WIDTH,
                      borderColor: details.selectedBorder,
                      backgroundColor: details.selectedBackground,
                    }
                  : { borderWidth: 1, borderColor: details.optionBorder },
              ]}
            >
              <Text
                color={isSelected ? details.selectedText : details.optionText}
                style={styles.value}
              >
                {option.label}
              </Text>
              {option.caption ? (
                <Text
                  color={isSelected ? details.selectedText : details.optionText}
                  style={styles.caption}
                >
                  {option.caption}
                </Text>
              ) : null}
            </Pressable>
          )
        })}
      </View>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.row}
      >
        <View style={styles.spacer} />
        <View
          style={[
            styles.mark,
            { flex: IDEAL_COUNT, borderTopColor: details.idealMark },
          ]}
        >
          <Text variant="micro" tone="muted" style={styles.markText}>
            {COPY.idealRange}
          </Text>
        </View>
        <View style={styles.spacer} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2.5],
  },
  title: {
    fontFamily: fonts.extrabold,
  },
  row: {
    flexDirection: "row",
    gap: OPTION_GAP,
  },
  option: {
    flex: 1,
    height: OPTION_HEIGHT,
    borderRadius: OPTION_RADIUS,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontFamily: fonts.extrabold,
    fontSize: VALUE_FONT_SIZE,
    lineHeight: VALUE_FONT_SIZE + spacing[1],
  },
  caption: {
    fontFamily: fonts.bold,
    fontSize: CAPTION_FONT_SIZE,
    lineHeight: CAPTION_FONT_SIZE + spacing[0.5],
  },
  spacer: {
    flex: 1,
  },
  mark: {
    borderTopWidth: MARK_BORDER_WIDTH,
    paddingTop: spacing[1],
    alignItems: "center",
  },
  markText: {
    fontFamily: fonts.bold,
  },
})
