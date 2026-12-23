import { useNewMeasurement } from "@/presentation/hooks/screens/progress"
import { NewMeasurementScreen } from "@/presentation/screens/progress/new-measurement"

export default function NewMeasurementContainer() {
  const newMeasurement = useNewMeasurement()
  return <NewMeasurementScreen {...newMeasurement} />
}
