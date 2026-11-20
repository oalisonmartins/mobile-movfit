import { ScrollView, View } from "react-native"
import { Button } from "@/components/common/Button"
import { Field, Input, SegmentedTabs } from "@/components/common/Input"
import { BackHeader, StickyFooter } from "@/components/common/Layout"
import { Text } from "@/components/common/Text"
import { PlanBuilder } from "@/components/screens/workout/PlanBuilder"
import { TrainingGuide } from "@/components/screens/workout/TrainingGuide"
import { WORKOUT_PLAN_MODE_DESCRIPTIONS } from "@/constants/labels"
import { WORKOUT_PLAN_MODE_OPTIONS } from "@/constants/options"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { DayPanel } from "./DayPanel"
import { usePlanEditorStyles } from "./styles"
import type { Props } from "./types"
import { useGuideAutoOpen } from "./use-guide-auto-open"
import { usePlanEditor } from "./use-plan-editor"
import { WeekSection } from "./WeekSection"

export const PlanEditor = ({
  title,
  initialName,
  initialDays,
  initialMode,
  hasSavedMode = false,
  preference,
  submitLabel,
  isSubmitting,
  notice,
  onCancel,
  onSubmit,
}: Props) => {
  const styles = usePlanEditorStyles()
  const editor = usePlanEditor({
    initialName,
    initialDays,
    initialMode,
    preference,
    onSubmit,
  })
  const guide = useGuideAutoOpen()
  const { selectedDay, selectedDayIndex } = editor
  const isAdvancedMode = editor.mode === "ADVANCED"
  const isChangingSavedMode = hasSavedMode && editor.mode !== initialMode

  return (
    <View style={styles.container}>
      <BackHeader title={title} onBack={onCancel} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        {notice}

        <TrainingGuide.Card onPress={guide.openGuide} />

        <Input
          label="Nome do plano"
          value={editor.name}
          onChangeText={editor.setName}
          error={editor.errors.name}
          maxLength={60}
        />

        <Field
          label="Modo do plano"
          hint={WORKOUT_PLAN_MODE_DESCRIPTIONS[editor.mode]}
        >
          <SegmentedTabs
            fullWidth
            options={WORKOUT_PLAN_MODE_OPTIONS}
            value={editor.mode}
            onChange={editor.changeMode}
          />
        </Field>

        {isChangingSavedMode ? (
          <Text variant="caption" tone="danger">
            Ao salvar, as séries planejadas de todos os exercícios serão
            substituídas pelas que estão aqui. O histórico dos treinos já feitos
            não muda.
          </Text>
        ) : null}

        <WeekSection
          days={editor.days}
          maxDays={editor.maxDays}
          maxMinutes={editor.maxMinutes}
          selectedIndex={selectedDayIndex}
          invalidIndexes={editor.invalidDayIndexes}
          error={editor.errors.days}
          onSelect={editor.setSelectedDayIndex}
        />

        {selectedDay && (
          <DayPanel
            day={selectedDay}
            dayIndex={selectedDayIndex}
            errors={editor.errors}
            expandedExerciseKeys={editor.expandedExerciseKeys}
            onUpdateDay={patch => editor.updateDay(selectedDayIndex, patch)}
            onToggleTraining={isTraining =>
              editor.toggleTraining(selectedDayIndex, isTraining)
            }
            onMoveExercise={(from, to) =>
              editor.moveExercise(selectedDayIndex, from, to)
            }
            onToggleExpanded={editor.toggleExpanded}
            onChangeExercise={(exerciseIndex, patch) =>
              editor.updateExercise({
                dayIndex: selectedDayIndex,
                exerciseIndex,
                patch,
              })
            }
            onRemoveExercise={exerciseIndex =>
              editor.removeExercise(selectedDayIndex, exerciseIndex)
            }
            onEditSetType={
              isAdvancedMode
                ? (exerciseIndex, setIndex) =>
                    editor.setSetTypeEditor({ exerciseIndex, setIndex })
                : undefined
            }
            onAddExercise={() => editor.setIsExerciseSheetOpen(true)}
          />
        )}
      </ScrollView>

      <StickyFooter>
        <Button label="Cancelar" variant="outline" onPress={onCancel} />
        <Button
          label={submitLabel}
          onPress={editor.submit}
          loading={isSubmitting}
          style={styles.grow}
        />
      </StickyFooter>

      <PlanBuilder.ExerciseSheet
        visible={editor.isExerciseSheetOpen}
        selectedIds={editor.selectedExerciseIds}
        onClose={() => editor.setIsExerciseSheetOpen(false)}
        onSelect={editor.addExercise}
      />

      <PlanBuilder.SetTypeSheet
        visible={editor.editedSetTypeId !== undefined}
        setLabel={editor.editedSetLabel}
        exerciseName={editor.editedExercise?.name ?? ""}
        selectedId={editor.editedSetTypeId ?? DEFAULT_SET_TYPE_ID}
        onClose={() => editor.setSetTypeEditor(null)}
        onSelect={editor.selectSetType}
        onRemoveCustom={editor.resetRemovedSetType}
      />

      <TrainingGuide.Sheet
        visible={guide.isGuideOpen}
        onClose={guide.closeGuide}
      />
    </View>
  )
}
