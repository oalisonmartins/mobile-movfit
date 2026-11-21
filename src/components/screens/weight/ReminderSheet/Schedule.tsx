import { CalendarDays } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import { useWeightReminderSheet } from "./context"

const { reminderSheet: COPY } = PROGRESS_COPY

export const Schedule = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { isEnabled, nextDates } = useWeightReminderSheet()
  const area = colors.area.progress

  if (!isEnabled) return null

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surface.background }]}
    >
      <View style={[styles.icon, { backgroundColor: area.soft }]}>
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

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingVertical: spacing[3.5],
    paddingHorizontal: spacing[4],
    borderRadius: radii.tile,
  },
  icon: {
    width: sizes.iconBox.md,
    height: sizes.iconBox.md,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.lg,
  },
  text: {
    flex: 1,
    gap: spacing[0.5],
  },
})
