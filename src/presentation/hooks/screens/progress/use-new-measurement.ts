import { router } from "expo-router"
import { useState } from "react"
import type { BodyMeasurementSite } from "@/application/adapters/body-measurement"
import { formatApiDate } from "@/application/helpers/dates/format-api-date"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { useCreateMeasurement } from "@/application/hooks/data/body-measurement/use-create-measurement"
import { useGetLatestBodyMeasurementLog } from "@/application/hooks/data/body-measurement/use-get-latest-body-measurement-log"
import { useGetSuggestedMuscles } from "@/application/hooks/data/body-measurement/use-get-suggested-muscles"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import {
  BODY_MEASUREMENT_SITE_TIPS,
  DEFAULT_MEASUREMENT_FLOW_SITES,
} from "@/presentation/constants/body-measurement-guide"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/presentation/constants/labels"
import { NEW_MEASUREMENT_COPY as COPY } from "@/presentation/copies/screens/new-measurement"
import { bodyMeasurementTextSchema } from "@/presentation/schemas"
import { parseDecimal } from "@/shared/helpers/parse-decimal"
import { toast } from "@/shared/lib/toast"

const SHORT_DATE_FORMAT = "d MMM"

type MeasurementValues = Partial<Record<BodyMeasurementSite, string>>

export function useNewMeasurement() {
  const latest = useGetLatestBodyMeasurementLog()
  const suggested = useGetSuggestedMuscles()
  const { unitSystem, units } = useUnitSystem()
  const create = useCreateMeasurement()
  const [index, setIndex] = useState(0)
  const [values, setValues] = useState<MeasurementValues>({})
  const [error, setError] = useState<string>()

  const latestSites =
    latest.data?.measurements.map(item => {
      return item.site
    }) ?? []
  const suggestedSites = suggested.data ?? []
  function getSites() {
    if (latestSites.length) {
      return latestSites
    }
    if (suggestedSites.length) {
      return suggestedSites
    }
    return DEFAULT_MEASUREMENT_FLOW_SITES
  }
  const sites = getSites()
  const site = sites[Math.min(index, sites.length - 1)]
  const isLast = index >= sites.length - 1
  const previous = latest.data?.measurements.find(item => {
    return item.site === site
  })

  function submit(nextValues: MeasurementValues) {
    if (create.isPending) {
      return
    }

    const filledSites = sites.filter(item => {
      return nextValues[item]?.trim()
    })

    if (!filledSites.length) {
      toast.error(COPY.empty)
      return
    }

    create.mutate(
      {
        date: toApiDate(nowInTimezone()),
        measurements: filledSites.map(item => {
          return {
            site: item,
            value: parseDecimal(nextValues[item] ?? ""),
          }
        }),
      },
      {
        onSuccess: () => {
          toast.success(COPY.saved)
          router.back()
        },
        onError: mutationError => {
          return toast.error(mutationError.message)
        },
      },
    )
  }

  function advance(nextValues: MeasurementValues) {
    setError(undefined)

    if (isLast) {
      submit(nextValues)
      return
    }

    setIndex(current => {
      return current + 1
    })
  }

  function onNext() {
    const value = values[site]?.trim()

    if (value) {
      const result = bodyMeasurementTextSchema(unitSystem).safeParse(value)

      if (!result.success) {
        setError(result.error.issues[0]?.message)
        return
      }
    }

    advance(values)
  }

  function onSkip() {
    const nextValues = { ...values, [site]: "" }
    setValues(nextValues)
    advance(nextValues)
  }

  function describeLast() {
    if (!previous || !latest.data) {
      return COPY.firstTime
    }

    return COPY.describeLast(
      `${formatDecimal(previous.value)} ${units.length}`,
      formatApiDate(latest.data.date, SHORT_DATE_FORMAT),
    )
  }

  return {
    onClose: router.back,
    isLoading: latest.isPending || suggested.isPending,
    steps: sites.map((item, position) => {
      return {
        site: item,
        isReached: position <= index,
      }
    }),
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
        setValues(current => {
          return { ...current, [site]: text }
        })
      },
      onSubmitEditing: onNext,
    },
    nextLabel: isLast ? COPY.save : COPY.next,
    isSaving: create.isPending,
    onNext,
    onSkip,
  }
}

export type UseNewMeasurementReturn = ReturnType<typeof useNewMeasurement>
