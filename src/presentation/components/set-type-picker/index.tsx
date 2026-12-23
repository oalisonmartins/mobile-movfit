import { Plus } from "lucide-react-native"
import { useEffect, useState } from "react"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { useCreateWorkoutSetType } from "@/application/hooks/data/workout/use-create-workout-set-type"
import { useDeleteWorkoutSetType } from "@/application/hooks/data/workout/use-delete-workout-set-type"
import { SET_TYPE_CATEGORY_LABELS } from "@/presentation/constants/labels"
import {
  CATEGORY_ORDER,
  CREATE_ICON_WIDTH,
  CUSTOM_LABEL_MIN_LENGTH,
  GROUP_RADIUS,
} from "@/presentation/constants/set-type-picker"
import { CUSTOM_SET_TYPE_LABEL_MAX_LENGTH } from "@/presentation/constants/set-types"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { Button } from "@/shared/components/button"
import { Input } from "@/shared/components/input"
import { Text } from "@/shared/components/text"
import type { SetTypeOption } from "@/shared/contracts/workout"
import { toast } from "@/shared/lib/toast"
import { fonts, sizes, spacing } from "@/shared/theme"
import { SetTypeOptionRow } from "./option-row"

interface SetTypePickerProps {
  isVisible: boolean
  selectedId: string
  onSelect: (typeId: string) => void
  onRemoveCustom: (option: SetTypeOption) => void
}

export function SetTypePicker({
  isVisible,
  selectedId,
  onSelect,
  onRemoveCustom,
}: SetTypePickerProps) {
  const {
    theme: { colors, motion, sizes },
  } = useUnistyles()
  const setTypeOptions = useSetTypeOptions()
  const createWorkoutSetType = useCreateWorkoutSetType()
  const deleteWorkoutSetType = useDeleteWorkoutSetType()
  const [isCreating, setIsCreating] = useState(false)
  const [customLabel, setCustomLabel] = useState("")
  const [customLabelError, setCustomLabelError] = useState<string>()

  useEffect(() => {
    if (isVisible) {
      return
    }

    setIsCreating(false)
    setCustomLabel("")
    setCustomLabelError(undefined)
  }, [isVisible])

  function createCustomSetType() {
    const trimmedLabel = customLabel.trim()

    if (trimmedLabel.length < CUSTOM_LABEL_MIN_LENGTH) {
      setCustomLabelError(`Use ao menos ${CUSTOM_LABEL_MIN_LENGTH} caracteres`)
      return
    }

    if (
      setTypeOptions.some(option => {
        return option.label.toLowerCase() === trimmedLabel.toLowerCase()
      })
    ) {
      setCustomLabelError("Já existe um tipo com esse nome")
      return
    }

    createWorkoutSetType.mutate(
      { name: trimmedLabel },
      {
        onSuccess: workoutSetType => {
          onSelect(workoutSetType.id)
        },
        onError: error => {
          setCustomLabelError(error.message)
        },
      },
    )
  }

  function removeCustomType(option: SetTypeOption) {
    deleteWorkoutSetType.mutate(option.id, {
      onSuccess: () => {
        onRemoveCustom(option)
      },
      onError: error => {
        return toast.error(error.message)
      },
    })
  }

  return (
    <>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Tipos de série"
        style={{ gap: spacing[3] }}
      >
        {CATEGORY_ORDER.map(category => {
          const options = setTypeOptions.filter(option => {
            return option.category === category
          })

          if (options.length === 0) {
            return null
          }

          return (
            <View key={category} style={{ gap: spacing[1] }}>
              <Text variant="caption" tone="muted" style={styles.groupTitle}>
                {SET_TYPE_CATEGORY_LABELS[category]}
              </Text>

              <View style={styles.group}>
                {options.map((option, optionIndex) => {
                  return (
                    <SetTypeOptionRow
                      key={option.id}
                      option={option}
                      isSelected={selectedId === option.id}
                      isFirst={optionIndex === 0}
                      onSelect={() => {
                        onSelect(option.id)
                      }}
                      onRemove={
                        option.isCustom
                          ? () => {
                              removeCustomType(option)
                            }
                          : undefined
                      }
                    />
                  )
                })}
              </View>
            </View>
          )
        })}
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
            isLoading={createWorkoutSetType.isPending}
            onPress={createCustomSetType}
            style={{ minHeight: sizes.input.height }}
          />
        </View>
      ) : (
        <Pressable
          onPress={() => {
            setIsCreating(true)
          }}
          accessibilityRole="button"
          accessibilityLabel="Criar tipo personalizado"
          style={({ pressed }) => {
            return [
              styles.createButton,
              {
                gap: spacing[3],
                paddingHorizontal: spacing[1.5],
                opacity: pressed ? motion.pressedOpacity : 1,
              },
            ]
          }}
        >
          <View style={styles.createIcon}>
            <Plus
              size={sizes.icon.sm}
              color={colors.workout.run.setType.action}
              strokeWidth={2.4}
            />
          </View>

          <Text variant="bodyStrong" color={colors.workout.run.setType.action}>
            Criar tipo personalizado
          </Text>
        </Pressable>
      )}
    </>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    groupTitle: {
      paddingHorizontal: spacing[1],
      fontFamily: fonts.bold,
    },
    group: {
      borderRadius: GROUP_RADIUS,
      paddingVertical: spacing[0.5],
      paddingHorizontal: spacing[1.5],
      backgroundColor: theme.colors.workout.run.setType.groupBackground,
    },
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
      minHeight: sizes.button.default,
    },
    createIcon: {
      width: CREATE_ICON_WIDTH,
      alignItems: "center",
    },
  }
})
