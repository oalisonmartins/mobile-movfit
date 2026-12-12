import { Sun } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { GoalBreakdownItem } from "@/domain/types/hydration-goal-breakdown"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Settings } from "@/presentation/components/shared/settings"
import { Text } from "@/presentation/components/shared/text"
import { CLIMATE_COPY } from "@/presentation/copies/screens/climate"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"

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

export const GoalBreakdownSheet = ({
  isVisible,
  items,
  hasClimate,
  climate,
  onClose,
}: GoalBreakdownSheetProps) => (
  <BottomSheet
    isVisible={isVisible}
    onClose={onClose}
    title={HYDRATION_COPY.breakdown.title}
    description={HYDRATION_COPY.breakdown.description}
  >
    <Settings.Section>
      {items.map((item, index) => (
        <Settings.Row
          key={item.key}
          isFirst={index === 0}
          icon={item.icon}
          tone={item.tone}
          label={item.label}
          description={item.description}
          value={item.value}
        />
      ))}
    </Settings.Section>

    <Settings.Section>
      <Settings.SwitchRow
        isFirst
        icon={Sun}
        tone="warning"
        label={CLIMATE_COPY.label}
        description={CLIMATE_COPY.description}
        isEnabled={climate.isEnabled}
        onValueChange={climate.onChange}
      />
    </Settings.Section>

    {hasClimate && (
      <View style={styles.attribution}>
        <Text variant="micro" tone="muted">
          {HYDRATION_COPY.breakdown.attribution}
        </Text>
      </View>
    )}
  </BottomSheet>
)

const styles = StyleSheet.create({
  attribution: {
    paddingHorizontal: spacing[1],
  },
})
