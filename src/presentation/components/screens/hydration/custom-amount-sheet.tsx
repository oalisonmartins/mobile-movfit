import { useState } from "react"
import { CUSTOM_HYDRATION_AMOUNT_RANGE } from "@/application/adapters/hydration"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { AddHydration } from "@/presentation/components/add-hydration"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { UnitInput } from "@/shared/components/input"
import { parseDecimal } from "@/shared/helpers/parse-decimal"

interface CustomAmountSheetProps {
  isVisible: boolean
  onClose: () => void
  onSubmit: (amount: number) => void
  title?: string
  description?: string
  submitLabel?: string
  initialValue?: string
}

export function CustomAmountSheet({
  isVisible,
  onClose,
  onSubmit,
  title = "Outro valor",
  description = "Quanto você bebeu agora?",
  submitLabel = "Registrar",
  initialValue = "",
}: CustomAmountSheetProps) {
  const [value, setValue] = useState(initialValue)
  const [error, setError] = useState<string>()
  const { unitSystem, units } = useUnitSystem()
  const isImperial = unitSystem === "IMPERIAL"

  function submit() {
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

  function drinkSuggestedAmount(amount: number) {
    setValue(formatNumber(amount, 1))
  }

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={title}
      description={description}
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

      <Button label={submitLabel} onPress={submit} isFullWidth />
    </BottomSheet>
  )
}
