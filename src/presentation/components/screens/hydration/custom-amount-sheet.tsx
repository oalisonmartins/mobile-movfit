import { useState } from "react"
import { CUSTOM_HYDRATION_AMOUNT_RANGE } from "@/constants/hydration"
import { AddHydration } from "@/presentation/components/shared/add-hydration"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { UnitInput } from "@/presentation/components/shared/input"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { formatNumber } from "@/utils/numbers/format-number"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { formatVolume } from "@/utils/units/format-volume"

interface CustomAmountSheetProps {
  isVisible: boolean
  onClose: () => void
  onSubmit: (amount: number) => void
  title?: string
  description?: string
  submitLabel?: string
  initialValue?: string
}

export const CustomAmountSheet = ({
  isVisible,
  onClose,
  onSubmit,
  title = "Outro valor",
  description = "Quanto você bebeu agora?",
  submitLabel = "Registrar",
  initialValue = "",
}: CustomAmountSheetProps) => {
  const [value, setValue] = useState(initialValue)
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
