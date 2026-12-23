import { ChevronLeft, ChevronRight } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"
import { IconButton } from "@/shared/components/button"
import { Text } from "@/shared/components/text"

interface WeekNavigatorProps {
  rangeLabel: string
  canGoToNextWeek: boolean
  onPreviousWeek: () => void
  onNextWeek: () => void
}

export function WeekNavigator({
  rangeLabel,
  canGoToNextWeek,
  onPreviousWeek,
  onNextWeek,
}: WeekNavigatorProps) {
  return (
    <View style={styles.container}>
      <IconButton
        icon={ChevronLeft}
        tone="track"
        accessibilityLabel={WEEKLY_SUMMARY_COPY.previousWeek}
        onPress={onPreviousWeek}
      />

      <Text variant="bodyStrong" tone="secondary" accessibilityRole="header">
        {rangeLabel}
      </Text>

      <View style={!canGoToNextWeek && styles.disabled}>
        <IconButton
          icon={ChevronRight}
          tone="track"
          accessibilityLabel={WEEKLY_SUMMARY_COPY.nextWeek}
          onPress={canGoToNextWeek ? onNextWeek : undefined}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  disabled: {
    opacity: 0.4,
  },
})
