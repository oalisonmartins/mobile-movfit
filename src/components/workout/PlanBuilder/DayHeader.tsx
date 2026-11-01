import { StyleSheet, View } from "react-native"
import { Switch } from "@/components/Input"
import { Text } from "@/components/Text"
import { WEEK_DAY_LABELS } from "@/constants/labels"
import type { WeekDay } from "@/enums/workout"

interface DayHeaderProps {
  weekDay: WeekDay
  isRest: boolean
  onToggleTraining: (isTraining: boolean) => void
}

export const DayHeader = ({ weekDay, isRest, onToggleTraining }: DayHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <Text variant="panelTitle" accessibilityRole="header">
          {WEEK_DAY_LABELS[weekDay]}
        </Text>
        <Text variant="caption" tone="muted">
          {isRest ? "Dia de descanso" : "Dia de treino"}
        </Text>
      </View>

      <Switch
        value={!isRest}
        onValueChange={onToggleTraining}
        accessibilityLabel={`Treinar na ${WEEK_DAY_LABELS[weekDay].toLowerCase()}`}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  texts: {
    flex: 1,
    gap: 2,
  },
})
