import { useState } from "react"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useAcceptMacroTargetSuggestion } from "@/application/hooks/data/macro-target/use-accept-macro-target-suggestion"
import { useGetMacroTarget } from "@/application/hooks/data/macro-target/use-get-macro-target"
import { useRejectMacroTargetSuggestion } from "@/application/hooks/data/macro-target/use-reject-macro-target-suggestion"
import { invalidateTargets } from "@/application/lib/query/optimistic/macro-target"
import { MACRO_TARGET_SUGGESTION_COPY } from "@/presentation/copies/screens/macro-target-suggestion"
import { formatWeeklyWeightChange } from "@/presentation/helpers/macro-target/format-weekly-weight-change"
import type { ErrorCode } from "@/shared/constants/api/error-codes"
import type { MacroTargetSuggestion } from "@/shared/contracts/macro-target"
import { SuggestionDetail } from "@/shared/contracts/macro-target"
import { ApiError } from "@/shared/errors/api-error"
import { toast } from "@/shared/lib/toast"

const UNAVAILABLE_SUGGESTION_CODES: readonly ErrorCode[] = [
  "MACRO_TARGET_SUGGESTION_NOT_FOUND",
  "MACRO_TARGET_SUGGESTION_NOT_PENDING",
]

function isUnavailableSuggestionError(error: Error) {
  return (
    error instanceof ApiError &&
    UNAVAILABLE_SUGGESTION_CODES.includes(error.code)
  )
}

function describeBase(suggestion: MacroTargetSuggestion) {
  return suggestion.method === "INTAKE_BALANCE"
    ? MACRO_TARGET_SUGGESTION_COPY.describeIntakeBase(
        suggestion.weighInCount,
        suggestion.loggedDaysCount,
      )
    : MACRO_TARGET_SUGGESTION_COPY.describeWeightBase(
        suggestion.weighInCount,
        suggestion.windowInDays,
      )
}

export function useMacroTargetSuggestion() {
  const macroTarget = useGetMacroTarget()
  const acceptSuggestion = useAcceptMacroTargetSuggestion()
  const rejectSuggestion = useRejectMacroTargetSuggestion()
  const [isOpen, setIsOpen] = useState(false)
  const suggestion = macroTarget.data?.pendingSuggestion ?? null
  const unitSystem = macroTarget.data?.unitSystem ?? "METRIC"

  function close() {
    setIsOpen(false)
  }

  function handleError(error: Error) {
    close()

    if (isUnavailableSuggestionError(error)) {
      toast.error(MACRO_TARGET_SUGGESTION_COPY.unavailable)
      invalidateTargets()
      return
    }

    toast.error(error.message)
  }

  function accept() {
    if (!suggestion) {
      return
    }

    acceptSuggestion.mutate(suggestion.id, {
      onSuccess: () => {
        close()
        toast.success(MACRO_TARGET_SUGGESTION_COPY.accepted)
      },
      onError: handleError,
    })
  }

  function keep() {
    if (!suggestion) {
      return
    }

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
    open: () => {
      setIsOpen(true)
    },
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

export type UseMacroTargetSuggestionReturn = ReturnType<
  typeof useMacroTargetSuggestion
>
