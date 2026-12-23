import type { HydrationRepository } from "@/shared/contracts/repositories/hydration-repository"
import type { HydrationEntry } from "@/shared/types/hydration-entry"

export class DeleteHydrationEntryUseCase {
  constructor(
    private readonly hydrationRepository: Pick<
      HydrationRepository,
      "deleteHydrationEntry"
    >,
  ) {}

  execute(input: HydrationEntry): Promise<void> {
    return this.hydrationRepository.deleteHydrationEntry(input)
  }
}
