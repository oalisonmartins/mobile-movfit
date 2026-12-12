import { router } from "expo-router"
import { useEffect, useState } from "react"
import type { ErrorCode } from "@/constants/api/error-codes"
import { REPRODUCTIVE_STATUS_LABELS } from "@/constants/labels"
import {
  REPRODUCTIVE_STATUSES,
  type ReproductiveStatus,
} from "@/domain/enums/health"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import { toast } from "@/infrastructure/lib/toast"
import { HEALTH_PROFILE_COPY } from "@/presentation/copies/screens/health-profile"
import { useDeleteHealthProfile } from "@/presentation/hooks/data/profile/use-delete-health-profile"
import { useHealthProfile } from "@/presentation/hooks/data/profile/use-health-profile"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useUpsertHealthProfile } from "@/presentation/hooks/data/profile/use-upsert-health-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { toInputDate } from "@/utils/dates/to-input-date"
import { maskInputDate } from "@/utils/masks/mask-input-date"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

interface HealthForm {
  reproductiveStatus: ReproductiveStatus
  dueDate: string
  hasDiabetes: boolean
  hasKidneyDisease: boolean
  hasFluidRestriction: boolean
  fluidRestriction: string
  hasConsented: boolean
}

interface HealthErrors {
  dueDate?: string
  fluidRestriction?: string
}

const EMPTY_FORM: HealthForm = {
  reproductiveStatus: "NONE",
  dueDate: "",
  hasDiabetes: false,
  hasKidneyDisease: false,
  hasFluidRestriction: false,
  fluidRestriction: "",
  hasConsented: false,
}

const FIELD_ERROR_CODES: Partial<Record<ErrorCode, keyof HealthErrors>> = {
  INVALID_PREGNANCY_DUE_DATE: "dueDate",
  FLUID_RESTRICTION_OUT_OF_RANGE: "fluidRestriction",
}

const useHealthProfileEditor = () => {
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const healthProfile = useHealthProfile()
  const upsertHealthProfile = useUpsertHealthProfile()
  const deleteHealthProfile = useDeleteHealthProfile()
  const { units } = useUnitSystem()
  const [form, setForm] = useState<HealthForm | null>(null)
  const [errors, setErrors] = useState<HealthErrors>({})
  const [isRemoveOpen, setIsRemoveOpen] = useState(false)

  useEffect(() => {
    if (form || !healthProfile.isSuccess) return

    const data = healthProfile.data

    setForm(
      data
        ? {
            reproductiveStatus: data.reproductiveStatus,
            dueDate: data.pregnancyDueDate
              ? toInputDate(data.pregnancyDueDate)
              : "",
            hasDiabetes: data.hasDiabetes,
            hasKidneyDisease: data.hasKidneyDisease,
            hasFluidRestriction: data.fluidRestriction !== null,
            fluidRestriction:
              data.fluidRestriction === null
                ? ""
                : String(data.fluidRestriction),
            hasConsented: true,
          }
        : EMPTY_FORM,
    )
  }, [form, healthProfile.isSuccess, healthProfile.data])

  const setField = <Key extends keyof HealthForm>(
    key: Key,
    value: HealthForm[Key],
  ) => {
    setForm(current => (current ? { ...current, [key]: value } : current))
    setErrors({})
  }

  const values = form ?? EMPTY_FORM
  const isPregnant = values.reproductiveStatus === "PREGNANT"
  const isFemale = profile.data?.biologicalSex === "FEMALE"

  const save = () => {
    if (!values.hasConsented) {
      toast.error(HEALTH_PROFILE_COPY.errors.consent)
      return
    }

    const pregnancyDueDate = isPregnant ? parseInputDate(values.dueDate) : null
    const fluidRestriction = values.hasFluidRestriction
      ? parseDecimal(values.fluidRestriction)
      : null

    if (isPregnant && !pregnancyDueDate) {
      setErrors({ dueDate: HEALTH_PROFILE_COPY.errors.dueDate })
      return
    }

    if (
      fluidRestriction !== null &&
      (Number.isNaN(fluidRestriction) || fluidRestriction <= 0)
    ) {
      setErrors({
        fluidRestriction: HEALTH_PROFILE_COPY.errors.fluidRestriction,
      })
      return
    }

    upsertHealthProfile.mutate(
      {
        hasConsented: true,
        reproductiveStatus: values.reproductiveStatus,
        pregnancyDueDate,
        hasDiabetes: values.hasDiabetes,
        hasKidneyDisease: values.hasKidneyDisease,
        fluidRestriction,
      },
      {
        onSuccess: () => {
          toast.success(HEALTH_PROFILE_COPY.saved)
          router.back()
        },
        onError: error => {
          const field =
            error instanceof ApiError
              ? FIELD_ERROR_CODES[error.code]
              : undefined

          if (field) {
            setErrors({ [field]: HEALTH_PROFILE_COPY.errors[field] })
            return
          }

          toast.error(error.message)
        },
      },
    )
  }

  const remove = () =>
    deleteHealthProfile.mutate(undefined, {
      onSuccess: () => {
        setIsRemoveOpen(false)
        toast.success(HEALTH_PROFILE_COPY.removed)
        router.back()
      },
      onError: error => toast.error(error.message),
    })

  return {
    onBack: router.back,
    isLoading: !form && !healthProfile.error,
    errorMessage: healthProfile.error?.message ?? null,
    onRetry: healthProfile.refetch,
    showsReproductiveStatus: isFemale,
    reproductiveStatus: {
      value: values.reproductiveStatus,
      options: REPRODUCTIVE_STATUSES.map(status => ({
        value: status,
        label: REPRODUCTIVE_STATUS_LABELS[status],
      })),
      onChange: (status: ReproductiveStatus) =>
        setField("reproductiveStatus", status),
    },
    dueDate: {
      isVisible: isPregnant,
      value: values.dueDate,
      error: errors.dueDate,
      onChangeText: (value: string) =>
        setField("dueDate", maskInputDate(value)),
    },
    conditions: {
      hasDiabetes: values.hasDiabetes,
      hasKidneyDisease: values.hasKidneyDisease,
      hasFluidRestriction: values.hasFluidRestriction,
      onChangeDiabetes: (value: boolean) => setField("hasDiabetes", value),
      onChangeKidneyDisease: (value: boolean) =>
        setField("hasKidneyDisease", value),
      onChangeFluidRestriction: (value: boolean) =>
        setField("hasFluidRestriction", value),
    },
    fluidRestriction: {
      isVisible: values.hasFluidRestriction,
      value: values.fluidRestriction,
      unit: units.volume,
      error: errors.fluidRestriction,
      onChangeText: (value: string) => setField("fluidRestriction", value),
    },
    consent: {
      value: values.hasConsented,
      onChange: (value: boolean) => setField("hasConsented", value),
    },
    canSave: values.hasConsented,
    isSaving: upsertHealthProfile.isPending,
    onSave: save,
    canRemove: healthProfile.data !== null && healthProfile.data !== undefined,
    onRemove: () => setIsRemoveOpen(true),
    removeSheet: {
      isVisible: isRemoveOpen,
      isLoading: deleteHealthProfile.isPending,
      onClose: () => setIsRemoveOpen(false),
      onConfirm: remove,
    },
  }
}

export type HealthProfileEditorState = ReturnType<typeof useHealthProfileEditor>

export default useHealthProfileEditor
