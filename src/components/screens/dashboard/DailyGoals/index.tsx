import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"
import { TODAY_COPY } from "@/copies/screens/today"
import { Goal } from "./Goal"

type Props = {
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

export const DailyGoals = ({
  goals,
  onEatPress,
  onDrinkPress,
  onTrainPress,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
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

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: spacing[3.5],
    padding: spacing[4],
    borderRadius: radii["2xl"] + spacing[1],
  },
})
