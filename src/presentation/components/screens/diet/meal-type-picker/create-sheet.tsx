import { useEffect, useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  CUSTOM_MEAL_TYPE_NAME_MAX_LENGTH,
  CUSTOM_MEAL_TYPE_NAME_MIN_LENGTH,
} from "@/application/adapters/diet"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { Input } from "@/shared/components/input"
import type { MealTypeOption } from "@/shared/contracts/diet"
import { isValidClock } from "@/shared/helpers/dates/is-valid-clock"
import { maskClock } from "@/shared/helpers/masks/mask-clock"

interface CreateSheetInput {
  name: string
  defaultTime: string
}

interface CreateSheetProps {
  isVisible: boolean
  options: MealTypeOption[]
  onClose: () => void
  onCreate: (input: CreateSheetInput) => void
}

interface CreateSheetErrors {
  name?: string
  time?: string
}

export function CreateSheet({
  isVisible,
  options,
  onClose,
  onCreate,
}: CreateSheetProps) {
  const {
    theme: { spacing },
  } = useUnistyles()
  const [name, setName] = useState("")
  const [time, setTime] = useState("")
  const [errors, setErrors] = useState<CreateSheetErrors>({})

  useEffect(() => {
    if (isVisible) {
      return
    }

    setName("")
    setTime("")
    setErrors({})
  }, [isVisible])

  function submit() {
    const trimmedName = name.trim()
    const nextErrors: CreateSheetErrors = {
      name:
        trimmedName.length < CUSTOM_MEAL_TYPE_NAME_MIN_LENGTH
          ? `Use ao menos ${CUSTOM_MEAL_TYPE_NAME_MIN_LENGTH} caracteres`
          : options.some(option => {
                return option.name.toLowerCase() === trimmedName.toLowerCase()
              })
            ? "Já existe uma refeição com esse nome"
            : undefined,
      time: isValidClock(time) ? undefined : "Horário inválido",
    }

    setErrors(nextErrors)

    if (nextErrors.name || nextErrors.time) {
      return
    }

    onCreate({ name: trimmedName, defaultTime: time })
  }

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title="Nova refeição"
      description="Ela fica salva para as próximas dietas"
    >
      <View style={{ flexDirection: "row", gap: spacing[3] }}>
        <View style={{ flex: 3 }}>
          <Input
            label="Nome"
            placeholder="Ex.: Lanche noturno"
            value={name}
            onChangeText={setName}
            error={errors.name}
            maxLength={CUSTOM_MEAL_TYPE_NAME_MAX_LENGTH}
            autoFocus
          />
        </View>

        <View style={{ flex: 2 }}>
          <Input
            label="Horário"
            placeholder="21:00"
            keyboardType="number-pad"
            value={time}
            onChangeText={text => {
              setTime(maskClock(text))
            }}
            error={errors.time}
            maxLength={5}
          />
        </View>
      </View>

      <Button label="Criar refeição" onPress={submit} isFullWidth />
    </BottomSheet>
  )
}
