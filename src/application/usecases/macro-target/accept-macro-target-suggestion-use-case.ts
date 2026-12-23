import type { MacroTargetRepository } from "@/shared/contracts/repositories/macro-target-repository"
import type { MacroTarget } from "@/shared/types/macro-target"

export class AcceptMacroTargetSuggestionUseCase {
  constructor(
    private readonly macroTargetRepository: Pick<
      MacroTargetRepository,
      "acceptMacroTargetSuggestion"
    >,
  ) {}

  execute(suggestionId: string): Promise<MacroTarget> {
    return this.macroTargetRepository.acceptMacroTargetSuggestion(suggestionId)
  }
}
