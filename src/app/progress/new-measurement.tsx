import useNewMeasurement from "@/presentation/hooks/screens/use-new-measurement"
import { NewMeasurementScreen } from "@/presentation/screens/new-measurement"

const NewMeasurementContainer = () => {
  const newMeasurement = useNewMeasurement()

  return <NewMeasurementScreen {...newMeasurement} />
}

export default NewMeasurementContainer
