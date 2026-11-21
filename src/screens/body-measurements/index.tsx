import { addDays, subDays } from "date-fns"
import { Ruler } from "lucide-react-native"
import { type ReactNode, useEffect, useMemo, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { HistoryHint } from "@/components/common/HistoryHint"
import { ChipGroup } from "@/components/common/Input"
import { Screen } from "@/components/common/Layout"
import { Text } from "@/components/common/Text"
import { MeasurementComparison } from "@/components/screens/body-measurement/MeasurementComparison"
import { MeasurementInsight } from "@/components/screens/body-measurement/MeasurementInsight"
import { NewBodyMeasurementForm } from "@/components/screens/body-measurement/NewBodyMeasurementForm"
import { PeriodPills } from "@/components/screens/progress/PeriodPills"
import { MEASUREMENT_INTERVAL_DAYS } from "@/constants/body-measurement-guide"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/constants/labels"
import {
  CHART_MIN_RECORDS,
  MEASUREMENT_COMPARISON_LIMIT,
  MEASUREMENT_COMPARISON_MAX_GROUPS,
} from "@/constants/progress-history"
import { fonts, spacing } from "@/constants/theme"
import { DEFAULT_UNIT_SYSTEM, UNIT_LABELS } from "@/constants/units"
import { PROGRESS_COPY } from "@/copies/screens/progress"
import {
  BODY_MEASUREMENT_SITES,
  type BodyMeasurementSite,
} from "@/enums/body-measurement"
import { useColorSlots } from "@/hooks/charts/use-color-slots"
import { useBodyMeasurementsEvolution } from "@/hooks/queries/body-measurement/use-body-measurements-evolution"
import { useLatestBodyMeasurementLog } from "@/hooks/queries/body-measurement/use-latest-body-measurement-log"
import { useSuggestedMuscles } from "@/hooks/queries/body-measurement/use-suggested-muscles"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { formatInTimezone } from "@/utils/dates/format-in-timezone"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { describeMeasurementProgress } from "@/utils/progress/describe-measurement-progress"
import { getDeltaTone } from "@/utils/progress/get-delta-tone"

const { measurements: COPY } = PROGRESS_COPY
const PERIODS = COPY.periods
const CARD_RADIUS = 24
type Period = (typeof PERIODS)[number]["value"]

type Props = {
  header: ReactNode
}

export const BodyMeasurementScreen = ({ header }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const today = nowInTimezone()
  const [period, setPeriod] = useState<Period>("90")
  const seriesColors = colors.chart.series
  const { selected, slotOf, toggle, reset } =
    useColorSlots<BodyMeasurementSite>(MEASUREMENT_COMPARISON_LIMIT)
  const latest = useLatestBodyMeasurementLog()
  const suggested = useSuggestedMuscles()
  const { data: me } = useMe()
  const profile = useProfile(me.id)

  useEffect(() => {
    if (selected.length || latest.isPending || suggested.isPending) {
      return
    }

    const fromLatest = latest.data?.measurements.map(m => m.site) ?? []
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
    period === "all" ? undefined : toApiDate(subDays(today, Number(period)))
  const evolution = useBodyMeasurementsEvolution(selected, from)

  const available = useMemo(() => {
    const measured = new Set(latest.data?.measurements.map(m => m.site))
    return [...BODY_MEASUREMENT_SITES].sort(
      (a, b) => Number(measured.has(b)) - Number(measured.has(a)),
    )
  }, [latest.data])

  const refetch = () => {
    latest.refetch()
    suggested.refetch()
    evolution.refetch()
  }

  if (latest.isPending || suggested.isPending) {
    return (
      <Screen withDock contentStyle={styles.content}>
        {header}
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (latest.isError) {
    return (
      <Screen
        withDock
        contentStyle={styles.content}
        onRefresh={refetch}
        refreshing={latest.isRefetching}
      >
        {header}
        <ErrorState message={latest.error.message} onRetry={refetch} />
      </Screen>
    )
  }

  const sites = (evolution.data?.sites ?? []).filter(
    site => site.history.length,
  )

  const labels = [
    ...new Set(
      sites.flatMap(site =>
        site.history.map(history => history.date.slice(0, 10)),
      ),
    ),
  ].sort()

  const hasChart = labels.length >= CHART_MIN_RECORDS

  const comparedDays = labels.slice(-MEASUREMENT_COMPARISON_MAX_GROUPS)
  const comparedDates = comparedDays.map(day =>
    formatApiDate(day, CHART_DATE_FORMAT),
  )
  const isTruncated = labels.length > comparedDays.length

  const lengthUnit =
    UNIT_LABELS[
      evolution.data?.unitSystem ??
        latest.data?.unitSystem ??
        DEFAULT_UNIT_SYSTEM
    ].length

  const comparisonSeries = sites.map(site => {
    const valuesByDay = new Map(
      site.history.map(history => [history.date.slice(0, 10), history.value]),
    )
    const values = comparedDays.map(day => valuesByDay.get(day) ?? null)
    const baseline = values.find(value => value !== null) ?? null

    return {
      site: site.site,
      label: BODY_MEASUREMENT_SITE_LABELS[site.site],
      color: seriesColors[slotOf(site.site)],
      unit: lengthUnit,
      values,
      variations: values.map(value =>
        value === null || baseline === null
          ? null
          : Number((value - baseline).toFixed(1)),
      ),
    }
  })

  const insight = describeMeasurementProgress({
    goal: profile.data?.goal,
    changes: comparisonSeries.flatMap(item => {
      const difference = item.variations
        .filter(variation => variation !== null)
        .at(-1)

      return difference === undefined || difference === 0
        ? []
        : [{ site: item.site, difference }]
    }),
  })

  const getNextMeasurementHint = () => {
    if (!latest.data) return undefined

    const nextMeasurementDate = addDays(
      parseApiDate(latest.data.date),
      MEASUREMENT_INTERVAL_DAYS,
    )

    if (nextMeasurementDate <= today) return "Você já pode medir de novo"

    return `Próxima medição a partir de ${formatInTimezone(nextMeasurementDate, CHART_DATE_FORMAT)}`
  }

  return (
    <Screen
      withDock
      contentStyle={styles.content}
      onRefresh={refetch}
      refreshing={latest.isRefetching || evolution.isRefetching}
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
            onRetry={() => evolution.refetch()}
          />
        ) : labels.length === 0 && !latest.data ? (
          <HistoryHint.Root icon={Ruler}>
            <HistoryHint.Title>Acompanhe suas medidas</HistoryHint.Title>
            <HistoryHint.Description>
              Registre suas medidas logo abaixo. Repita a cada 2 a 4 semanas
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
              Escolha um período maior acima ou registre novas medidas logo
              abaixo.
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
                getTone={({ site, difference }) =>
                  getDeltaTone({
                    goal: profile.data?.goal,
                    difference,
                    kind: "measurement",
                    site,
                  })
                }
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
          options={available.map(site => ({
            value: site,
            label: BODY_MEASUREMENT_SITE_LABELS[site],
          }))}
          selected={selected}
          onToggle={toggle}
          max={MEASUREMENT_COMPARISON_LIMIT}
          collapsedCount={4}
          getAccentColor={site =>
            selected.includes(site) ? seriesColors[slotOf(site)] : undefined
          }
        />
      </View>

      <NewBodyMeasurementForm
        sites={selected.length ? selected : available.slice(0, 4)}
        olderBodyMeasurements={Object.fromEntries(
          (latest.data?.measurements ?? []).map(measurement => [
            measurement.site,
            measurement.value,
          ]),
        )}
        lastMeasuredAt={
          latest.data
            ? formatApiDate(latest.data.date, CHART_DATE_FORMAT)
            : undefined
        }
        nextMeasurementHint={getNextMeasurementHint()}
      />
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
})
