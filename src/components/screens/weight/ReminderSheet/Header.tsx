import { StyleSheet, View } from "react-native"
import { Switch } from "@/components/common/Input"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import { useWeightReminderSheet } from "./context"

const { reminderSheet: COPY } = PROGRESS_COPY

export const Header = () => {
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
        value={isEnabled}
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
