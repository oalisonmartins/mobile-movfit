import { useState } from "react"
import type { ErrorCode } from "@/constants/api/error-codes"
import type { MacroTargetSuggestion } from "@/domain/types/macro-target"
import { SuggestionDetail } from "@/domain/types/macro-target"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import { invalidateTargets } from "@/infrastructure/lib/query/optimistic/macro-target"
import { toast } from "@/infrastructure/lib/toast"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/presentation/copies/screens/macro-target-suggestion"
import { useAcceptMacroTargetSuggestion } from "@/presentation/hooks/data/macro-target/use-accept-macro-target-suggestion"
import { useMacroTarget } from "@/presentation/hooks/data/macro-target/use-macro-target"
import { useRejectMacroTargetSuggestion } from "@/presentation/hooks/data/macro-target/use-reject-macro-target-suggestion"
import { formatWeeklyWeightChange } from "@/utils/macro-target/format-weekly-weight-change"
import { formatNumber } from "@/utils/numbers/format-number"

const UNAVAILABLE_SUGGESTION_CODES: readonly ErrorCode[] = [
  "MACRO_TARGET_SUGGESTION_NOT_FOUND",
  "MACRO_TARGET_SUGGESTION_NOT_PENDING",
]

const isUnavailableSuggestionError = (error: Error) =>
  error instanceof ApiError && UNAVAILABLE_SUGGESTION_CODES.includes(error.code)

const describeBase = (suggestion: MacroTargetSuggestion) =>
  suggestion.method === "INTAKE_BALANCE"
    ? MACRO_TARGET_SUGGESTION_COPY.describeIntakeBase(
        suggestion.weighInCount,
        suggestion.loggedDaysCount,
      )
    : MACRO_TARGET_SUGGESTION_COPY.describeWeightBase(
        suggestion.weighInCount,
        suggestion.windowInDays,
      )

export const useMacroTargetSuggestion = () => {
  const macroTarget = useMacroTarget()
  const acceptSuggestion = useAcceptMacroTargetSuggestion()
  const rejectSuggestion = useRejectMacroTargetSuggestion()
  const [isOpen, setIsOpen] = useState(false)
  const suggestion = macroTarget.data?.pendingSuggestion ?? null
  const unitSystem = macroTarget.data?.unitSystem ?? "METRIC"

  const close = () => setIsOpen(false)

  const handleError = (error: Error) => {
    close()

    if (isUnavailableSuggestionError(error)) {
      toast.error(MACRO_TARGET_SUGGESTION_COPY.unavailable)
      invalidateTargets()
      return
    }

    toast.error(error.message)
  }

  const accept = () => {
    if (!suggestion) return

    acceptSuggestion.mutate(suggestion.id, {
      onSuccess: () => {
        close()
        toast.success(MACRO_TARGET_SUGGESTION_COPY.accepted)
      },
      onError: handleError,
    })
  }

  const keep = () => {
    if (!suggestion) return

    rejectSuggestion.mutate(suggestion.id, {
      onSuccess: () => {
        close()
        toast.success(MACRO_TARGET_SUGGESTION_COPY.kept)
      },
      onError: handleError,
    })
  }

  const details: SuggestionDetail[] = suggestion
    ? [
        {
          key: "observed",
          label: MACRO_TARGET_SUGGESTION_COPY.observedPace,
          value: formatWeeklyWeightChange(
            suggestion.observedWeeklyWeightChange,
            unitSystem,
          ),
        },
        {
          key: "expected",
          label: MACRO_TARGET_SUGGESTION_COPY.expectedPace,
          value: formatWeeklyWeightChange(
            suggestion.expectedWeeklyWeightChange,
            unitSystem,
          ),
        },
        {
          key: "base",
          label: MACRO_TARGET_SUGGESTION_COPY.basedOn,
          value: describeBase(suggestion),
        },
      ]
    : []

  return {
    hasSuggestion: suggestion !== null,
    open: () => setIsOpen(true),
    sheet: {
      isVisible: isOpen && suggestion !== null,
      reason:
        suggestion && suggestion.suggestedCalories > suggestion.currentCalories
          ? MACRO_TARGET_SUGGESTION_COPY.spendingMore
          : MACRO_TARGET_SUGGESTION_COPY.spendingLess,
      currentLabel: formatNumber(suggestion?.currentCalories ?? 0),
      suggestedLabel: formatNumber(suggestion?.suggestedCalories ?? 0),
      details,
      isAccepting: acceptSuggestion.isPending,
      isKeeping: rejectSuggestion.isPending,
      onAccept: accept,
      onKeep: keep,
      onClose: close,
    },
  }
}

export type MacroTargetSuggestionState = ReturnType<
  typeof useMacroTargetSuggestion
>
