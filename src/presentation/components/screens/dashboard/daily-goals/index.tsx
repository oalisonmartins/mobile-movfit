import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { TODAY_COPY } from "@/presentation/copies/screens/today"
import { radii, spacing } from "@/shared/theme"
import { Goal } from "./goal"

interface DailyGoalsProps {
  goals: {
    calories: {
      value: string
      description: string
      progress: number
    }
    hydration: {
      value: string
      description: string
      progress: number
    }
    workout: {
      value: string
      description: string
      progress: number
    }
  }
  onEatPress: () => void
  onDrinkPress: () => void
  onTrainPress: () => void
}

export function DailyGoals({
  goals,
  onEatPress,
  onDrinkPress,
  onTrainPress,
}: DailyGoalsProps) {
  return (
    <View style={styles.card}>
      <Goal
        area="diet"
        icon="utensils"
        label={TODAY_COPY.goals.eat}
        value={goals.calories.value}
        description={goals.calories.description}
        progress={goals.calories.progress}
        onPress={onEatPress}
      />

      <Goal
        area="hydration"
        icon="droplet"
        label={TODAY_COPY.goals.drink}
        value={goals.hydration.value}
        description={goals.hydration.description}
        progress={goals.hydration.progress}
        onPress={onDrinkPress}
      />

      <Goal
        area="workout"
        icon="dumbbell"
        label={TODAY_COPY.goals.train}
        value={goals.workout.value}
        description={goals.workout.description}
        progress={goals.workout.progress}
        onPress={onTrainPress}
      />
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      flexDirection: "row",
      gap: spacing[3.5],
      padding: spacing[4],
      borderRadius: radii["2xl"] + spacing[1],
      backgroundColor: theme.colors.surface.card,
    },
  }
})
