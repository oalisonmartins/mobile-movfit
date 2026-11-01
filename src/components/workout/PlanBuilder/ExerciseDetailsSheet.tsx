import { Plus, Trash2 } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { Field, Input } from "@/components/Input"
import { Text } from "@/components/Text"
import { CUSTOM_SET_TYPE_LABEL_MAX_LENGTH, DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { useTheme } from "@/contexts/theme"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useCustomSetTypes } from "@/stores/custom-set-types"
import type { ExerciseDraft } from "@/types/workout-draft"
import { ChoiceChip } from "./ChoiceChip"

const NOTES_MAX_LENGTH = 280
const CUSTOM_LABEL_MIN_LENGTH = 2

interface ExerciseDetailsSheetProps {
  exercise: ExerciseDraft | undefined
  onClose: () => void
  onSave: (patch: Partial<ExerciseDraft>) => void
  onRemove: () => void
}

export const ExerciseDetailsSheet = ({ exercise, onClose, onSave, onRemove }: ExerciseDetailsSheetProps) => {
  const { colors, radii, spacing, sizes } = useTheme()
  const setTypeOptions = useSetTypeOptions()
  const addCustomSetType = useCustomSetTypes(state => state.add)
  const removeCustomSetType = useCustomSetTypes(state => state.remove)

  const [setTypeId, setSetTypeId] = useState<string>(DEFAULT_SET_TYPE_ID)
  const [notes, setNotes] = useState("")
  const [isCreating, setIsCreating] = useState(false)
  const [customLabel, setCustomLabel] = useState("")
  const [customLabelError, setCustomLabelError] = useState<string>()

  useEffect(() => {
    if (!exercise) {
      setIsCreating(false)
      setCustomLabel("")
      setCustomLabelError(undefined)
      return
    }

    setSetTypeId(exercise.setTypeId ?? DEFAULT_SET_TYPE_ID)
    setNotes(exercise.notes ?? "")
  }, [exercise])

  const selectedOption =
    setTypeOptions.find(option => option.id === setTypeId) ??
    setTypeOptions.find(option => option.id === DEFAULT_SET_TYPE_ID)

  const createCustomSetType = () => {
    const label = customLabel.trim()

    if (label.length < CUSTOM_LABEL_MIN_LENGTH) {
      setCustomLabelError(`Use ao menos ${CUSTOM_LABEL_MIN_LENGTH} caracteres`)
      return
    }

    if (setTypeOptions.some(option => option.label.toLowerCase() === label.toLowerCase())) {
      setCustomLabelError("Já existe um tipo com esse nome")
      return
    }

    const created = addCustomSetType(label)

    setSetTypeId(created.id)
    setIsCreating(false)
    setCustomLabel("")
    setCustomLabelError(undefined)
  }

  const deleteSelectedCustomSetType = () => {
    if (!selectedOption?.isCustom) {
      return
    }

    removeCustomSetType(selectedOption.id)
    setSetTypeId(DEFAULT_SET_TYPE_ID)
  }

  const save = () => {
    onSave({ setTypeId, notes: notes.trim() || undefined })
    onClose()
  }

  return (
    <BottomSheet
      visible={!!exercise}
      onClose={onClose}
      title={exercise?.name ?? "Exercício"}
      description="Ajustes avançados deste exercício"
    >
      <Field label="Tipo de série">
        <View style={{ gap: spacing[2] }}>
          <View style={[styles.chips, { gap: spacing[1.5] }]} accessibilityRole="radiogroup">
            {setTypeOptions.map(option => (
              <ChoiceChip
                key={option.id}
                label={option.label}
                isSelected={setTypeId === option.id}
                onPress={() => setSetTypeId(option.id)}
              />
            ))}

            {!isCreating && (
              <Pressable
                onPress={() => setIsCreating(true)}
                accessibilityRole="button"
                accessibilityLabel="Criar tipo de série"
                style={({ pressed }) => [
                  styles.newChip,
                  {
                    gap: spacing[1],
                    paddingHorizontal: spacing[3],
                    borderRadius: radii.full,
                    borderColor: colors.addButton.border,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <Plus size={sizes.icon.xs} color={colors.addButton.text} />
                <Text variant="label" color={colors.addButton.text}>
                  Novo tipo
                </Text>
              </Pressable>
            )}
          </View>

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
              <Button label="Criar" size="sm" onPress={createCustomSetType} style={styles.createButton} />
            </View>
          ) : (
            <View style={[styles.descriptionRow, { gap: spacing[2] }]}>
              <Text variant="caption" tone="muted" style={styles.description}>
                {selectedOption?.description}
              </Text>
              {selectedOption?.isCustom && (
                <Pressable
                  onPress={deleteSelectedCustomSetType}
                  accessibilityRole="button"
                  accessibilityLabel={`Excluir tipo ${selectedOption.label}`}
                  hitSlop={spacing[2]}
                  style={[styles.deleteLink, { gap: spacing[1] }]}
                >
                  <Trash2 size={sizes.icon.xs} color={colors.text.danger} />
                  <Text variant="captionStrong" tone="danger">
                    Excluir tipo
                  </Text>
                </Pressable>
              )}
            </View>
          )}
        </View>
      </Field>

      <Input
        label="Observações"
        placeholder="Ex.: segurar 2 s na descida, pegada fechada"
        multiline
        value={notes}
        onChangeText={setNotes}
        maxLength={NOTES_MAX_LENGTH}
        hint={`${notes.length}/${NOTES_MAX_LENGTH}`}
      />

      <View style={{ gap: spacing[2] }}>
        <Button label="Salvar ajustes" onPress={save} fullWidth />
        <Button
          label="Remover exercício"
          icon={Trash2}
          variant="ghost"
          onPress={() => {
            onRemove()
            onClose()
          }}
          fullWidth
        />
      </View>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  newChip: {
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderStyle: "dashed",
  },
  createRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  createInput: {
    flex: 1,
  },
  createButton: {
    minHeight: 48,
  },
  descriptionRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  description: {
    flex: 1,
  },
  deleteLink: {
    flexDirection: "row",
    alignItems: "center",
  },
})
