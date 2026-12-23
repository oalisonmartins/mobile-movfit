import { invalidateAfterStepsChange } from "@/application/lib/query/optimistic/steps"
import { useStepSync } from "@/application/stores/step-sync"
import type { StepCountRepository } from "@/shared/contracts/repositories/step-count-repository"

export class DisableStepsUseCase {
  constructor(
    private readonly stepCountRepository: Pick<
      StepCountRepository,
      "deleteStepCounts"
    >,
  ) {}

  async execute(): Promise<void> {
    const {
      actions: { setEnabled, setLastSyncedAt },
    } = useStepSync.getState()

    await this.stepCountRepository.deleteStepCounts()
    setEnabled(false)
    setLastSyncedAt(null)
    await invalidateAfterStepsChange()
  }
}
