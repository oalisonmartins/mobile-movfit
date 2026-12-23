import { protectedApi } from "@/application/lib/protected-api"
import { CreateHydrationEntryUseCase } from "@/application/usecases/hydration/create-hydration-entry-use-case"
import { DeleteHydrationEntryUseCase } from "@/application/usecases/hydration/delete-hydration-entry-use-case"
import { GetHydrationLogsUseCase } from "@/application/usecases/hydration/get-hydration-logs-use-case"
import { GetHydrationProgressUseCase } from "@/application/usecases/hydration/get-hydration-progress-use-case"
import { UpdateHydrationEntryUseCase } from "@/application/usecases/hydration/update-hydration-entry-use-case"
import { HttpHydrationRepository } from "@/infrastructure/http/repositories/hydration-repository"
import type {
  CreateHydrationEntryInput,
  GetHydrationLogsInput,
  UpdateHydrationEntryInput,
} from "@/shared/contracts/inputs/hydration"
import type { HydrationEntry } from "@/shared/types/hydration-entry"
import type { HydrationLogWithEntries } from "@/shared/types/hydration-log"
import type { HydrationProgress } from "@/shared/types/hydration-progress"

export class HydrationController {
  constructor(
    private readonly createHydrationEntryUseCase: Pick<
      CreateHydrationEntryUseCase,
      "execute"
    >,
    private readonly deleteHydrationEntryUseCase: Pick<
      DeleteHydrationEntryUseCase,
      "execute"
    >,
    private readonly getHydrationLogsUseCase: Pick<
      GetHydrationLogsUseCase,
      "execute"
    >,
    private readonly getHydrationProgressUseCase: Pick<
      GetHydrationProgressUseCase,
      "execute"
    >,
    private readonly updateHydrationEntryUseCase: Pick<
      UpdateHydrationEntryUseCase,
      "execute"
    >,
  ) {}

  createHydrationEntry(
    input: CreateHydrationEntryInput,
  ): Promise<HydrationEntry> {
    return this.createHydrationEntryUseCase.execute(input)
  }

  deleteHydrationEntry(input: HydrationEntry): Promise<void> {
    return this.deleteHydrationEntryUseCase.execute(input)
  }

  getHydrationLogs(
    input: GetHydrationLogsInput,
  ): Promise<HydrationLogWithEntries[]> {
    return this.getHydrationLogsUseCase.execute(input)
  }

  getHydrationProgress(date: string): Promise<HydrationProgress> {
    return this.getHydrationProgressUseCase.execute(date)
  }

  updateHydrationEntry(input: UpdateHydrationEntryInput): Promise<void> {
    return this.updateHydrationEntryUseCase.execute(input)
  }
}

const hydrationRepository = new HttpHydrationRepository(protectedApi)
export const hydrationController = new HydrationController(
  new CreateHydrationEntryUseCase(hydrationRepository),
  new DeleteHydrationEntryUseCase(hydrationRepository),
  new GetHydrationLogsUseCase(hydrationRepository),
  new GetHydrationProgressUseCase(hydrationRepository),
  new UpdateHydrationEntryUseCase(hydrationRepository),
)
