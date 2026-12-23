import { GlassWater } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { SwitchSettingsRow } from "@/shared/components/settings/switch-settings-row"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

const { settingsSheet: COPY } = HYDRATION_COPY

interface HydrationSettingsSheetProps {
  isVisible: boolean
  targetLabel: string
  isReminderEnabled: boolean
  onClose: () => void
  onReminderChange: (isEnabled: boolean) => void
  onAdjustGoals: () => void
}

export function HydrationSettingsSheet({
  isVisible,
  targetLabel,
  isReminderEnabled,
  onClose,
  onReminderChange,
  onAdjustGoals,
}: HydrationSettingsSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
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

      <SwitchSettingsRow
        isFirst
        icon={GlassWater}
        tone="info"
        label={COPY.reminderLabel}
        description={COPY.reminderDescription}
        isEnabled={isReminderEnabled}
        onValueChange={onReminderChange}
      />

      <Button
        label={COPY.adjustGoals}
        variant="outline"
        isFullWidth
        onPress={onAdjustGoals}
      />
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  target: {
    gap: spacing[1],
  },
})
