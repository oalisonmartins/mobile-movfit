import useTrainingDay from "@/hooks/useTrainingDay"
import { TrainingDayScreen } from "@/screens/training-day"

const TrainingDayContainer = () => {
  const trainingDay = useTrainingDay()

  return <TrainingDayScreen {...trainingDay} />
}

export default TrainingDayContainer
