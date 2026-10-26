import { subDays } from "date-fns"
import { Ruler } from "lucide-react-native"
import { useEffect, useMemo, useState } from "react"
import { View } from "react-native"
import { AppTopbar } from "@/components/AppTopbar"
import { NewBodyMeasurementForm } from "@/components/body-measurement/NewBodyMeasurementForm"
import { LineChart } from "@/components/Charts"
import { Badge, EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { ChipGroup, SegmentedTabs } from "@/components/Input"
import { KeyValueRow, PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { BODY_MEASUREMENT_SITE_LABELS } from "@/constants/labels"
import { useTheme } from "@/contexts/theme"
import { BODY_MEASUREMENT_SITES, type BodyMeasurementSite } from "@/enums/body-measurement"
import { useColorSlots } from "@/hooks/charts/use-color-slots"
import { useBodyMeasurementsEvolution } from "@/hooks/queries/body-measurement/use-body-measurements-evolution"
import { useLatestBodyMeasurementLog } from "@/hooks/queries/body-measurement/use-latest-body-measurement-log"
import { useSuggestedMuscles } from "@/hooks/queries/body-measurement/use-suggested-muscles"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatCm } from "@/utils/numbers/format-cm"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatSigned } from "@/utils/numbers/format-signed"

const PERIODS = [
  { value: "30", label: "30d" },
  { value: "90", label: "90d" },
  { value: "all", label: "Tudo" },
] as const
type Period = (typeof PERIODS)[number]["value"]

export default function BodyMeasurementScreen() {
  const { colors, spacing } = useTheme()
  const today = nowInTimezone()
  const [period, setPeriod] = useState<Period>("90")
  const seriesColors = colors.chart.series
  const { selected, slotOf, toggle, reset } = useColorSlots<BodyMeasurementSite>(seriesColors.length)
  const latest = useLatestBodyMeasurementLog()
  const suggested = useSuggestedMuscles()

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

  const header = (
    <PageHeader
      eyebrow="Medidas corporais"
      title="Suas medidas"
      subtitle="Acompanhe a evolução de cada músculo. Meça sempre no mesmo horário, sem apertar a fita."
    />
  )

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

      <Panel.Container>
        <Panel.Header title="Evolução" />
        <SegmentedTabs fullWidth options={[...PERIODS]} value={period} onChange={setPeriod} />

        <ChipGroup
          label="Músculos para comparar"
          itemsName="músculos"
          options={available.map(site => ({ value: site, label: BODY_MEASUREMENT_SITE_LABELS[site] }))}
          selected={selected}
          onToggle={toggle}
          max={seriesColors.length}
        />

        {selected.length === 0 ? (
          <EmptyState variant="inline" icon={Ruler} title="Selecione ao menos um músculo para ver o gráfico." />
        ) : evolution.isPending ? (
          <ScreenSkeleton cards={1} />
        ) : evolution.isError ? (
          <ErrorState message={evolution.error.message} onRetry={() => evolution.refetch()} />
        ) : labels.length === 0 ? (
          <EmptyState variant="inline" icon={Ruler} title="Nenhuma medida registrada neste período." />
        ) : (
          <LineChart
            labels={labels.map(d => formatApiDate(d, CHART_DATE_FORMAT))}
            series={series}
            formatValue={v => formatCm(v)}
          />
        )}
      </Panel.Container>

      {sites.length ? (
        <Panel.Container>
          <Panel.Header title="Resumo por músculo" description="Primeira → última medição do período" />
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
                    borderRadius: 5,
                    backgroundColor: seriesColors[slotOf(site.site)],
                  }}
                />
                <View style={{ flex: 1 }}>
                  <Text variant="bodyStrong">{BODY_MEASUREMENT_SITE_LABELS[site.site]}</Text>
                  <Text variant="caption" tone="muted">
                    {formatDecimal(site.summary.initialValueInCm)} → {formatCm(site.summary.currentValueInCm)}
                  </Text>
                </View>
                <Badge
                  label={formatSigned(site.summary.differenceInCm, "cm")}
                  tone={
                    site.summary.differenceInCm === 0
                      ? "neutral"
                      : site.summary.differenceInCm > 0
                        ? "brand"
                        : "warning"
                  }
                />
              </View>
            ) : null,
          )}
        </Panel.Container>
      ) : null}

      <NewBodyMeasurementForm
        sites={selected.length ? selected : available.slice(0, 4)}
        olderBodyMeasurements={Object.fromEntries((latest.data?.measurements ?? []).map(m => [m.site, m.valueInCm]))}
      />

      <Panel.Container>
        <Panel.Header
          title="Última medição"
          description={latest.data ? formatApiDate(latest.data.date, "PPP") : undefined}
        />
        {latest.data?.measurements.length ? (
          <View>
            {latest.data.measurements.map((m, i) => (
              <KeyValueRow
                key={m.id}
                first={i === 0}
                label={BODY_MEASUREMENT_SITE_LABELS[m.site]}
                value={formatCm(m.valueInCm)}
              />
            ))}
          </View>
        ) : (
          <EmptyState variant="inline" icon={Ruler} title="Você ainda não registrou nenhuma medida." />
        )}
      </Panel.Container>
    </Screen>
  )
}
