import { GlassWater } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

const { settingsSheet: COPY } = HYDRATION_COPY

type Props = {
  isVisible: boolean
  targetLabel: string
  isReminderEnabled: boolean
  onClose: () => void
  onReminderChange: (isEnabled: boolean) => void
  onAdjustGoals: () => void
}

export const HydrationSettingsSheet = ({
  isVisible,
  targetLabel,
  isReminderEnabled,
  onClose,
  onReminderChange,
  onAdjustGoals,
}: Props) => (
  <BottomSheet
    visible={isVisible}
    onClose={onClose}
    title={COPY.title}
    description={COPY.description}
  >
    <View style={styles.target}>
      <Text variant="label" tone="muted">
        {COPY.targetLabel}
      </Text>
      <Text variant="value">{targetLabel}</Text>
      <Text variant="caption" tone="muted">
        {COPY.targetHint}
      </Text>
    </View>
    <Settings.SwitchRow
      isFirst
      icon={GlassWater}
      tone="info"
      label={COPY.reminderLabel}
      description={COPY.reminderDescription}
      value={isReminderEnabled}
      onValueChange={onReminderChange}
    />
    <Button
      label={COPY.adjustGoals}
      variant="outline"
      fullWidth
      onPress={onAdjustGoals}
    />
  </BottomSheet>
)

const styles = StyleSheet.create({
  target: {
    gap: spacing[1],
  },
})
