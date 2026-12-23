import { Sparkles } from "lucide-react-native"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/presentation/copies/screens/macro-target-suggestion"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"

interface SuggestionRowProps {
  onPress: () => void
}

export function SuggestionRow({ onPress }: SuggestionRowProps) {
  return (
    <SettingsSection>
      <SettingsRow
        isFirst
        icon={Sparkles}
        iconStyle="tile"
        tone="brand"
        label={MACRO_TARGET_SUGGESTION_COPY.rowTitle}
        description={MACRO_TARGET_SUGGESTION_COPY.rowDescription}
        onPress={onPress}
      />
    </SettingsSection>
  )
}
