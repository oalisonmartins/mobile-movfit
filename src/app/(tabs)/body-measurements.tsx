import { subDays } from "date-fns"
import { Ruler } from "lucide-react-native"
import { useEffect, useMemo, useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { ApiError } from "@/api/errors"
import { AppTopbar } from "@/components/AppTopbar"
import { Button } from "@/components/Button"
import { LineChart } from "@/components/Charts"
import { Badge, EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { ChipToggle, SegmentedTabs, UnitInput } from "@/components/Inputs"
import { KeyValueRow, PageHeader, Panel, PanelTitle, Screen } from "@/components/Layout"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { MUSCLE_LABELS } from "@/constants/labels"
import { useTheme } from "@/contexts/theme"
import type { EmphasizedMuscle } from "@/enums/workout"
import { useColorSlots } from "@/hooks/charts/use-color-slots"
import { useCreateMeasurement } from "@/hooks/mutations/body-measurement/use-create-measurement"
import { useLatestMeasurement } from "@/hooks/queries/body-measurement/use-latest-measurement"
import { useMeasurementEvolution } from "@/hooks/queries/body-measurement/use-measurement-evolution"
import { useSuggestedMuscles } from "@/hooks/queries/body-measurement/use-suggested-muscles"
import { measureText } from "@/schemas/profile"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { formatCm } from "@/utils/numbers/format-cm"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { formatSigned } from "@/utils/numbers/format-signed"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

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
  const { selected, isFull, slotOf, toggle, reset } = useColorSlots<EmphasizedMuscle>(seriesColors.length)
  const latest = useLatestMeasurement()
  const suggested = useSuggestedMuscles()

  useEffect(() => {
    if (selected.length || latest.isPending || suggested.isPending) return
    const fromLatest = latest.data?.measurements.map(m => m.muscle) ?? []
    const initial = (fromLatest.length ? fromLatest : (suggested.data?.suggestedMuscles ?? [])).slice(0, 3)
    if (initial.length) reset(initial)
  }, [latest.isPending, latest.data, suggested.isPending, suggested.data, selected.length, reset])

  const from = period === "all" ? undefined : toApiDate(subDays(today, Number(period)))
  const evolution = useMeasurementEvolution(selected, from)

  const available = useMemo(() => {
    const all = suggested.data?.availableMuscles ?? (Object.keys(MUSCLE_LABELS) as EmphasizedMuscle[])
    const measured = new Set(latest.data?.measurements.map(m => m.muscle))
    return [...all].sort((a, b) => Number(measured.has(b)) - Number(measured.has(a)))
  }, [suggested.data, latest.data])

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

  const muscles = (evolution.data?.muscles ?? []).filter(m => m.history.length)
  const labels = [...new Set(muscles.flatMap(m => m.history.map(h => h.date.slice(0, 10))))].sort()
  const series = muscles.map(m => ({
    key: m.muscle,
    label: MUSCLE_LABELS[m.muscle],
    color: seriesColors[slotOf(m.muscle)],
    values: labels.map(day => m.history.find(h => h.date.slice(0, 10) === day)?.valueInCm ?? null),
  }))

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={latest.isRefetching || evolution.isRefetching}>
      {header}

      <Panel>
        <PanelTitle title="Evolução" />
        <SegmentedTabs fullWidth options={[...PERIODS]} value={period} onChange={setPeriod} />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2] }}>
          {available.map(m => (
            <ChipToggle
              key={m}
              label={MUSCLE_LABELS[m]}
              selected={selected.includes(m)}
              onPress={() => {
                if (isFull && !selected.includes(m)) {
                  toast.error(`Compare até ${seriesColors.length} músculos por vez`)
                  return
                }
                toggle(m)
              }}
            />
          ))}
        </View>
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
      </Panel>

      {muscles.length ? (
        <Panel>
          <PanelTitle title="Resumo por músculo" description="Primeira → última medição do período" />
          {muscles.map((m, i) =>
            m.summary ? (
              <View
                key={m.muscle}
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
                    backgroundColor: seriesColors[slotOf(m.muscle)],
                  }}
                />
                <View style={{ flex: 1 }}>
                  <Text variant="bodyStrong">{MUSCLE_LABELS[m.muscle]}</Text>
                  <Text variant="caption" tone="muted">
                    {formatDecimal(m.summary.initialValueInCm)} → {formatCm(m.summary.currentValueInCm)}
                  </Text>
                </View>
                <Badge
                  label={formatSigned(m.summary.differenceInCm, "cm")}
                  tone={m.summary.differenceInCm === 0 ? "neutral" : m.summary.differenceInCm > 0 ? "brand" : "warning"}
                />
              </View>
            ) : null,
          )}
        </Panel>
      ) : null}

      <NewMeasurementForm
        muscles={selected.length ? selected : available.slice(0, 4)}
        previous={Object.fromEntries((latest.data?.measurements ?? []).map(m => [m.muscle, m.valueInCm]))}
      />

      <Panel>
        <PanelTitle
          title="Última medição"
          description={latest.data ? formatApiDate(latest.data.date, "PPP") : undefined}
        />
        {latest.data?.measurements.length ? (
          <View>
            {latest.data.measurements.map((m, i) => (
              <KeyValueRow key={m.id} first={i === 0} label={MUSCLE_LABELS[m.muscle]} value={formatCm(m.valueInCm)} />
            ))}
          </View>
        ) : (
          <EmptyState variant="inline" icon={Ruler} title="Você ainda não registrou nenhuma medida." />
        )}
      </Panel>
    </Screen>
  )
}

function NewMeasurementForm({
  muscles,
  previous,
}: {
  muscles: EmphasizedMuscle[]
  previous: Partial<Record<EmphasizedMuscle, number>>
}) {
  const { spacing } = useTheme()
  const create = useCreateMeasurement()
  const [values, setValues] = useState<Partial<Record<EmphasizedMuscle, string>>>({})
  const [errors, setErrors] = useState<Partial<Record<EmphasizedMuscle, string>>>({})

  const submit = () => {
    const filled = muscles.filter(m => values[m]?.trim())
    const nextErrors: typeof errors = {}
    for (const m of filled) {
      const r = measureText.safeParse(values[m])
      if (!r.success) nextErrors[m] = r.error.issues[0]?.message
    }
    setErrors(nextErrors)
    if (!filled.length) {
      toast.error("Informe ao menos uma medida")
      return
    }
    if (Object.keys(nextErrors).length) return
    create.mutate(
      {
        date: toApiDate(nowInTimezone()),
        measurements: filled.map(m => ({ muscle: m, valueInCm: parseDecimal(values[m] ?? "") })),
      },
      {
        onSuccess: () => {
          toast.success("Medidas registradas")
          setValues({})
        },
        onError: e =>
          toast.error(
            e instanceof ApiError && e.status >= 500 ? "Alguma dessas medidas já foi registrada hoje." : e.message,
          ),
      },
    )
  }

  return (
    <Panel>
      <PanelTitle title="Nova medição" description="Os valores anteriores aparecem como referência." />
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[3] }}>
        {muscles.map(m => (
          <View key={m} style={{ width: "47.5%" }}>
            <UnitInput
              label={MUSCLE_LABELS[m]}
              unit="cm"
              placeholder={previous[m] !== undefined ? formatDecimal(previous[m]) : "0"}
              value={values[m] ?? ""}
              onChangeText={t => setValues(v => ({ ...v, [m]: t }))}
              error={errors[m]}
            />
          </View>
        ))}
      </View>
      <Button label="Salvar medição" onPress={submit} loading={create.isPending} fullWidth />
    </Panel>
  )
}
