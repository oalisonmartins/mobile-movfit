import { ChevronLeft, ChevronRight } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { IconButton } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"
import { WEEKLY_SUMMARY_COPY } from "@/presentation/copies/screens/weekly-summary"

interface WeekNavigatorProps {
  rangeLabel: string
  canGoToNextWeek: boolean
  onPreviousWeek: () => void
  onNextWeek: () => void
}

export const WeekNavigator = ({
  rangeLabel,
  canGoToNextWeek,
  onPreviousWeek,
  onNextWeek,
}: WeekNavigatorProps) => {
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
