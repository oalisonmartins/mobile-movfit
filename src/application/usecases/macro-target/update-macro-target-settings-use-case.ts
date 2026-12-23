import type { MacroTargetRepository } from "@/shared/contracts/repositories/macro-target-repository"
import type {
  MacroTargetSettings,
  UpdateMacroTargetSettingsInput,
} from "@/shared/types/macro-target"

export class UpdateMacroTargetSettingsUseCase {
  constructor(
    private readonly macroTargetRepository: Pick<
      MacroTargetRepository,
      "updateMacroTargetSettings"
    >,
  ) {}

  execute(input: UpdateMacroTargetSettingsInput): Promise<MacroTargetSettings> {
    return this.macroTargetRepository.updateMacroTargetSettings(input)
  }
}
