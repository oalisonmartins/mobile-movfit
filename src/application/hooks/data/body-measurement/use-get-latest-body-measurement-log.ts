import { useQuery } from "@tanstack/react-query"
import { bodyMeasurementController } from "@/application/controllers/body-measurement-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetLatestBodyMeasurementLog() {
  return useQuery({
    queryKey: keys.bodyMeasurements.latest(),
    queryFn: () => {
      return bodyMeasurementController.getLatestBodyMeasurementLog()
    },
  })
}
