import { ChevronLeft, ChevronRight } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { IconButton } from "@/components/common/Button"
import { Text } from "@/components/common/Text"
import { WEEKLY_SUMMARY_COPY } from "@/copies/screens/weekly-summary"

type Props = {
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
}: Props) => {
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
