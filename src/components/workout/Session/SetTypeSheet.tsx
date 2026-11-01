import { Plus } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Text } from "@/components/Text"
import { CUSTOM_SET_TYPE_LABEL_MAX_LENGTH, DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { useTheme } from "@/contexts/theme"
import { useCustomSetTypes } from "@/stores/custom-set-types"
import { useWorkoutSessionStore } from "@/stores/workout"
import type { SetTypeOption } from "@/types/set-type"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"
import { SetTypeOptionRow } from "./SetTypeOptionRow"

const CUSTOM_LABEL_MIN_LENGTH = 2

interface OptionGroupProps {
  title: string
  description: string
  options: SetTypeOption[]
  selectedId: string
  onSelect: (typeId: string) => void
  onRemove: (option: SetTypeOption) => void
}

const OptionGroup = ({ title, description, options, selectedId, onSelect, onRemove }: OptionGroupProps) => {
  const { spacing } = useTheme()

  return (
    <View style={{ gap: spacing[1.5] }} accessibilityRole="radiogroup" accessibilityLabel={title}>
      <View>
        <Text variant="overline" tone="muted">
          {title}
        </Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      {options.map(option => (
        <SetTypeOptionRow
          key={option.id}
          option={option}
          isSelected={selectedId === option.id}
          onSelect={() => onSelect(option.id)}
          onRemove={option.isCustom ? () => onRemove(option) : undefined}
        />
      ))}
    </View>
  )
}

export const SetTypeSheet = () => {
  const { colors, radii, sizes, spacing } = useTheme()
  const { exercise, exerciseIndex, setTypeOptions, setEditor, closeSetEditor } = useWorkoutSession()
  const updateSet = useWorkoutSessionStore(state => state.updateSet)
  const addCustomSetType = useCustomSetTypes(state => state.add)
  const removeCustomSetType = useCustomSetTypes(state => state.remove)
  const [isCreating, setIsCreating] = useState(false)
  const [customLabel, setCustomLabel] = useState("")
  const [customLabelError, setCustomLabelError] = useState<string>()

  const isVisible = setEditor?.mode === "type"
  const setIndex = exercise.sets.findIndex(workoutSet => workoutSet.id === setEditor?.setId)
  const workoutSet = isVisible ? exercise.sets[setIndex] : undefined
  const label = getSetLabels(exercise.sets, setTypeOptions)[setIndex]

  useEffect(() => {
    if (isVisible) return

    setIsCreating(false)
    setCustomLabel("")
    setCustomLabelError(undefined)
  }, [isVisible])

  const selectType = (typeId: string) => {
    if (workoutSet) {
      updateSet({ exerciseIndex, setId: workoutSet.id, patch: { typeId } })
    }

    closeSetEditor()
  }

  const createCustomSetType = () => {
    const trimmedLabel = customLabel.trim()

    if (trimmedLabel.length < CUSTOM_LABEL_MIN_LENGTH) {
      setCustomLabelError(`Use ao menos ${CUSTOM_LABEL_MIN_LENGTH} caracteres`)
      return
    }

    if (setTypeOptions.some(option => option.label.toLowerCase() === trimmedLabel.toLowerCase())) {
      setCustomLabelError("Já existe um tipo com esse nome")
      return
    }

    selectType(addCustomSetType(trimmedLabel).id)
  }

  const removeCustomType = (option: SetTypeOption) => {
    removeCustomSetType(option.id)

    if (workoutSet?.typeId === option.id) {
      updateSet({ exerciseIndex, setId: workoutSet.id, patch: { typeId: DEFAULT_SET_TYPE_ID } })
    }
  }

  const selectedId = workoutSet?.typeId ?? DEFAULT_SET_TYPE_ID

  return (
    <BottomSheet
      visible={!!workoutSet}
      onClose={closeSetEditor}
      title={label ? `Tipo da série ${label}` : "Tipo da série"}
      description={exercise.name}
    >
      <OptionGroup
        title="Preparação"
        description="Não contam como série válida no volume e na evolução"
        options={setTypeOptions.filter(option => !option.isWorkingSet)}
        selectedId={selectedId}
        onSelect={selectType}
        onRemove={removeCustomType}
      />

      <OptionGroup
        title="Séries válidas"
        description="Contam no volume e na evolução do exercício"
        options={setTypeOptions.filter(option => option.isWorkingSet)}
        selectedId={selectedId}
        onSelect={selectType}
        onRemove={removeCustomType}
      />

      {isCreating ? (
        <View style={[styles.createRow, { gap: spacing[2] }]}>
          <View style={styles.createInput}>
            <Input
              placeholder="Ex.: Rest-pause"
              accessibilityLabel="Nome do tipo de série"
              value={customLabel}
              onChangeText={text => {
                setCustomLabel(text)
                setCustomLabelError(undefined)
              }}
              error={customLabelError}
              maxLength={CUSTOM_SET_TYPE_LABEL_MAX_LENGTH}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={createCustomSetType}
            />
          </View>
          <Button label="Criar" size="sm" onPress={createCustomSetType} style={{ minHeight: sizes.input.height }} />
        </View>
      ) : (
        <Pressable
          onPress={() => setIsCreating(true)}
          accessibilityRole="button"
          accessibilityLabel="Criar tipo personalizado"
          style={({ pressed }) => [
            styles.createButton,
            {
              gap: spacing[2],
              minHeight: sizes.input.height,
              borderRadius: radii.field,
              borderColor: colors.addButton.border,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Plus size={sizes.icon.sm} color={colors.addButton.text} />
          <Text variant="label" color={colors.addButton.text}>
            Criar tipo personalizado
          </Text>
        </Pressable>
      )}
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  createRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  createInput: {
    flex: 1,
  },
  createButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderStyle: "dashed",
  },
})
