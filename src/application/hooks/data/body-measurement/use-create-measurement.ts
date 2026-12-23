import { useMutation } from "@tanstack/react-query"
import { bodyMeasurementController } from "@/application/controllers/body-measurement-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type { CreateBodyMeasurementLogInput } from "@/shared/contracts/body-measurement"

export function useCreateMeasurement() {
  return useMutation({
    mutationFn: (input: CreateBodyMeasurementLogInput) => {
      return bodyMeasurementController.createBodyMeasurementLog(input)
    },
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: keys.bodyMeasurements.all(),
      })
    },
  })
}
