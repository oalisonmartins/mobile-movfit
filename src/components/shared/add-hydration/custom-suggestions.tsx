import { HydrationButton } from "@/components/shared/hydration-button"
import { CUSTOM_HYDRATION_SUGGESTIONS } from "@/constants/hydration"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatVolume } from "@/utils/units/format-volume"

interface CustomSuggestionsProps {
  onSuggestionPress: (amount: number) => void
}

export const CustomSuggestions = ({
  onSuggestionPress,
}: CustomSuggestionsProps) => {
  const { unitSystem } = useUnitSystem()

  return CUSTOM_HYDRATION_SUGGESTIONS[unitSystem].map(amount => (
    <HydrationButton
      key={amount}
      label={formatVolume(amount, unitSystem)}
      accessibilityLabel={`Preencher ${formatVolume(amount, unitSystem)}`}
      onPress={() => onSuggestionPress(amount)}
    />
  ))
}
