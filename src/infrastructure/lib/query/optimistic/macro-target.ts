import type {
  MacroTarget,
  UpdateMacroTargetSettingsInput,
} from "@/domain/types/macro-target"
import { queryClient } from "../client"
import { keys } from "../keys"
import type { Snapshot } from "./types"

export const patchSettings = (
  input: UpdateMacroTargetSettingsInput,
): Snapshot => {
  const key = keys.macroTarget.me()
  const previous = queryClient.getQueryData<MacroTarget>(key)

  if (previous) {
    const isTurningSuggestionsOff = input.allowsEvolutionSuggestions === false

    queryClient.setQueryData<MacroTarget>(key, {
      ...previous,
      settings: { ...previous.settings, ...input },
      pendingSuggestion: isTurningSuggestionsOff
        ? null
        : previous.pendingSuggestion,
    })
  }

  return [[key, previous]]
}

export const removePendingSuggestion = (): Snapshot => {
  const key = keys.macroTarget.me()
  const previous = queryClient.getQueryData<MacroTarget>(key)

  if (previous) {
    queryClient.setQueryData<MacroTarget>(key, {
      ...previous,
      pendingSuggestion: null,
    })
  }

  return [[key, previous]]
}

export const replaceMacroTarget = (macroTarget: MacroTarget) => {
  queryClient.setQueryData<MacroTarget>(keys.macroTarget.me(), macroTarget)
}

export const invalidateTargets = () => {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  ])
}

export const invalidateAfterNewTarget = () => {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
    queryClient.invalidateQueries({ queryKey: keys.diets.all() }),
    queryClient.invalidateQueries({ queryKey: keys.users.all() }),
  ])
}

export const invalidateAfterHealthChange = () => {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.healthProfile.all() }),
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
    queryClient.invalidateQueries({ queryKey: keys.hydrations.all() }),
  ])
}
