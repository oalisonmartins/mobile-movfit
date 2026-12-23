import { formatVolume } from "@/application/helpers/units/format-volume"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { CUSTOM_HYDRATION_SUGGESTIONS } from "@/presentation/constants/hydration"
import { HydrationButton } from "@/shared/components/hydration-button"

interface CustomSuggestionsProps {
  onSuggestionPress: (amount: number) => void
}

export function CustomSuggestions({
  onSuggestionPress,
}: CustomSuggestionsProps) {
  const { unitSystem } = useUnitSystem()

  return CUSTOM_HYDRATION_SUGGESTIONS[unitSystem].map(amount => {
    return (
      <HydrationButton
        key={amount}
        label={formatVolume(amount, unitSystem)}
        accessibilityLabel={`Preencher ${formatVolume(amount, unitSystem)}`}
        onPress={() => {
          onSuggestionPress(amount)
        }}
      />
    )
  })
}
