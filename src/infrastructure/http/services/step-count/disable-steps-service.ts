import { invalidateAfterStepsChange } from "@/infrastructure/lib/query/optimistic/steps"
import { useStepSync } from "@/presentation/stores/step-sync"
import { DeleteStepCountsService } from "./delete-step-counts-service"

export class DisableStepsService {
  async execute(): Promise<void> {
    const {
      actions: { setEnabled, setLastSyncedAt },
    } = useStepSync.getState()
    const deleteStepCountsService = new DeleteStepCountsService()

    await deleteStepCountsService.execute()
    setEnabled(false)
    setLastSyncedAt(null)
    await invalidateAfterStepsChange()
  }
}
