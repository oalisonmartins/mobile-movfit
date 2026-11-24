import useTrainingDay from "@/hooks/screens/use-training-day"
import { TrainingDayScreen } from "@/screens/training-day"

const TrainingDayContainer = () => {
  const trainingDay = useTrainingDay()

  return <TrainingDayScreen {...trainingDay} />
}

export default TrainingDayContainer
