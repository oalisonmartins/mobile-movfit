import { Sparkles } from "lucide-react-native"
import { Settings } from "@/presentation/components/shared/settings"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/presentation/copies/screens/macro-target-suggestion"

interface SuggestionRowProps {
  onPress: () => void
}

export const SuggestionRow = ({ onPress }: SuggestionRowProps) => (
  <Settings.Section>
    <Settings.Row
      isFirst
      icon={Sparkles}
      iconStyle="tile"
      tone="brand"
      label={MACRO_TARGET_SUGGESTION_COPY.rowTitle}
      description={MACRO_TARGET_SUGGESTION_COPY.rowDescription}
      onPress={onPress}
    />
  </Settings.Section>
)
