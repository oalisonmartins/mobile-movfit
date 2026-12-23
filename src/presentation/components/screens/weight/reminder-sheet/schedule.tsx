import { CalendarDays } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useWeightReminderSheet } from "@/presentation/hooks/components/use-weight-reminder-sheet"
import { Text } from "@/shared/components/text"
import { radii, sizes, spacing } from "@/shared/theme"

const { reminderSheet: COPY } = PROGRESS_COPY

export function Schedule() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { isEnabled, nextDates } = useWeightReminderSheet()
  const area = colors.area.progress

  if (!isEnabled) {
    return null
  }

  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <CalendarDays size={sizes.icon.md} color={area.accent} />
      </View>

      <View style={styles.text}>
        <Text variant="bodyStrong">{COPY.frequency}</Text>

        <Text variant="sm" tone="muted">
          {COPY.describeNext(nextDates)}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[3],
      paddingVertical: spacing[3.5],
      paddingHorizontal: spacing[4],
      borderRadius: radii.tile,
      backgroundColor: theme.colors.surface.background,
    },
    icon: {
      width: sizes.iconBox.md,
      height: sizes.iconBox.md,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radii.lg,
      backgroundColor: theme.colors.area.progress.soft,
    },
    text: {
      flex: 1,
      gap: spacing[0.5],
    },
  }
})
