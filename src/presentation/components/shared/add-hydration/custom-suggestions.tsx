import { CUSTOM_HYDRATION_SUGGESTIONS } from "@/constants/hydration"
import { HydrationButton } from "@/presentation/components/shared/hydration-button"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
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
