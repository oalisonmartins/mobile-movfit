import { useState } from "react"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { DrinkWater } from "@/components/common/DrinkWater"
import { UnitInput } from "@/components/common/Input"
import { MAX_CUSTOM_WATER_AMOUNT_IN_ML, MIN_CUSTOM_WATER_AMOUNT_IN_ML } from "@/constants/hydration"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { parseInteger } from "@/utils/numbers/parse-integer"

type Props = {
  isVisible: boolean
  onClose: () => void
  onSubmit: (amountInMl: number) => void
}

export const CustomAmountSheet = ({ isVisible, onClose, onSubmit }: Props) => {
  const [value, setValue] = useState("")
  const [error, setError] = useState<string>()

  const submit = () => {
    const ml = parseInteger(value)

    if (!ml || ml < MIN_CUSTOM_WATER_AMOUNT_IN_ML || ml > MAX_CUSTOM_WATER_AMOUNT_IN_ML) {
      setError(
        `Informe um valor entre ${formatNumber(MIN_CUSTOM_WATER_AMOUNT_IN_ML)} e ${formatMl(MAX_CUSTOM_WATER_AMOUNT_IN_ML)}`,
      )

      return
    }

    setValue("")
    setError(undefined)
    onSubmit(ml)
  }

  const drinkSuggestedAmount = (amountInMl: number) => {
    setValue(String(amountInMl))
  }

  return (
    <BottomSheet visible={isVisible} onClose={onClose} title="Outro valor" description="Quanto você bebeu agora?">
      <UnitInput
        label="Quantidade"
        unit="ml"
        keyboardType="number-pad"
        placeholder="350"
        value={value}
        onChangeText={setValue}
        error={error}
        autoFocus
        onSubmitEditing={submit}
      />

      <DrinkWater.Root>
        <DrinkWater.CustomSuggestions onSuggestionPress={drinkSuggestedAmount} />
      </DrinkWater.Root>

      <Button label="Registrar" onPress={submit} fullWidth />
    </BottomSheet>
  )
}
