import { Info } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/presentation/copies/screens/macro-target-suggestion"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { Text } from "@/shared/components/text"
import { SuggestionDetail } from "@/shared/contracts/macro-target"
import { sizes } from "@/shared/theme"
import { Comparison } from "./comparison"

interface SuggestionSheetProps {
  isVisible: boolean
  reason: string
  currentLabel: string
  suggestedLabel: string
  details: SuggestionDetail[]
  isAccepting: boolean
  isKeeping: boolean
  onAccept: () => void
  onKeep: () => void
  onClose: () => void
}

export function SuggestionSheet({
  isVisible,
  reason,
  currentLabel,
  suggestedLabel,
  details,
  isAccepting,
  isKeeping,
  onAccept,
  onKeep,
  onClose,
}: SuggestionSheetProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  const isBusy = isAccepting || isKeeping

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={MACRO_TARGET_SUGGESTION_COPY.title}
      description={reason}
    >
      <Comparison currentLabel={currentLabel} suggestedLabel={suggestedLabel} />

      <SettingsSection>
        {details.map((detail, index) => {
          return (
            <SettingsRow
              key={detail.key}
              isFirst={index === 0}
              label={detail.label}
              value={detail.value}
            />
          )
        })}
      </SettingsSection>

      <View style={styles.note}>
        <Info size={sizes.icon.sm} color={colors.text.muted} />

        <Text variant="caption" tone="muted" style={styles.noteText}>
          {MACRO_TARGET_SUGGESTION_COPY.note}
        </Text>
      </View>

      <View style={styles.actions}>
        <Button
          label={MACRO_TARGET_SUGGESTION_COPY.accept}
          size="lg"
          isLoading={isAccepting}
          isDisabled={isBusy}
          onPress={onAccept}
          isFullWidth
        />

        <Button
          label={MACRO_TARGET_SUGGESTION_COPY.keep}
          variant="ghost"
          isLoading={isKeeping}
          isDisabled={isBusy}
          onPress={onKeep}
          isFullWidth
        />
      </View>
    </BottomSheet>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    note: {
      flexDirection: "row",
      gap: theme.spacing[2],
    },
    noteText: {
      flex: 1,
    },
    actions: {
      gap: theme.spacing[2],
    },
  }
})
