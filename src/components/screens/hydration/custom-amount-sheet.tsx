import { useState } from "react"
import { AddHydration } from "@/components/shared/add-hydration"
import { BottomSheet } from "@/components/shared/bottom-sheet"
import { Button } from "@/components/shared/button"
import { UnitInput } from "@/components/shared/input"
import { CUSTOM_HYDRATION_AMOUNT_RANGE } from "@/constants/hydration"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatNumber } from "@/utils/numbers/format-number"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { formatVolume } from "@/utils/units/format-volume"

interface CustomAmountSheetProps {
  isVisible: boolean
  onClose: () => void
  onSubmit: (amount: number) => void
}

export const CustomAmountSheet = ({
  isVisible,
  onClose,
  onSubmit,
}: CustomAmountSheetProps) => {
  const [value, setValue] = useState("")
  const [error, setError] = useState<string>()
  const { unitSystem, units } = useUnitSystem()
  const isImperial = unitSystem === "IMPERIAL"

  const submit = () => {
    const amount = parseDecimal(value)
    const { min, max } = CUSTOM_HYDRATION_AMOUNT_RANGE[unitSystem]

    if (!Number.isFinite(amount) || amount < min || amount > max) {
      setError(
        `Informe um valor entre ${formatNumber(min, 1)} e ${formatVolume(max, unitSystem)}`,
      )

      return
    }

    setValue("")
    setError(undefined)
    onSubmit(isImperial ? amount : Math.round(amount))
  }

  const drinkSuggestedAmount = (amount: number) => {
    setValue(formatNumber(amount, 1))
  }

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title="Outro valor"
      description="Quanto você bebeu agora?"
    >
      <UnitInput
        label="Quantidade"
        unit={units.volume}
        keyboardType={isImperial ? "decimal-pad" : "number-pad"}
        placeholder={isImperial ? "12" : "350"}
        value={value}
        onChangeText={setValue}
        error={error}
        autoFocus
        onSubmitEditing={submit}
      />

      <AddHydration.Root>
        <AddHydration.CustomSuggestions
          onSuggestionPress={drinkSuggestedAmount}
        />
      </AddHydration.Root>

      <Button label="Registrar" onPress={submit} isFullWidth />
    </BottomSheet>
  )
}
