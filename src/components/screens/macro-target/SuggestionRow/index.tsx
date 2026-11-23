import { Sparkles } from "lucide-react-native"
import { Settings } from "@/components/common/Settings"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/copies/screens/macro-target-suggestion"

type Props = {
  onPress: () => void
}

export const SuggestionRow = ({ onPress }: Props) => (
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
