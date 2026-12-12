import { router } from "expo-router"
import { useState } from "react"
import {
  BODY_MEASUREMENT_SITE_TIPS,
  DEFAULT_MEASUREMENT_FLOW_SITES,
} from "@/constants/body-measurement-guide"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/constants/labels"
import type { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import { toast } from "@/infrastructure/lib/toast"
import { NEW_MEASUREMENT_COPY as COPY } from "@/presentation/copies/screens/new-measurement"
import { useCreateMeasurement } from "@/presentation/hooks/data/body-measurement/use-create-measurement"
import { useLatestBodyMeasurementLog } from "@/presentation/hooks/data/body-measurement/use-latest-body-measurement-log"
import { useSuggestedMuscles } from "@/presentation/hooks/data/body-measurement/use-suggested-muscles"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { measurementText } from "@/presentation/schemas/profile"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

const SHORT_DATE_FORMAT = "d MMM"

type MeasurementValues = Partial<Record<BodyMeasurementSite, string>>

const useNewMeasurement = () => {
  const latest = useLatestBodyMeasurementLog()
  const suggested = useSuggestedMuscles()
  const { unitSystem, units } = useUnitSystem()
  const create = useCreateMeasurement()
  const [index, setIndex] = useState(0)
  const [values, setValues] = useState<MeasurementValues>({})
  const [error, setError] = useState<string>()

  const latestSites = latest.data?.measurements.map(item => item.site) ?? []
  const suggestedSites = suggested.data ?? []
  const getSites = () => {
    if (latestSites.length) return latestSites
    if (suggestedSites.length) return suggestedSites
    return DEFAULT_MEASUREMENT_FLOW_SITES
  }
  const sites = getSites()
  const site = sites[Math.min(index, sites.length - 1)]
  const isLast = index >= sites.length - 1
  const previous = latest.data?.measurements.find(item => item.site === site)

  const submit = (nextValues: MeasurementValues) => {
    if (create.isPending) return

    const filledSites = sites.filter(item => nextValues[item]?.trim())

    if (!filledSites.length) {
      toast.error(COPY.empty)
      return
    }

    create.mutate(
      {
        date: toApiDate(nowInTimezone()),
        measurements: filledSites.map(item => ({
          site: item,
          value: parseDecimal(nextValues[item] ?? ""),
        })),
      },
      {
        onSuccess: () => {
          toast.success(COPY.saved)
          router.back()
        },
        onError: mutationError => toast.error(mutationError.message),
      },
    )
  }

  const advance = (nextValues: MeasurementValues) => {
    setError(undefined)

    if (isLast) {
      submit(nextValues)
      return
    }

    setIndex(current => current + 1)
  }

  const onNext = () => {
    const value = values[site]?.trim()

    if (value) {
      const result = measurementText(unitSystem).safeParse(value)

      if (!result.success) {
        setError(result.error.issues[0]?.message)
        return
      }
    }

    advance(values)
  }

  const onSkip = () => {
    const nextValues = { ...values, [site]: "" }
    setValues(nextValues)
    advance(nextValues)
  }

  const describeLast = () => {
    if (!previous || !latest.data) return COPY.firstTime

    return COPY.describeLast(
      `${formatDecimal(previous.value)} ${units.length}`,
      formatApiDate(latest.data.date, SHORT_DATE_FORMAT),
    )
  }

  return {
    onClose: router.back,
    isLoading: latest.isPending || suggested.isPending,
    steps: sites.map((item, position) => ({
      site: item,
      isReached: position <= index,
    })),
    position: COPY.describePosition(index + 1, sites.length),
    name: BODY_MEASUREMENT_SITE_LABELS[site],
    tip: BODY_MEASUREMENT_SITE_TIPS[site],
    field: {
      value: values[site] ?? "",
      placeholder: previous ? formatDecimal(previous.value) : "0",
      unit: units.length,
      error,
      last: describeLast(),
      accessibilityLabel: COPY.describeInputLabel(
        BODY_MEASUREMENT_SITE_LABELS[site],
        units.length,
      ),
      onChangeText: (text: string) => {
        setError(undefined)
        setValues(current => ({ ...current, [site]: text }))
      },
      onSubmitEditing: onNext,
    },
    nextLabel: isLast ? COPY.save : COPY.next,
    isSaving: create.isPending,
    onNext,
    onSkip,
  }
}

export type NewMeasurementState = ReturnType<typeof useNewMeasurement>

export default useNewMeasurement
