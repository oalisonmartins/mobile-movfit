import { Info } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { sizes, spacing } from "@/constants/theme"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/copies/screens/macro-target-suggestion"
import { Comparison } from "./Comparison"

export type SuggestionDetail = {
  key: string
  label: string
  value: string
}

type Props = {
  visible: boolean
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
  visible,
  reason,
  currentLabel,
  suggestedLabel,
  details,
  isAccepting,
  isKeeping,
  onAccept,
  onKeep,
  onClose,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const isBusy = isAccepting || isKeeping

  return (
    <BottomSheet
      visible={visible}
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
          loading={isAccepting}
          disabled={isBusy}
          onPress={onAccept}
          fullWidth
        />
        <Button
          label={MACRO_TARGET_SUGGESTION_COPY.keep}
          variant="ghost"
          loading={isKeeping}
          disabled={isBusy}
          onPress={onKeep}
          fullWidth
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
