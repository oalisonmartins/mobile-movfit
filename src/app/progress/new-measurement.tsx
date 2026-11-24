import useNewMeasurement from "@/hooks/screens/use-new-measurement"
import { NewMeasurementScreen } from "@/screens/new-measurement"

const NewMeasurementContainer = () => {
  const newMeasurement = useNewMeasurement()

  return <NewMeasurementScreen {...newMeasurement} />
}

export default NewMeasurementContainer
