import { subDays } from "date-fns"
import { Ruler } from "lucide-react-native"
import { useEffect, useMemo, useState } from "react"
import { View } from "react-native"
import { AppTopbar } from "@/components/AppTopbar"
import { NewBodyMeasurementForm } from "@/components/body-measurement/NewBodyMeasurementForm"
import { Chart } from "@/components/Charts"
import { Delta } from "@/components/Delta"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { HistoryHint } from "@/components/HistoryHint"
import { ChipGroup, SegmentedTabs } from "@/components/Input"
import { PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/constants/labels"
import { CHART_MIN_RECORDS } from "@/constants/progress-history"
import { useTheme } from "@/contexts/theme"
import { BODY_MEASUREMENT_SITES, type BodyMeasurementSite } from "@/enums/body-measurement"
import { useColorSlots } from "@/hooks/charts/use-color-slots"
import { useBodyMeasurementsEvolution } from "@/hooks/queries/body-measurement/use-body-measurements-evolution"
import { useLatestBodyMeasurementLog } from "@/hooks/queries/body-measurement/use-latest-body-measurement-log"
import { useSuggestedMuscles } from "@/hooks/queries/body-measurement/use-suggested-muscles"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatCm } from "@/utils/numbers/format-cm"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { getDeltaTone } from "@/utils/progress/get-delta-tone"

const PERIODS = [
  { value: "30", label: "30d" },
  { value: "90", label: "90d" },
  { value: "all", label: "Tudo" },
] as const
type Period = (typeof PERIODS)[number]["value"]

export default function BodyMeasurementScreen() {
  const { colors, spacing, radii } = useTheme()
  const today = nowInTimezone()
  const [period, setPeriod] = useState<Period>("90")
  const seriesColors = colors.chart.series
  const { selected, slotOf, toggle, reset } = useColorSlots<BodyMeasurementSite>(seriesColors.length)
  const latest = useLatestBodyMeasurementLog()
  const suggested = useSuggestedMuscles()
  const { data: me } = useMe()
  const profile = useProfile(me.id)

  useEffect(() => {
    if (selected.length || latest.isPending || suggested.isPending) {
      return
    }

    const fromLatest = latest.data?.measurements.map(m => m.site) ?? []
    const initial = (fromLatest.length ? fromLatest : (suggested.data ?? [])).slice(0, 3)

    if (initial.length) {
      reset(initial)
    }
  }, [latest.isPending, latest.data, suggested.isPending, suggested.data, selected.length, reset])

  const from = period === "all" ? undefined : toApiDate(subDays(today, Number(period)))
  const evolution = useBodyMeasurementsEvolution(selected, from)

  const available = useMemo(() => {
    const measured = new Set(latest.data?.measurements.map(m => m.site))
    return [...BODY_MEASUREMENT_SITES].sort((a, b) => Number(measured.has(b)) - Number(measured.has(a)))
  }, [latest.data])

  const refetch = () => {
    latest.refetch()
    suggested.refetch()
    evolution.refetch()
  }

  const header = <PageHeader title="Medidas" />

  if (latest.isPending || suggested.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (latest.isError) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={latest.isRefetching}>
        {header}
        <ErrorState message={latest.error.message} onRetry={refetch} />
      </Screen>
    )
  }

  const sites = (evolution.data?.sites ?? []).filter(site => site.history.length)

  const labels = [...new Set(sites.flatMap(site => site.history.map(history => history.date.slice(0, 10))))].sort()

  const series = sites.map(site => ({
    key: site.site,
    label: BODY_MEASUREMENT_SITE_LABELS[site.site],
    color: seriesColors[slotOf(site.site)],
    values: labels.map(day => site.history.find(history => history.date.slice(0, 10) === day)?.valueInCm ?? null),
  }))

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={latest.isRefetching || evolution.isRefetching}>
      {header}

      <Panel.Root>
        <Panel.Header title="Evolução" />
        <SegmentedTabs fullWidth options={[...PERIODS]} value={period} onChange={setPeriod} />

        {selected.length === 0 ? (
          <EmptyState variant="inline" icon={Ruler} title="Selecione ao menos um músculo para ver o gráfico." />
        ) : evolution.isPending ? (
          <ScreenSkeleton cards={1} />
        ) : evolution.isError ? (
          <ErrorState message={evolution.error.message} onRetry={() => evolution.refetch()} />
        ) : labels.length === 0 && !latest.data ? (
          <HistoryHint.Root icon={Ruler}>
            <HistoryHint.Title>Acompanhe suas medidas</HistoryHint.Title>
            <HistoryHint.Description>
              Registre suas medidas logo abaixo. Repita a cada 2 a 4 semanas para ver o que mudou em cada músculo.
            </HistoryHint.Description>
            <HistoryHint.Count current={0} goal={CHART_MIN_RECORDS} itemsName="medições" />
          </HistoryHint.Root>
        ) : labels.length === 0 ? (
          <HistoryHint.Root icon={Ruler} tone="neutral">
            <HistoryHint.Title>Nenhuma medição neste período</HistoryHint.Title>
            <HistoryHint.Description>
              Escolha um período maior acima ou registre novas medidas logo abaixo.
            </HistoryHint.Description>
          </HistoryHint.Root>
        ) : labels.length < CHART_MIN_RECORDS ? (
          <HistoryHint.Root icon={Ruler}>
            <HistoryHint.Title>Falta só mais uma medição</HistoryHint.Title>
            <HistoryHint.Description>
              {`Você mediu em ${formatApiDate(labels[0], CHART_DATE_FORMAT)}. Meça de novo daqui a 2 a 4 semanas, no mesmo horário, para comparar.`}
            </HistoryHint.Description>
            <HistoryHint.Count current={labels.length} goal={CHART_MIN_RECORDS} itemsName="medições" />
          </HistoryHint.Root>
        ) : (
          <Chart.Root
            height={240}
            labels={labels.map(day => formatApiDate(day, CHART_DATE_FORMAT))}
            values={series.flatMap(item => item.values)}
            accessibilityLabel={`Gráfico de medidas com ${series.length} séries`}
          >
            <Chart.Plot>
              <Chart.Grid />
              <Chart.XAxis />
              <Chart.Cursor />
              {series.map(item => (
                <Chart.Line key={item.key} values={item.values} color={item.color} />
              ))}
              {series.map(item => (
                <Chart.Marker key={item.key} values={item.values} color={item.color} />
              ))}
            </Chart.Plot>
            <Chart.Tooltip series={series} formatValue={value => formatCm(value)} />
          </Chart.Root>
        )}

        <ChipGroup
          label="Comparar"
          itemsName="músculos"
          options={available.map(site => ({ value: site, label: BODY_MEASUREMENT_SITE_LABELS[site] }))}
          selected={selected}
          onToggle={toggle}
          max={seriesColors.length}
          collapsedCount={4}
          getAccentColor={site => (selected.includes(site) ? seriesColors[slotOf(site)] : undefined)}
        />
      </Panel.Root>

      {sites.length && labels.length >= CHART_MIN_RECORDS ? (
        <Panel.Root>
          <Panel.Header title="Resumo por músculo" description="No período selecionado" />
          {sites.map((site, i) =>
            site.summary ? (
              <View
                key={site.site}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing[3],
                  paddingTop: i === 0 ? 0 : spacing[3],
                  borderTopWidth: i === 0 ? 0 : 1,
                  borderTopColor: colors.surface.divider,
                }}
              >
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: radii.full,
                    backgroundColor: seriesColors[slotOf(site.site)],
                  }}
                />
                <View style={{ flex: 1 }}>
                  <Text variant="bodyStrong">{BODY_MEASUREMENT_SITE_LABELS[site.site]}</Text>
                  <Text variant="caption" tone="muted">
                    {formatDecimal(site.summary.initialValueInCm)} → {formatCm(site.summary.currentValueInCm)}
                  </Text>
                </View>
                <Delta
                  value={site.summary.differenceInCm}
                  unit="cm"
                  tone={getDeltaTone({
                    goal: profile.data?.goal,
                    difference: site.summary.differenceInCm,
                    kind: "measurement",
                    site: site.site,
                  })}
                />
              </View>
            ) : null,
          )}
        </Panel.Root>
      ) : null}

      <NewBodyMeasurementForm
        sites={selected.length ? selected : available.slice(0, 4)}
        olderBodyMeasurements={Object.fromEntries(
          (latest.data?.measurements ?? []).map(measurement => [measurement.site, measurement.valueInCm]),
        )}
        lastMeasuredAt={latest.data ? formatApiDate(latest.data.date, CHART_DATE_FORMAT) : undefined}
      />
    </Screen>
  )
}
