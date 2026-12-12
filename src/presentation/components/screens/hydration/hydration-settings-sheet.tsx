import { GlassWater } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { Settings } from "@/presentation/components/shared/settings"
import { Text } from "@/presentation/components/shared/text"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"

const { settingsSheet: COPY } = HYDRATION_COPY

interface HydrationSettingsSheetProps {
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
}: HydrationSettingsSheetProps) => (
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

    <Settings.SwitchRow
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

const styles = StyleSheet.create({
  target: {
    gap: spacing[1],
  },
})
