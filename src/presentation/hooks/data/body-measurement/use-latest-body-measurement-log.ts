import { useQuery } from "@tanstack/react-query"
import { GetLatestBodyMeasurementLogService } from "@/infrastructure/http/services/body-measurement/get-latest-body-measurement-log-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useLatestBodyMeasurementLog = () => {
  return useQuery({
    queryKey: keys.bodyMeasurements.latest(),
    queryFn: () => new GetLatestBodyMeasurementLogService().execute(),
  })
}
