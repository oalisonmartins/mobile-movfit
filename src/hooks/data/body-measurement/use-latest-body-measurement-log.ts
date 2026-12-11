import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { bodyMeasurementService } from "@/services/body-measurement-service"

export const useLatestBodyMeasurementLog = () => {
  return useQuery({
    queryKey: keys.bodyMeasurements.latest(),
    queryFn: bodyMeasurementService.getLatest,
  })
}
