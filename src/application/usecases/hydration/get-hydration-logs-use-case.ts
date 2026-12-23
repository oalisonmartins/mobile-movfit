import type { GetHydrationLogsInput } from "@/shared/contracts/inputs/hydration"
import type { HydrationRepository } from "@/shared/contracts/repositories/hydration-repository"
import type { HydrationLogWithEntries } from "@/shared/types/hydration-log"

export class GetHydrationLogsUseCase {
  constructor(
    private readonly hydrationRepository: Pick<
      HydrationRepository,
      "getHydrationLogs"
    >,
  ) {}

  execute(input: GetHydrationLogsInput): Promise<HydrationLogWithEntries[]> {
    return this.hydrationRepository.getHydrationLogs(input)
  }
}
