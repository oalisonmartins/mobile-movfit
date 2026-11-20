import { router } from "expo-router"
import { Play } from "lucide-react-native"
import { Button } from "@/components/common/Button"
import { useTodayWorkout } from "./context"

export const StartButton = () => {
  const { workoutDay, isRestDay } = useTodayWorkout()

  if (isRestDay) {
    return null
  }

  return (
    <Button
      label="Iniciar treino"
      icon={Play}
      fullWidth
      onPress={() =>
        router.navigate({
          pathname: "/workout/execute",
          params: { day: workoutDay.id },
        })
      }
    />
  )
}
