import useToday from "@/hooks/useToday"
import { TodayScreen } from "@/screens/today"

const TodayContainer = () => {
  const today = useToday()

  return <TodayScreen {...today} />
}

export default TodayContainer
