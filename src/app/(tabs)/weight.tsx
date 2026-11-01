import { format, subDays } from "date-fns"
import { BellRing, Scale } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { Button, IconButton } from "@/components/Button"
import { Chart } from "@/components/Charts"
import { Badge, EmptyState, ErrorState, ScreenSkeleton, type Tone } from "@/components/Feedback"
import { Input, SegmentedTabs, UnitInput } from "@/components/Input"
import { PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { WeightReminderSheet } from "@/components/weight/ReminderSheet"
import { CHART_DATE_FORMAT, INPUT_DATE_FORMAT } from "@/constants/dates"
import { useTheme } from "@/contexts/theme"
import { useRegisterWeight } from "@/hooks/mutations/weight/use-register-weight"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import { useWeightEvolution } from "@/hooks/queries/weight/use-weight-evolution"
import { weightText } from "@/schemas/profile"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { maskInputDate } from "@/utils/masks/mask-input-date"
import { formatKg } from "@/utils/numbers/format-kg"
import { formatSigned } from "@/utils/numbers/format-signed"
import { parseDecimal } from "@/utils/numbers/parse-decimal"
import { getDeltaTone } from "@/utils/progress/get-delta-tone"

const PERIODS = [
  { value: "7", label: "7d" },
  { value: "30", label: "30d" },
  { value: "90", label: "90d" },
] as const
type Period = (typeof PERIODS)[number]["value"]

export default function WeightScreen() {
  const { colors, spacing } = useTheme()
  const today = nowInTimezone()
  const [period, setPeriod] = useState<Period>("30")
  const evolution = useWeightEvolution(toApiDate(subDays(today, Number(period))), toApiDate(today))
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const [reminderOpen, setReminderOpen] = useState(false)

  const goal = profile.data?.goal

  const body = () => {
    if (evolution.isPending) {
      return <ScreenSkeleton cards={2} />
    }

    if (evolution.isError) {
      return <ErrorState message={evolution.error.message} onRetry={() => evolution.refetch()} />
    }

    const { summary, history } = evolution.data
    const firstRecord = history[0]
    const chartLabels = history.map(record => formatApiDate(record.date, CHART_DATE_FORMAT))
    const chartValues = history.map(record => record.weightInKg)
    const { area } = colors.chart

    return (
      <>
        <Panel.Root>
          {summary ? (
            <View style={{ gap: spacing[1] }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[2.5] }}>
                <Text variant="pageTitle" accessibilityRole="summary">
                  {formatKg(summary.currentWeightInKg)}
                </Text>
                <Badge
                  label={formatSigned(summary.differenceInKg, "kg")}
                  tone={getDeltaTone({ goal, difference: summary.differenceInKg, kind: "weight" })}
                />
              </View>
              {firstRecord ? (
                <Text variant="sm" tone="muted">
                  desde {formatKg(summary.initialWeightInKg)} em {formatApiDate(firstRecord.date, CHART_DATE_FORMAT)}
                </Text>
              ) : null}
            </View>
          ) : (
            <Panel.Header title="Evolução" />
          )}

          <SegmentedTabs fullWidth options={[...PERIODS]} value={period} onChange={setPeriod} />

          {history.length >= 2 ? (
            <Chart.Root
              labels={chartLabels}
              values={chartValues}
              accessibilityLabel={`Gráfico de peso com ${history.length} registros`}
            >
              <Chart.Plot>
                <Chart.Grid />
                <Chart.XAxis />
                <Chart.Area
                  values={chartValues}
                  color={area.fillFrom}
                  fromOpacity={area.fillFromOpacity}
                  toOpacity={area.fillToOpacity}
                />
                <Chart.Cursor />
                <Chart.Line values={chartValues} color={area.stroke} />
                <Chart.Marker values={chartValues} color={area.stroke} />
              </Chart.Plot>
              <Chart.Tooltip
                series={[{ label: "Peso", color: area.stroke, values: chartValues }]}
                formatValue={value => formatKg(value)}
              />
            </Chart.Root>
          ) : (
            <EmptyState
              variant="inline"
              icon={Scale}
              title="Registre pelo menos dois pesos neste período para ver o gráfico."
            />
          )}
        </Panel.Root>

        <RegisterWeightForm onOpenReminder={() => setReminderOpen(true)} />

        <Panel.Root>
          <Panel.Header title="Registros recentes" />
          {history.length === 0 ? (
            <EmptyState variant="inline" icon={Scale} title="Nenhum registro neste período." />
          ) : (
            history
              .slice()
              .reverse()
              .slice(0, 10)
              .map((record, recordIndex, records) => {
                const previous = records[recordIndex + 1]
                const difference = previous ? record.weightInKg - previous.weightInKg : 0

                return (
                  <RecordRow
                    key={record.id}
                    isFirst={recordIndex === 0}
                    date={formatApiDate(record.date, "PP")}
                    value={formatKg(record.weightInKg)}
                    delta={previous && difference !== 0 ? formatSigned(difference, "kg") : undefined}
                    tone={getDeltaTone({ goal, difference, kind: "weight" })}
                  />
                )
              })
          )}
        </Panel.Root>
      </>
    )
  }

  return (
    <Screen header={<AppTopbar />} onRefresh={() => evolution.refetch()} refreshing={evolution.isRefetching}>
      <PageHeader title="Peso" />
      {body()}
      <WeightReminderSheet.Root isVisible={reminderOpen} closeSheet={() => setReminderOpen(false)}>
        <WeightReminderSheet.PermissionToggler />
        <WeightReminderSheet.Config />
        <WeightReminderSheet.SubmitButton />
      </WeightReminderSheet.Root>
    </Screen>
  )
}

function RecordRow({
  date,
  value,
  delta,
  tone,
  isFirst,
}: {
  date: string
  value: string
  delta?: string
  tone: Tone
  isFirst: boolean
}) {
  const { colors, spacing } = useTheme()

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        paddingTop: isFirst ? 0 : spacing[3],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <Text tone="muted" style={{ flex: 1 }}>
        {date}
      </Text>
      {delta ? (
        <View>
          <Badge label={delta} tone={tone} />
        </View>
      ) : null}
      <Text variant="bodyStrong">{value}</Text>
    </View>
  )
}

function RegisterWeightForm({ onOpenReminder }: { onOpenReminder: () => void }) {
  const { spacing } = useTheme()
  const register = useRegisterWeight()
  const [weight, setWeight] = useState("")
  const [date, setDate] = useState(() => format(nowInTimezone(), INPUT_DATE_FORMAT))
  const [errors, setErrors] = useState<{ weight?: string; date?: string }>({})

  const submit = () => {
    const w = weightText.safeParse(weight)
    const iso = parseInputDate(date)
    const next = {
      weight: w.success ? undefined : w.error.issues[0]?.message,
      date: !iso ? "Data inválida" : iso > toApiDate(nowInTimezone()) ? "A data não pode ser no futuro" : undefined,
    }
    setErrors(next)
    if (next.weight || next.date || !iso) return
    register.mutate(
      { weightInKg: parseDecimal(weight), date: iso },
      {
        onSuccess: () => {
          toast.success("Peso registrado — suas metas foram recalculadas")
          setWeight("")
        },
        onError: e => toast.error(e.message),
      },
    )
  }

  return (
    <Panel.Root>
      <Panel.Header
        title="Registrar peso"
        action={
          <IconButton
            icon={BellRing}
            tone="track"
            accessibilityLabel="Configurar lembrete de pesagem"
            onPress={onOpenReminder}
          />
        }
      />
      <View style={{ flexDirection: "row", gap: spacing[3] }}>
        <View style={{ flex: 1 }}>
          <UnitInput
            label="Peso"
            unit="kg"
            placeholder="68,4"
            value={weight}
            onChangeText={setWeight}
            error={errors.weight}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Input
            label="Data"
            keyboardType="number-pad"
            value={date}
            onChangeText={t => setDate(maskInputDate(t))}
            error={errors.date}
            maxLength={10}
          />
        </View>
      </View>
      <Button label="Registrar" onPress={submit} loading={register.isPending} fullWidth />
      <Text variant="caption" tone="muted" style={{ textAlign: "center" }}>
        Registrar de novo no mesmo dia substitui o valor.
      </Text>
    </Panel.Root>
  )
}
