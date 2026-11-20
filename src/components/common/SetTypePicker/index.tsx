import { Plus } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Button } from "@/components/common/Button"
import { Input } from "@/components/common/Input"
import { Text } from "@/components/common/Text"
import { CUSTOM_SET_TYPE_LABEL_MAX_LENGTH } from "@/constants/set-types"
import { useCreateWorkoutSetType } from "@/hooks/mutations/workout/use-create-workout-set-type"
import { useDeleteWorkoutSetType } from "@/hooks/mutations/workout/use-delete-workout-set-type"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import type { SetTypeCategory, SetTypeOption } from "@/types/set-type"
import { SetTypeOptionRow } from "./OptionRow"

const CUSTOM_LABEL_MIN_LENGTH = 2
const CREATE_ICON_WIDTH = 28

const CATEGORY_ORDER: SetTypeCategory[] = [
  "preparation",
  "working",
  "technique",
]

type Props = {
  isVisible: boolean
  selectedId: string
  onSelect: (typeId: string) => void
  onRemoveCustom: (option: SetTypeOption) => void
}

export const SetTypePicker = ({
  isVisible,
  selectedId,
  onSelect,
  onRemoveCustom,
}: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const setTypeOptions = useSetTypeOptions()
  const createWorkoutSetType = useCreateWorkoutSetType()
  const deleteWorkoutSetType = useDeleteWorkoutSetType()
  const [isCreating, setIsCreating] = useState(false)
  const [customLabel, setCustomLabel] = useState("")
  const [customLabelError, setCustomLabelError] = useState<string>()

  useEffect(() => {
    if (isVisible) return

    setIsCreating(false)
    setCustomLabel("")
    setCustomLabelError(undefined)
  }, [isVisible])

  const createCustomSetType = () => {
    const trimmedLabel = customLabel.trim()

    if (trimmedLabel.length < CUSTOM_LABEL_MIN_LENGTH) {
      setCustomLabelError(`Use ao menos ${CUSTOM_LABEL_MIN_LENGTH} caracteres`)
      return
    }

    if (
      setTypeOptions.some(
        option => option.label.toLowerCase() === trimmedLabel.toLowerCase(),
      )
    ) {
      setCustomLabelError("Já existe um tipo com esse nome")
      return
    }

    createWorkoutSetType.mutate(
      { name: trimmedLabel },
      {
        onSuccess: workoutSetType => onSelect(workoutSetType.id),
        onError: error => setCustomLabelError(error.message),
      },
    )
  }

  const removeCustomType = (option: SetTypeOption) => {
    deleteWorkoutSetType.mutate(option.id, {
      onSuccess: () => onRemoveCustom(option),
      onError: error => toast.error(error.message),
    })
  }

  return (
    <>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Tipos de série"
        style={{ gap: spacing[3] }}
      >
        {CATEGORY_ORDER.map(category => (
          <View key={category} style={{ gap: spacing[1] }}>
            {setTypeOptions
              .filter(option => option.category === category)
              .map(option => (
                <SetTypeOptionRow
                  key={option.id}
                  option={option}
                  isSelected={selectedId === option.id}
                  onSelect={() => onSelect(option.id)}
                  onRemove={
                    option.isCustom ? () => removeCustomType(option) : undefined
                  }
                />
              ))}
          </View>
        ))}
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
          <Button
            label="Criar"
            size="sm"
            loading={createWorkoutSetType.isPending}
            onPress={createCustomSetType}
            style={{ minHeight: sizes.input.height }}
          />
        </View>
      ) : (
        <Pressable
          onPress={() => setIsCreating(true)}
          accessibilityRole="button"
          accessibilityLabel="Criar tipo personalizado"
          style={({ pressed }) => [
            styles.createButton,
            {
              gap: spacing[3],
              minHeight: sizes.minTouch,
              paddingHorizontal: spacing[3],
              borderRadius: radii.control,
              backgroundColor: pressed
                ? colors.panel.link.pressed
                : "transparent",
            },
          ]}
        >
          <View style={styles.createIcon}>
            <Plus
              size={sizes.icon.sm}
              color={colors.addButton.text}
              strokeWidth={2.4}
            />
          </View>
          <Text variant="label" color={colors.addButton.text}>
            Criar tipo personalizado
          </Text>
        </Pressable>
      )}
    </>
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
  },
  createIcon: {
    width: CREATE_ICON_WIDTH,
    alignItems: "center",
  },
})
