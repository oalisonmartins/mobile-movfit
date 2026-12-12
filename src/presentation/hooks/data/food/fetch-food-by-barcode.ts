import { minutesToMilliseconds } from "date-fns"
import { GetFoodByBarcodeService } from "@/infrastructure/http/services/food/get-food-by-barcode-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"

export const fetchFoodByBarcode = (barcode: string) =>
  queryClient.query({
    queryKey: keys.foods.barcode(barcode),
    queryFn: () => new GetFoodByBarcodeService().execute(barcode),
    staleTime: minutesToMilliseconds(30),
  })
