import { Sun } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { CLIMATE_COPY } from "@/presentation/copies/screens/climate"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { GoalBreakdownItem } from "@/presentation/types/goal-breakdown-item"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { SettingsRow } from "@/shared/components/settings/settings-row"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { SwitchSettingsRow } from "@/shared/components/settings/switch-settings-row"
import { Text } from "@/shared/components/text"

interface GoalBreakdownSheetProps {
  isVisible: boolean
  items: GoalBreakdownItem[]
  hasClimate: boolean
  climate: {
    isEnabled: boolean
    onChange: (isEnabled: boolean) => void
  }
  onClose: () => void
}

export function GoalBreakdownSheet({
  isVisible,
  items,
  hasClimate,
  climate,
  onClose,
}: GoalBreakdownSheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={HYDRATION_COPY.breakdown.title}
      description={HYDRATION_COPY.breakdown.description}
    >
      <SettingsSection>
        {items.map((item, index) => {
          return (
            <SettingsRow
              key={item.key}
              isFirst={index === 0}
              icon={item.icon}
              tone={item.tone}
              label={item.label}
              description={item.description}
              value={item.value}
            />
          )
        })}
      </SettingsSection>

      <SettingsSection>
        <SwitchSettingsRow
          isFirst
          icon={Sun}
          tone="warning"
          label={CLIMATE_COPY.label}
          description={CLIMATE_COPY.description}
          isEnabled={climate.isEnabled}
          onValueChange={climate.onChange}
        />
      </SettingsSection>

      {hasClimate && (
        <View style={styles.attribution}>
          <Text variant="micro" tone="muted">
            {HYDRATION_COPY.breakdown.attribution}
          </Text>
        </View>
      )}
    </BottomSheet>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    attribution: {
      paddingHorizontal: theme.spacing[1],
    },
  }
})
