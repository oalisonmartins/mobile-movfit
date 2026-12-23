import type { UpdateHydrationEntryInput } from "@/shared/contracts/inputs/hydration"
import type { HydrationRepository } from "@/shared/contracts/repositories/hydration-repository"

export class UpdateHydrationEntryUseCase {
  constructor(
    private readonly hydrationRepository: Pick<
      HydrationRepository,
      "updateHydrationEntry"
    >,
  ) {}

  execute(input: UpdateHydrationEntryInput): Promise<void> {
    return this.hydrationRepository.updateHydrationEntry(input)
  }
}
