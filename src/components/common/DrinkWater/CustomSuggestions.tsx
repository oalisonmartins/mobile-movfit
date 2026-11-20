import { WaterButton } from "@/components/common/WaterButton"
import { CUSTOM_WATER_SUGGESTIONS } from "@/constants/hydration"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatVolume } from "@/utils/units/format-volume"

type Props = {
  onSuggestionPress: (amount: number) => void
}

export const CustomSuggestions = ({ onSuggestionPress }: Props) => {
  const { unitSystem } = useUnitSystem()

  return CUSTOM_WATER_SUGGESTIONS[unitSystem].map(amount => (
    <WaterButton
      key={amount}
      label={formatVolume(amount, unitSystem)}
      accessibilityLabel={`Preencher ${formatVolume(amount, unitSystem)}`}
      onPress={() => onSuggestionPress(amount)}
    />
  ))
}
