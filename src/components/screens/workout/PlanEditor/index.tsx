import { ScrollView, View } from "react-native"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { BackHeader, StickyFooter } from "@/components/common/Layout"
import { PlanBuilder } from "@/components/screens/workout/PlanBuilder"
import { TrainingGuide } from "@/components/screens/workout/TrainingGuide"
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
  preference,
  submitLabel,
  isSubmitting,
  notice,
  onCancel,
  onSubmit,
}: Props) => {
  const styles = usePlanEditorStyles()
  const editor = usePlanEditor({ initialName, initialDays, preference, onSubmit })
  const guide = useGuideAutoOpen()
  const { selectedDay, selectedDayIndex } = editor

  return (
    <View style={styles.container}>
      <BackHeader title={title} onBack={onCancel} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        {notice}

        <TrainingGuide.Card onPress={guide.openGuide} />

        <Input
          label="Nome do plano"
          value={editor.name}
          onChangeText={editor.setName}
          error={editor.errors.name}
          maxLength={60}
        />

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
            onToggleTraining={isTraining => editor.toggleTraining(selectedDayIndex, isTraining)}
            onMoveExercise={(from, to) => editor.moveExercise(selectedDayIndex, from, to)}
            onToggleExpanded={editor.toggleExpanded}
            onChangeExercise={(exerciseIndex, patch) =>
              editor.updateExercise({ dayIndex: selectedDayIndex, exerciseIndex, patch })
            }
            onRemoveExercise={exerciseIndex => editor.removeExercise(selectedDayIndex, exerciseIndex)}
            onEditSetType={(exerciseIndex, setIndex) => editor.setSetTypeEditor({ exerciseIndex, setIndex })}
            onAddExercise={() => editor.setIsExerciseSheetOpen(true)}
          />
        )}
      </ScrollView>

      <StickyFooter>
        <Button label="Cancelar" variant="outline" onPress={onCancel} />
        <Button label={submitLabel} onPress={editor.submit} loading={isSubmitting} style={styles.grow} />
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

      <TrainingGuide.Sheet visible={guide.isGuideOpen} onClose={guide.closeGuide} />
    </View>
  )
}
