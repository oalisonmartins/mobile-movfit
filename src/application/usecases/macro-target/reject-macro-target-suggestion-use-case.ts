import type { MacroTargetRepository } from "@/shared/contracts/repositories/macro-target-repository"

export class RejectMacroTargetSuggestionUseCase {
  constructor(
    private readonly macroTargetRepository: Pick<
      MacroTargetRepository,
      "rejectMacroTargetSuggestion"
    >,
  ) {}

  execute(suggestionId: string): Promise<void> {
    return this.macroTargetRepository.rejectMacroTargetSuggestion(suggestionId)
  }
}
