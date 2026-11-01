import { CUSTOM_WATER_SUGGESTIONS_IN_ML } from "@/constants/hydration"
import { formatMl } from "@/utils/numbers/format-ml"
import { WaterButton } from "../WaterButton"

type Props = {
  onSuggestionPress: (amountInMl: number) => void
}

export const CustomSuggestions = ({ onSuggestionPress }: Props) => {
  return CUSTOM_WATER_SUGGESTIONS_IN_ML.map(amountInMl => (
    <WaterButton
      key={amountInMl}
      label={formatMl(amountInMl)}
      accessibilityLabel={`Preencher ${formatMl(amountInMl)}`}
      onPress={() => onSuggestionPress(amountInMl)}
    />
  ))
}
