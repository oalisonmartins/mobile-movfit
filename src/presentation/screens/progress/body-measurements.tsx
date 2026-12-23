import { addDays, subDays } from "date-fns"
import { Ruler } from "lucide-react-native"
import { type ReactNode, useEffect, useMemo, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  BODY_MEASUREMENT_SITES,
  type BodyMeasurementSite,
  MEASUREMENT_INTERVAL_DAYS,
} from "@/application/adapters/body-measurement"
import { getDeltaTone } from "@/application/adapters/progress"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/application/adapters/units"
import { formatApiDate } from "@/application/helpers/dates/format-api-date"
import { formatInTimezone } from "@/application/helpers/dates/format-in-timezone"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { parseApiDate } from "@/application/helpers/dates/parse-api-date"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { useGetBodyMeasurementsEvolution } from "@/application/hooks/data/body-measurement/use-get-body-measurements-evolution"
import { useGetLatestBodyMeasurementLog } from "@/application/hooks/data/body-measurement/use-get-latest-body-measurement-log"
import { useGetSuggestedMuscles } from "@/application/hooks/data/body-measurement/use-get-suggested-muscles"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { MeasurementComparison } from "@/presentation/components/screens/body-measurement/measurement-comparison"
import { MeasurementInsight } from "@/presentation/components/screens/body-measurement/measurement-insight"
import { PeriodPills } from "@/presentation/components/screens/progress/period-pills"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/presentation/constants/labels"
import {
  CHART_MIN_RECORDS,
  MEASUREMENT_COMPARISON_LIMIT,
  MEASUREMENT_COMPARISON_MAX_GROUPS,
} from "@/presentation/constants/progress-history"
import { PROGRESS_COPY } from "@/presentation/copies/screens/progress"
import { describeMeasurementProgress } from "@/presentation/helpers/progress/describe-measurement-progress"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/shared/components/feedback"
import { HistoryHint } from "@/shared/components/history-hint"
import { ChipGroup } from "@/shared/components/input"
import { Screen } from "@/shared/components/layout"
import { Text } from "@/shared/components/text"
import { CHART_DATE_FORMAT } from "@/shared/constants/date-formats"
import { useColorSlots } from "@/shared/hooks/charts/use-color-slots"
import { fonts, spacing } from "@/shared/theme"

const { measurements: COPY } = PROGRESS_COPY
const PERIODS = COPY.periods
const CARD_RADIUS = 24
type Period = (typeof PERIODS)[number]["value"]

interface BodyMeasurementScreenProps {
  header: ReactNode
}

export function BodyMeasurementScreen({ header }: BodyMeasurementScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const today = nowInTimezone()
  const [period, setPeriod] = useState<Period>("90")
  const seriesColors = colors.chart.series
  const { selected, slotOf, toggle, reset } =
    useColorSlots<BodyMeasurementSite>(MEASUREMENT_COMPARISON_LIMIT)
  const latest = useGetLatestBodyMeasurementLog()
  const suggested = useGetSuggestedMuscles()
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)

  useEffect(() => {
    if (selected.length || latest.isPending || suggested.isPending) {
      return
    }

    const fromLatest =
      latest.data?.measurements.map(m => {
        return m.site
      }) ?? []
    const initial = (
      fromLatest.length ? fromLatest : (suggested.data ?? [])
    ).slice(0, MEASUREMENT_COMPARISON_LIMIT)

    if (initial.length) {
      reset(initial)
    }
  }, [
    latest.isPending,
    latest.data,
    suggested.isPending,
    suggested.data,
    selected.length,
    reset,
  ])

  const from =
    period === "year" ? undefined : toApiDate(subDays(today, Number(period)))
  const evolution = useGetBodyMeasurementsEvolution(selected, from)

  const available = useMemo(() => {
    const measured = new Set(
      latest.data?.measurements.map(m => {
        return m.site
      }),
    )
    return [...BODY_MEASUREMENT_SITES].sort((a, b) => {
      return Number(measured.has(b)) - Number(measured.has(a))
    })
  }, [latest.data])

  function refetch() {
    latest.refetch()
    suggested.refetch()
    evolution.refetch()
  }

  if (latest.isPending || suggested.isPending) {
    return (
      <Screen hasDock contentStyle={styles.content}>
        {header}
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (latest.isError) {
    return (
      <Screen
        hasDock
        contentStyle={styles.content}
        onRefresh={refetch}
        isRefreshing={latest.isRefetching}
      >
        {header}
        <ErrorState message={latest.error.message} onRetry={refetch} />
      </Screen>
    )
  }

  const sites = (evolution.data?.sites ?? []).filter(site => {
    return site.history.length
  })

  const labels = [
    ...new Set(
      sites.flatMap(site => {
        return site.history.map(history => {
          return history.date.slice(0, 10)
        })
      }),
    ),
  ].sort()

  const hasChart = labels.length >= CHART_MIN_RECORDS

  const comparedDays = labels.slice(-MEASUREMENT_COMPARISON_MAX_GROUPS)
  const comparedDates = comparedDays.map(day => {
    return formatApiDate(day, CHART_DATE_FORMAT)
  })
  const isTruncated = labels.length > comparedDays.length

  const lengthUnit =
    UNIT_LABELS[
      evolution.data?.unitSystem ??
        latest.data?.unitSystem ??
        DEFAULT_UNIT_SYSTEM
    ].length

  const comparisonSeries = sites.map(site => {
    const valuesByDay = new Map(
      site.history.map(history => {
        return [history.date.slice(0, 10), history.value]
      }),
    )
    const values = comparedDays.map(day => {
      return valuesByDay.get(day) ?? null
    })
    const baseline =
      values.find(value => {
        return value !== null
      }) ?? null

    return {
      site: site.site,
      label: BODY_MEASUREMENT_SITE_LABELS[site.site],
      color: seriesColors[slotOf(site.site)],
      unit: lengthUnit,
      values,
      variations: values.map(value => {
        return value === null || baseline === null
          ? null
          : Number((value - baseline).toFixed(1))
      }),
    }
  })

  const insight = describeMeasurementProgress({
    goal: profile.data?.goal,
    changes: comparisonSeries.flatMap(item => {
      const difference = item.variations
        .filter(variation => {
          return variation !== null
        })
        .at(-1)

      return difference === undefined || difference === 0
        ? []
        : [{ site: item.site, difference }]
    }),
  })

  function getNextMeasurementHint() {
    if (!latest.data) {
      return undefined
    }

    const nextMeasurementDate = addDays(
      parseApiDate(latest.data.date),
      MEASUREMENT_INTERVAL_DAYS,
    )

    if (nextMeasurementDate <= today) {
      return "Você já pode medir de novo"
    }

    return `Próxima medição a partir de ${formatInTimezone(nextMeasurementDate, CHART_DATE_FORMAT)}`
  }

  return (
    <Screen
      hasDock
      contentStyle={styles.content}
      onRefresh={refetch}
      isRefreshing={latest.isRefetching || evolution.isRefetching}
    >
      {header}
      <View style={[styles.card, { backgroundColor: colors.surface.card }]}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitle}>
            <Text variant="bodyLg" style={styles.title}>
              {COPY.title}
            </Text>
            <Text variant="caption" tone="muted">
              {COPY.describeDescription(lengthUnit)}
            </Text>
          </View>
          <PeriodPills
            options={PERIODS}
            value={period}
            onChange={setPeriod}
            accessibilityLabel={COPY.periodLabel}
          />
        </View>

        {selected.length === 0 ? (
          <EmptyState
            variant="inline"
            icon={Ruler}
            title="Selecione ao menos um músculo para ver o gráfico."
          />
        ) : evolution.isPending ? (
          <ScreenSkeleton cards={1} />
        ) : evolution.isError ? (
          <ErrorState
            message={evolution.error.message}
            onRetry={() => {
              return evolution.refetch()
            }}
          />
        ) : labels.length === 0 && !latest.data ? (
          <HistoryHint.Root icon={Ruler}>
            <HistoryHint.Title>Acompanhe suas medidas</HistoryHint.Title>
            <HistoryHint.Description>
              Toque em Nova medição para registrar. Repita a cada 2 a 4 semanas
              para ver o que mudou em cada músculo.
            </HistoryHint.Description>
            <HistoryHint.Count
              current={0}
              goal={CHART_MIN_RECORDS}
              itemsName="medições"
            />
          </HistoryHint.Root>
        ) : labels.length === 0 ? (
          <HistoryHint.Root icon={Ruler} tone="neutral">
            <HistoryHint.Title>Nenhuma medição neste período</HistoryHint.Title>
            <HistoryHint.Description>
              Escolha um período maior acima ou toque em Nova medição.
            </HistoryHint.Description>
          </HistoryHint.Root>
        ) : !hasChart ? (
          <HistoryHint.Root icon={Ruler}>
            <HistoryHint.Title>Falta só mais uma medição</HistoryHint.Title>
            <HistoryHint.Description>
              {`Você mediu em ${formatApiDate(labels[0], CHART_DATE_FORMAT)}. Meça de novo daqui a 2 a 4 semanas, no mesmo horário, para comparar.`}
            </HistoryHint.Description>
            <HistoryHint.Count
              current={labels.length}
              goal={CHART_MIN_RECORDS}
              itemsName="medições"
            />
          </HistoryHint.Root>
        ) : (
          <>
            {insight ? (
              <MeasurementInsight
                message={insight.message}
                hasProgress={insight.hasProgress}
              />
            ) : null}
            <MeasurementComparison.Root
              key={period}
              dates={comparedDates}
              series={comparisonSeries}
            >
              <MeasurementComparison.Bars />
              <MeasurementComparison.Legend
                getTone={({ site, difference }) => {
                  return getDeltaTone({
                    goal: profile.data?.goal,
                    difference,
                    kind: "measurement",
                    site,
                  })
                }}
              />
            </MeasurementComparison.Root>
            {isTruncated ? (
              <Text variant="caption" tone="muted">
                {`Comparando as últimas ${MEASUREMENT_COMPARISON_MAX_GROUPS} medições do período.`}
              </Text>
            ) : null}
          </>
        )}

        <ChipGroup
          label="Comparar"
          itemsName="músculos"
          options={available.map(site => {
            return {
              value: site,
              label: BODY_MEASUREMENT_SITE_LABELS[site],
            }
          })}
          selected={selected}
          onToggle={toggle}
          max={MEASUREMENT_COMPARISON_LIMIT}
          collapsedCount={4}
          getAccentColor={site => {
            return selected.includes(site)
              ? seriesColors[slotOf(site)]
              : undefined
          }}
        />
      </View>

      {getNextMeasurementHint() ? (
        <Text variant="caption" tone="muted" style={styles.hint}>
          {getNextMeasurementHint()}
        </Text>
      ) : null}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[3],
    gap: spacing[4],
  },
  card: {
    gap: spacing[3],
    padding: spacing[4],
    borderRadius: CARD_RADIUS,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing[2],
  },
  cardTitle: {
    flex: 1,
    gap: spacing[0.5],
  },
  title: {
    fontFamily: fonts.extrabold,
  },
  hint: {
    textAlign: "center",
  },
})
