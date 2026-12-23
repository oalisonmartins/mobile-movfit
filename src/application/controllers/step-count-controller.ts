import { protectedApi } from "@/application/lib/protected-api"
import { DisableStepsUseCase } from "@/application/usecases/step-count/disable-steps-use-case"
import { EnableStepsUseCase } from "@/application/usecases/step-count/enable-steps-use-case"
import { SyncDeviceStepsIfDueUseCase } from "@/application/usecases/step-count/sync-device-steps-if-due-use-case"
import { SyncDeviceStepsUseCase } from "@/application/usecases/step-count/sync-device-steps-use-case"
import { healthStepsAdapter } from "@/infrastructure/device/health-steps-adapter"
import { HttpStepCountRepository } from "@/infrastructure/http/repositories/step-count-repository"
import type { HealthStepsAdapter } from "@/shared/contracts/health"

export class StepCountController {
  constructor(
    private readonly steps: Pick<HealthStepsAdapter, "source">,
    private readonly disableStepsUseCase: Pick<DisableStepsUseCase, "execute">,
    private readonly enableStepsUseCase: Pick<EnableStepsUseCase, "execute">,
    private readonly syncDeviceStepsIfDueUseCase: Pick<
      SyncDeviceStepsIfDueUseCase,
      "execute"
    >,
  ) {}

  disableSteps(): Promise<void> {
    return this.disableStepsUseCase.execute()
  }

  enableSteps(): Promise<void> {
    return this.enableStepsUseCase.execute()
  }

  syncDeviceStepsIfDue(): Promise<void> {
    return this.syncDeviceStepsIfDueUseCase.execute()
  }

  get source() {
    return this.steps.source
  }

  async syncSteps() {
    try {
      await this.syncDeviceStepsIfDue()
    } catch {
      // A later foreground or connectivity event can retry this sync.
      return
    }
  }
}

const stepCountRepository = new HttpStepCountRepository(protectedApi)
const syncDeviceStepsUseCase = new SyncDeviceStepsUseCase(
  stepCountRepository,
  healthStepsAdapter,
)
export const stepCountController = new StepCountController(
  healthStepsAdapter,
  new DisableStepsUseCase(stepCountRepository),
  new EnableStepsUseCase(syncDeviceStepsUseCase, healthStepsAdapter),
  new SyncDeviceStepsIfDueUseCase(syncDeviceStepsUseCase),
)
