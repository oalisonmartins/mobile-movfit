import { Info } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"
import { SuggestionDetail } from "@/domain/types/macro-target"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { Settings } from "@/presentation/components/shared/settings"
import { Text } from "@/presentation/components/shared/text"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/presentation/copies/screens/macro-target-suggestion"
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

export const SuggestionSheet = ({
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
}: SuggestionSheetProps) => {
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

      <Settings.Section>
        {details.map((detail, index) => (
          <Settings.Row
            key={detail.key}
            isFirst={index === 0}
            label={detail.label}
            value={detail.value}
          />
        ))}
      </Settings.Section>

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

const styles = StyleSheet.create({
  note: {
    flexDirection: "row",
    gap: spacing[2],
  },
  noteText: {
    flex: 1,
  },
  actions: {
    gap: spacing[2],
  },
})
