import type {
  MacroTarget,
  MacroTargetSettings,
  UpdateMacroTargetSettingsInput,
} from "@/shared/types/macro-target"

export interface MacroTargetRepository {
  acceptMacroTargetSuggestion(suggestionId: string): Promise<MacroTarget>
  getMacroTarget(): Promise<MacroTarget>
  rejectMacroTargetSuggestion(suggestionId: string): Promise<void>
  updateMacroTargetSettings(
    input: UpdateMacroTargetSettingsInput,
  ): Promise<MacroTargetSettings>
}
