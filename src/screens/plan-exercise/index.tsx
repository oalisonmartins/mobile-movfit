import { Trash2 } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button, IconButton } from "@/components/common/Button"
import { ErrorState } from "@/components/common/Feedback"
import { BackHeader, Screen, StickyFooter } from "@/components/common/Layout"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Stepper } from "@/components/common/Stepper"
import { Text } from "@/components/common/Text"
import { MetricList } from "@/components/screens/plan-exercise/MetricList"
import { RepsRangeField } from "@/components/screens/plan-exercise/RepsRangeField"
import { SetList } from "@/components/screens/plan-exercise/SetList"
import { SetTypeSheet } from "@/components/screens/plan-exercise/SetTypeSheet"
import { sizes, spacing } from "@/constants/theme"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/copies/screens/workout-plan-editor"
import type { PlanExerciseState } from "@/hooks/screens/use-plan-exercise"

const { exercise: COPY } = WORKOUT_PLAN_EDITOR_COPY

type Props = PlanExerciseState

export const PlanExerciseScreen = ({
  errorMessage,
  onBack,
  onRemove,
  name,
  meta,
  loadType,
  isAdvanced,
  sets,
  onReorderSets,
  addSet,
  setsCount,
  reps,
  repsInReserve,
  rest,
  weightIncrement,
  setTypeSheet,
  removeSheet,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const {
    label: weightIncrementLabel,
    hint: weightIncrementHint,
    ...weightIncrementStepper
  } = weightIncrement

  const renderSets = () => {
    if (!isAdvanced)
      return (
        <MetricList.Root title={COPY.sets}>
          <MetricList.Row
            label={COPY.setsCount}
            hint={COPY.setsCountHint}
            isFirst
          >
            <Stepper {...setsCount} accessibilityLabel={COPY.setsCount} />
          </MetricList.Row>
        </MetricList.Root>
      )

    return (
      <View style={styles.sets}>
        <SetList.Root
          title={COPY.sets}
          hint={COPY.setsHint}
          onReorder={onReorderSets}
        >
          {sets.map(({ key, ...workoutSet }) => (
            <SetList.Row key={key} {...workoutSet} />
          ))}
        </SetList.Root>
        <SetList.Add label={COPY.addSet} {...addSet} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        withDock={false}
        contentStyle={styles.content}
        header={
          <BackHeader
            title=""
            onBack={onBack}
            backLabel={COPY.back}
            right={
              errorMessage ? undefined : (
                <IconButton
                  icon={Trash2}
                  tone="ghost"
                  iconSize={sizes.icon.lg}
                  iconColor={colors.text.danger}
                  accessibilityLabel={COPY.remove}
                  onPress={onRemove}
                />
              )
            }
          />
        }
        footer={
          errorMessage ? undefined : (
            <StickyFooter>
              <Button
                label={COPY.done}
                size="lg"
                style={styles.done}
                onPress={onBack}
              />
            </StickyFooter>
          )
        }
      >
        {errorMessage ? (
          <ErrorState message={errorMessage} onRetry={onBack} />
        ) : (
          <>
            <View style={styles.title}>
              <Text variant="pageTitle" accessibilityRole="header">
                {name}
              </Text>
              <Text variant="sm" tone="muted">
                {meta}
              </Text>
            </View>
            <SegmentedControl
              {...loadType}
              accessibilityLabel={COPY.loadTypeLabel}
            />
            {renderSets()}
            <MetricList.Root title={COPY.targets}>
              <MetricList.Row
                label={COPY.reps}
                hint={COPY.repsHint}
                error={reps.hasError ? COPY.repsError : undefined}
                isFirst
              >
                <RepsRangeField {...reps} separator={COPY.repsSeparator} />
              </MetricList.Row>
              <MetricList.Row
                label={COPY.repsInReserve}
                hint={COPY.repsInReserveHint}
              >
                <Stepper
                  {...repsInReserve}
                  accessibilityLabel={COPY.repsInReserve}
                />
              </MetricList.Row>
              <MetricList.Row label={COPY.rest} hint={COPY.restHint}>
                <Stepper {...rest} accessibilityLabel={COPY.rest} />
              </MetricList.Row>
              <MetricList.Row
                label={weightIncrementLabel}
                hint={weightIncrementHint}
              >
                <Stepper
                  {...weightIncrementStepper}
                  accessibilityLabel={weightIncrementLabel}
                />
              </MetricList.Row>
            </MetricList.Root>
          </>
        )}
      </Screen>
      <SetTypeSheet {...setTypeSheet} removeSetLabel={COPY.removeSet} />
      <ConfirmSheet
        {...removeSheet}
        title={COPY.removeTitle}
        confirmLabel={COPY.removeConfirm}
        destructive
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    gap: spacing[4],
  },
  title: {
    gap: spacing[0.5],
    paddingHorizontal: spacing[1],
  },
  sets: {
    gap: spacing[1],
  },
  done: {
    flex: 1,
  },
})
