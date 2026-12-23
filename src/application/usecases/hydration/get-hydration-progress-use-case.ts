import type { HydrationRepository } from "@/shared/contracts/repositories/hydration-repository"
import type { HydrationProgress } from "@/shared/types/hydration-progress"

export class GetHydrationProgressUseCase {
  constructor(
    private readonly hydrationRepository: Pick<
      HydrationRepository,
      "getHydrationProgress"
    >,
  ) {}

  execute(date: string): Promise<HydrationProgress> {
    return this.hydrationRepository.getHydrationProgress(date)
  }
}
