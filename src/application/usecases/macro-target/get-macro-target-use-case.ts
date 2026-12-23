import type { MacroTargetRepository } from "@/shared/contracts/repositories/macro-target-repository"
import type { MacroTarget } from "@/shared/types/macro-target"

export class GetMacroTargetUseCase {
  constructor(
    private readonly macroTargetRepository: Pick<
      MacroTargetRepository,
      "getMacroTarget"
    >,
  ) {}

  execute(): Promise<MacroTarget> {
    return this.macroTargetRepository.getMacroTarget()
  }
}
