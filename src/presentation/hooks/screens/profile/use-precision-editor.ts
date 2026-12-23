import { useCallback, useEffect, useRef, useState } from "react"
import {
  isSweatLevel,
  isTrainingStyle,
  isWeightChangePace,
} from "@/application/adapters/profile"
import { toInputDate } from "@/application/helpers/dates/to-input-date"
import type { PrecisionField } from "@/presentation/constants/precision"
import { PRECISION_COPY } from "@/presentation/copies/screens/precision"
import {
  type ChoiceField,
  isChoiceField,
} from "@/presentation/helpers/is-choice-field"
import { isPrecisionField } from "@/presentation/helpers/is-precision-field"
import {
  precisionSchemas,
  type ValueField,
} from "@/presentation/schemas/precision"
import { maskInputDate } from "@/shared/helpers/masks/mask-input-date"
import { usePrecisionMutations } from "./use-precision-mutations"

type Editor =
  | { type: "choice"; field: ChoiceField }
  | {
      type: "value"
      field: ValueField
      value: string
      error?: string | undefined
    }

interface EditorOptions {
  requestedField: string | undefined
  ready: boolean
  hasPace: boolean
  bodyFatPercentage: number | null
  targetDate: Parameters<typeof toInputDate>[0] | null
  weeklyCardioMinutes: number | null
}

export function usePrecisionEditor({
  requestedField,
  ready,
  hasPace,
  bodyFatPercentage,
  targetDate,
  weeklyCardioMinutes,
}: EditorOptions) {
  const [editor, setEditor] = useState<Editor | null>(null)
  const opened = useRef<string | undefined>(undefined)
  const { isSaving, saveProfile, saveWorkout } = usePrecisionMutations(() => {
    setEditor(null)
  })

  const openField = useCallback(
    (field: PrecisionField) => {
      if (isSaving || !ready) {
        return
      }

      if (
        !hasPace &&
        (field === "weightChangePace" || field === "targetDate")
      ) {
        return
      }

      if (isChoiceField(field)) {
        setEditor({ type: "choice", field })
        return
      }

      const values = {
        bodyFatPercentage: String(bodyFatPercentage ?? ""),
        weeklyCardioMinutes: String(weeklyCardioMinutes ?? ""),
        targetDate: targetDate ? toInputDate(targetDate) : "",
      }

      setEditor({ type: "value", field, value: values[field] })
    },
    [
      isSaving,
      ready,
      hasPace,
      bodyFatPercentage,
      weeklyCardioMinutes,
      targetDate,
    ],
  )

  useEffect(() => {
    if (!isPrecisionField(requestedField)) {
      opened.current = undefined
      return
    }

    if (!ready || isSaving || opened.current === requestedField) {
      return
    }

    opened.current = requestedField
    openField(requestedField)
  }, [requestedField, ready, isSaving, openField])

  function close() {
    if (!isSaving) {
      setEditor(null)
    }
  }

  function selectChoice(value: string | null) {
    if (editor?.type !== "choice" || isSaving) {
      return
    }

    switch (editor.field) {
      case "weightChangePace": {
        if (value === null || isWeightChangePace(value)) {
          saveProfile({ weightChangePace: value })
        }
        return
      }
      case "sweatLevel": {
        if (value === null || isSweatLevel(value)) {
          saveProfile({ sweatLevel: value })
        }
        return
      }
      case "trainingStyle": {
        if (value === null || isTrainingStyle(value)) {
          saveWorkout({ trainingStyle: value })
        }
        return
      }
    }
  }

  const input = editor?.type === "value" ? editor : null

  function onChangeText(value: string) {
    if (!input || isSaving) {
      return
    }

    setEditor({
      ...input,
      error: undefined,
      value: input.field === "targetDate" ? maskInputDate(value) : value,
    })
  }

  function saveValue() {
    if (!input || isSaving) {
      return
    }

    const { field, value } = input

    function invalid() {
      setEditor({
        type: "value",
        field,
        value,
        error: PRECISION_COPY.fields[field].invalid,
      })
    }

    switch (field) {
      case "bodyFatPercentage": {
        const result = precisionSchemas.bodyFatPercentage.safeParse(value)
        if (!result.success) {
          return invalid()
        }
        return saveProfile({ bodyFatPercentage: result.data })
      }
      case "targetDate": {
        const result = precisionSchemas.targetDate.safeParse(value)
        if (!result.success) {
          return invalid()
        }
        return saveProfile({ targetDate: result.data })
      }
      case "weeklyCardioMinutes": {
        const result = precisionSchemas.weeklyCardioMinutes.safeParse(value)
        if (!result.success) {
          return invalid()
        }
        return saveWorkout({ weeklyCardioMinutes: result.data })
      }
    }
  }

  function clearValue() {
    switch (input?.field) {
      case "bodyFatPercentage": {
        return saveProfile({ bodyFatPercentage: null })
      }
      case "targetDate": {
        return saveProfile({ targetDate: null })
      }
      case "weeklyCardioMinutes": {
        return saveWorkout({ weeklyCardioMinutes: null })
      }
    }
  }

  const copy = input ? PRECISION_COPY.fields[input.field] : null
  return {
    openField,
    choiceField: editor?.type === "choice" ? editor.field : null,
    selectChoice,
    close,
    isSaving,
    valueSheet: {
      isVisible: input !== null,
      title: copy?.label ?? "",
      description: copy?.sheetDescription ?? "",
      inputLabel: copy?.inputLabel ?? "",
      placeholder: copy?.placeholder ?? "",
      unit: copy && "unit" in copy ? copy.unit : undefined,
      value: input?.value ?? "",
      error: input?.error,
      clearLabel:
        input?.field === "targetDate"
          ? PRECISION_COPY.noDate
          : PRECISION_COPY.unknown,
      isSaving,
      onChangeText,
      onSave: saveValue,
      onClear: clearValue,
      onClose: close,
    },
  }
}
