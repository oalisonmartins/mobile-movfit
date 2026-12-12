import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { EXPERIENCE_LEVEL_OPTIONS } from "@/constants/options"
import { spacing } from "@/constants/theme"
import { SESSIONS_DURATIONS } from "@/domain/enums/workout"
import { Field } from "@/presentation/components/shared/input"
import { OptionCard } from "@/presentation/components/shared/option-card"
import { SegmentedControl } from "@/presentation/components/shared/segmented-control"
import { WeekDayPicker } from "@/presentation/components/shared/week-day-picker"
import {
  describeWorkoutDaysCount,
  EXPERIENCE_LEVEL_HINTS,
  ONBOARDING_WORKOUT_COPY,
  SESSIONS_DURATION_COPY,
} from "@/presentation/copies/screens/onboarding"
import type { WorkoutPreferenceSchemaDraft } from "@/presentation/schemas/onboarding"
import { describeWorkoutWeek } from "@/utils/workouts/describe-workout-week"
import { toggleWeekDay } from "@/utils/workouts/toggle-week-day"

interface WorkoutStepProps {
  value: WorkoutPreferenceSchemaDraft
  errors?: Merge<FieldError, FieldErrorsImpl<WorkoutPreferenceSchemaDraft>>
  onChange: (value: WorkoutPreferenceSchemaDraft) => void
}

export const WorkoutStep = ({ value, errors, onChange }: WorkoutStepProps) => {
  const setField = <Key extends keyof WorkoutPreferenceSchemaDraft>(
    key: Key,
    fieldValue: WorkoutPreferenceSchemaDraft[Key],
  ) => onChange({ ...value, [key]: fieldValue })

  return (
    <View style={styles.container}>
      <Field
        label={ONBOARDING_WORKOUT_COPY.experience}
        hint={EXPERIENCE_LEVEL_HINTS[value.experienceLevel]}
        error={errors?.experienceLevel?.message}
      >
        <SegmentedControl
          accessibilityLabel={ONBOARDING_WORKOUT_COPY.experience}
          options={EXPERIENCE_LEVEL_OPTIONS}
          value={value.experienceLevel}
          onChange={experienceLevel =>
            setField("experienceLevel", experienceLevel)
          }
        />
      </Field>

      <Field
        label={ONBOARDING_WORKOUT_COPY.weekDays}
        aside={describeWorkoutDaysCount(value.availableWeekDays.length)}
        hint={describeWorkoutWeek(value.availableWeekDays)}
        error={errors?.availableWeekDays?.message}
      >
        <WeekDayPicker
          accessibilityLabel={ONBOARDING_WORKOUT_COPY.weekDaysGroup}
          selectedWeekDays={value.availableWeekDays}
          onToggle={weekDay =>
            setField(
              "availableWeekDays",
              toggleWeekDay(value.availableWeekDays, weekDay),
            )
          }
        />
      </Field>

      <Field
        label={ONBOARDING_WORKOUT_COPY.duration}
        error={errors?.sessionsDuration?.message}
      >
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={ONBOARDING_WORKOUT_COPY.duration}
          style={styles.durations}
        >
          {SESSIONS_DURATIONS.map(sessionsDuration => {
            const copy = SESSIONS_DURATION_COPY[sessionsDuration]

            return (
              <OptionCard.Root
                key={sessionsDuration}
                layout="compact"
                isSelected={value.sessionsDuration === sessionsDuration}
                onPress={() => setField("sessionsDuration", sessionsDuration)}
                accessibilityLabel={`${copy.title}, ${copy.description}`}
              >
                <OptionCard.Title>{copy.title}</OptionCard.Title>

                <OptionCard.Description>
                  {copy.description}
                </OptionCard.Description>
              </OptionCard.Root>
            )
          })}
        </View>
      </Field>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[5.5],
  },
  durations: {
    flexDirection: "row",
    gap: spacing[2],
  },
})
