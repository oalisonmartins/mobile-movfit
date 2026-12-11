import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { bodyMeasurementService } from "@/services/body-measurement-service"

export const useCreateMeasurement = () => {
  return useMutation({
    mutationFn: bodyMeasurementService.create,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: keys.bodyMeasurements.all() }),
  })
}
