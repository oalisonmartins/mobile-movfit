import { useMutation } from "@tanstack/react-query"
import type { CreateBodyMeasurementLogInput } from "@/domain/types/body-measurement"
import { CreateBodyMeasurementLogService } from "@/infrastructure/http/services/body-measurement/create-body-measurement-log-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"

export const useCreateMeasurement = () => {
  return useMutation({
    mutationFn: (input: CreateBodyMeasurementLogInput) =>
      new CreateBodyMeasurementLogService().execute(input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: keys.bodyMeasurements.all() }),
  })
}
