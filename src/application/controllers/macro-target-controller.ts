import { protectedApi } from "@/application/lib/protected-api"
import { AcceptMacroTargetSuggestionUseCase } from "@/application/usecases/macro-target/accept-macro-target-suggestion-use-case"
import { GetMacroTargetUseCase } from "@/application/usecases/macro-target/get-macro-target-use-case"
import { RejectMacroTargetSuggestionUseCase } from "@/application/usecases/macro-target/reject-macro-target-suggestion-use-case"
import { UpdateMacroTargetSettingsUseCase } from "@/application/usecases/macro-target/update-macro-target-settings-use-case"
import { HttpMacroTargetRepository } from "@/infrastructure/http/repositories/macro-target-repository"
import type {
  MacroTarget,
  MacroTargetSettings,
  UpdateMacroTargetSettingsInput,
} from "@/shared/types/macro-target"

export class MacroTargetController {
  constructor(
    private readonly acceptMacroTargetSuggestionUseCase: Pick<
      AcceptMacroTargetSuggestionUseCase,
      "execute"
    >,
    private readonly getMacroTargetUseCase: Pick<
      GetMacroTargetUseCase,
      "execute"
    >,
    private readonly rejectMacroTargetSuggestionUseCase: Pick<
      RejectMacroTargetSuggestionUseCase,
      "execute"
    >,
    private readonly updateMacroTargetSettingsUseCase: Pick<
      UpdateMacroTargetSettingsUseCase,
      "execute"
    >,
  ) {}

  acceptMacroTargetSuggestion(suggestionId: string): Promise<MacroTarget> {
    return this.acceptMacroTargetSuggestionUseCase.execute(suggestionId)
  }

  getMacroTarget(): Promise<MacroTarget> {
    return this.getMacroTargetUseCase.execute()
  }

  rejectMacroTargetSuggestion(suggestionId: string): Promise<void> {
    return this.rejectMacroTargetSuggestionUseCase.execute(suggestionId)
  }

  updateMacroTargetSettings(
    input: UpdateMacroTargetSettingsInput,
  ): Promise<MacroTargetSettings> {
    return this.updateMacroTargetSettingsUseCase.execute(input)
  }
}

const macroTargetRepository = new HttpMacroTargetRepository(protectedApi)
export const macroTargetController = new MacroTargetController(
  new AcceptMacroTargetSuggestionUseCase(macroTargetRepository),
  new GetMacroTargetUseCase(macroTargetRepository),
  new RejectMacroTargetSuggestionUseCase(macroTargetRepository),
  new UpdateMacroTargetSettingsUseCase(macroTargetRepository),
)
