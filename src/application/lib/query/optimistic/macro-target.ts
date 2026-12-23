import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import type {
  MacroTarget,
  UpdateMacroTargetSettingsInput,
} from "@/shared/types/macro-target"
import type { Snapshot } from "./types"

export function patchSettings(input: UpdateMacroTargetSettingsInput): Snapshot {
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

export function removePendingSuggestion(): Snapshot {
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

export function replaceMacroTarget(macroTarget: MacroTarget) {
  queryClient.setQueryData<MacroTarget>(keys.macroTarget.me(), macroTarget)
}

export function invalidateTargets() {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
  ])
}

export function invalidateAfterNewTarget() {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
    queryClient.invalidateQueries({ queryKey: keys.diets.all() }),
    queryClient.invalidateQueries({ queryKey: keys.users.all() }),
  ])
}

export function invalidateAfterHealthChange() {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: keys.healthProfile.all() }),
    queryClient.invalidateQueries({ queryKey: keys.macroTarget.all() }),
    queryClient.invalidateQueries({ queryKey: keys.nutritions.all() }),
    queryClient.invalidateQueries({ queryKey: keys.hydrations.all() }),
  ])
}
