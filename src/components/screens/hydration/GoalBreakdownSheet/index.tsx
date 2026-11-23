import { type LucideIcon, Sun } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import type { ToneName } from "@/constants/theme"
import { spacing } from "@/constants/theme"
import { CLIMATE_COPY } from "@/copies/screens/climate"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

export type GoalBreakdownItem = {
  key: string
  icon: LucideIcon
  tone: ToneName
  label: string
  description: string
  value: string
}

type Props = {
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
}: Props) => (
  <BottomSheet
    visible={isVisible}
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
        value={climate.isEnabled}
        onValueChange={climate.onChange}
      />
    </Settings.Section>
    {hasClimate ? (
      <View style={styles.attribution}>
        <Text variant="micro" tone="muted">
          {HYDRATION_COPY.breakdown.attribution}
        </Text>
      </View>
    ) : null}
  </BottomSheet>
)

const styles = StyleSheet.create({
  attribution: {
    paddingHorizontal: spacing[1],
  },
})
