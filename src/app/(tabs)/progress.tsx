import { useState } from "react"
import { SegmentedTabs } from "@/components/common/Input"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import { BodyMeasurementScreen } from "@/screens/body-measurements"
import { WeightScreen } from "@/screens/weight"

type ProgressView = (typeof PROGRESS_COPY.views)[number]["value"]

const ProgressContainer = () => {
  const [view, setView] = useState<ProgressView>("weight")

  const viewTabs = (
    <SegmentedTabs
      options={[...PROGRESS_COPY.views]}
      value={view}
      onChange={setView}
      fullWidth
    />
  )

  if (view === "measurements") {
    return <BodyMeasurementScreen headerAccessory={viewTabs} />
  }

  return <WeightScreen headerAccessory={viewTabs} />
}

export default ProgressContainer
