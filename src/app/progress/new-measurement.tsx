import useNewMeasurement from "@/hooks/useNewMeasurement"
import { NewMeasurementScreen } from "@/screens/new-measurement"

const NewMeasurementContainer = () => {
  const newMeasurement = useNewMeasurement()

  return <NewMeasurementScreen {...newMeasurement} />
}

export default NewMeasurementContainer
