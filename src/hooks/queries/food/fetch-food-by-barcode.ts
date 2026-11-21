import { minutesToMilliseconds } from "date-fns"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { foodService } from "@/services/food-service"

export const fetchFoodByBarcode = (barcode: string) =>
  queryClient.query({
    queryKey: keys.foods.barcode(barcode),
    queryFn: () => foodService.getByBarcode(barcode),
    staleTime: minutesToMilliseconds(30),
  })
