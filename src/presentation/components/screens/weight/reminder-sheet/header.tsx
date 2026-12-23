import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { useWeightReminderSheet } from "@/presentation/hooks/components/use-weight-reminder-sheet"
import { Switch } from "@/shared/components/input"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

const { reminderSheet: COPY } = PROGRESS_COPY

export function Header() {
  const { isEnabled, setIsEnabled } = useWeightReminderSheet()

  return (
    <View style={styles.container}>
      <View style={styles.text}>
        <Text variant="sectionTitle" accessibilityRole="header">
          {COPY.title}
        </Text>

        <Text variant="sm" tone="muted">
          {COPY.description}
        </Text>
      </View>

      <Switch
        isEnabled={isEnabled}
        onValueChange={setIsEnabled}
        accessibilityLabel={COPY.toggle}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing[3],
  },
  text: {
    flex: 1,
    gap: spacing[0.5],
  },
})
