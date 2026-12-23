import type { CreateHydrationEntryInput } from "@/shared/contracts/inputs/hydration"
import type { HydrationRepository } from "@/shared/contracts/repositories/hydration-repository"
import type { HydrationEntry } from "@/shared/types/hydration-entry"

export class CreateHydrationEntryUseCase {
  constructor(
    private readonly hydrationRepository: Pick<
      HydrationRepository,
      "createHydrationEntry"
    >,
  ) {}

  execute(input: CreateHydrationEntryInput): Promise<HydrationEntry> {
    return this.hydrationRepository.createHydrationEntry(input)
  }
}
