import type { FieldError, FieldErrorsImpl, Merge } from "react-hook-form"
import { StyleSheet, View } from "react-native"
import { Field } from "@/components/common/Input"
import { OptionCard } from "@/components/common/OptionCard"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { WeekDayPicker } from "@/components/common/WeekDayPicker"
import { EXPERIENCE_LEVEL_OPTIONS } from "@/constants/options"
import { spacing } from "@/constants/theme"
import {
  describeTrainingDaysCount,
  EXPERIENCE_LEVEL_HINTS,
  ONBOARDING_TRAINING_COPY,
  SESSIONS_DURATION_COPY,
} from "@/copies/screens/onboarding"
import { SESSIONS_DURATIONS } from "@/enums/workout"
import type { WorkoutPreferenceSchemaDraft } from "@/schemas/onboarding"
import { describeTrainingWeek } from "@/utils/workouts/describe-training-week"
import { toggleWeekDay } from "@/utils/workouts/toggle-week-day"

type Props = {
  value: WorkoutPreferenceSchemaDraft
  onChange: (value: WorkoutPreferenceSchemaDraft) => void
  errors?: Merge<FieldError, FieldErrorsImpl<WorkoutPreferenceSchemaDraft>>
}

export const TrainingStep = ({ value, onChange, errors }: Props) => {
  const setField = <Key extends keyof WorkoutPreferenceSchemaDraft>(
    key: Key,
    fieldValue: WorkoutPreferenceSchemaDraft[Key],
  ) => onChange({ ...value, [key]: fieldValue })

  return (
    <View style={styles.container}>
      <Field
        label={ONBOARDING_TRAINING_COPY.experience}
        hint={EXPERIENCE_LEVEL_HINTS[value.experienceLevel]}
        error={errors?.experienceLevel?.message}
      >
        <SegmentedControl
          accessibilityLabel={ONBOARDING_TRAINING_COPY.experience}
          options={EXPERIENCE_LEVEL_OPTIONS}
          value={value.experienceLevel}
          onChange={experienceLevel =>
            setField("experienceLevel", experienceLevel)
          }
        />
      </Field>

      <Field
        label={ONBOARDING_TRAINING_COPY.weekDays}
        aside={describeTrainingDaysCount(value.availableWeekDays.length)}
        hint={describeTrainingWeek(value.availableWeekDays)}
        error={errors?.availableWeekDays?.message}
      >
        <WeekDayPicker
          accessibilityLabel={ONBOARDING_TRAINING_COPY.weekDaysGroup}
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
        label={ONBOARDING_TRAINING_COPY.duration}
        error={errors?.sessionsDuration?.message}
      >
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={ONBOARDING_TRAINING_COPY.duration}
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
