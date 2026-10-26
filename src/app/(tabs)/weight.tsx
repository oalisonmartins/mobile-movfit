import { format, subDays } from "date-fns"
import { BellRing, Scale } from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { BottomSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { AreaChart } from "@/components/Charts"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { ChipToggle, Input, SegmentedTabs, SwitchRow, UnitInput } from "@/components/Input"
import { PageHeader, Screen } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT, INPUT_DATE_FORMAT } from "@/constants/dates"
import { useTheme } from "@/contexts/theme"
import { useRegisterWeight } from "@/hooks/mutations/weight/use-register-weight"
import { useWeightEvolution } from "@/hooks/queries/weight/use-weight-evolution"
import { weightText } from "@/schemas/profile"
import { usePreferences } from "@/stores/preferences"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { isValidClock } from "@/utils/dates/is-valid-clock"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseInputDate } from "@/utils/dates/parse-input-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { maskClock } from "@/utils/masks/mask-clock"
import { maskInputDate } from "@/utils/masks/mask-input-date"
import { formatKg } from "@/utils/numbers/format-kg"
import { formatSigned } from "@/utils/numbers/format-signed"
import { parseDecimal } from "@/utils/numbers/parse-decimal"

const PERIODS = [
  { value: "7", label: "7d" },
  { value: "30", label: "30d" },
  { value: "90", label: "90d" },
] as const
type Period = (typeof PERIODS)[number]["value"]

export default function WeightScreen() {
  const { spacing } = useTheme()
  const today = nowInTimezone()
  const [period, setPeriod] = useState<Period>("30")
  const evolution = useWeightEvolution(toApiDate(subDays(today, Number(period))), toApiDate(today))
  const [reminderOpen, setReminderOpen] = useState(false)

  const header = (
    <PageHeader
      eyebrow="Peso"
      title="Sua evolução"
      actions={
        <Button
          label="Lembrete de pesagem"
          icon={BellRing}
          variant="outline"
          size="sm"
          onPress={() => setReminderOpen(true)}
        />
      }
    />
  )

  const body = () => {
    if (evolution.isPending) {
      return <ScreenSkeleton cards={2} />
    }

    if (evolution.isError) {
      return <ErrorState message={evolution.error.message} onRetry={() => evolution.refetch()} />
    }

    const { summary, history } = evolution.data

    return (
      <>
        {summary && (
          <View style={{ flexDirection: "row", gap: spacing[2.5] }}>
            <SummaryTile label="Inicial" value={formatKg(summary.initialWeightInKg)} />
            <SummaryTile label="Atual" value={formatKg(summary.currentWeightInKg)} />
            <SummaryTile
              label="Variação"
              value={formatSigned(summary.differenceInKg, "kg")}
              tone={summary.differenceInKg <= 0 ? "success" : "warning"}
            />
          </View>
        )}

        <Panel.Container>
          <Panel.Header title="Evolução" />

          <SegmentedTabs fullWidth options={[...PERIODS]} value={period} onChange={setPeriod} />

          {history.length >= 2 ? (
            <AreaChart
              name="Peso"
              data={history.map(h => ({ label: formatApiDate(h.date, CHART_DATE_FORMAT), value: h.weightInKg }))}
              formatValue={v => formatKg(v)}
            />
          ) : (
            <EmptyState
              variant="inline"
              icon={Scale}
              title="Registre pelo menos dois pesos neste período para ver o gráfico."
            />
          )}
        </Panel.Container>

        <RegisterWeightForm />

        <Panel.Container>
          <Panel.Header title="Registros recentes" />
          {history.length === 0 ? (
            <EmptyState variant="inline" icon={Scale} title="Nenhum registro neste período." />
          ) : (
            history
              .slice()
              .reverse()
              .slice(0, 10)
              .map((h, i, list) => {
                const previous = list[i + 1]
                const diff = previous ? h.weightInKg - previous.weightInKg : 0

                return (
                  <RecordRow
                    key={h.id}
                    first={i === 0}
                    date={formatApiDate(h.date, "PP")}
                    value={formatKg(h.weightInKg)}
                    delta={previous && diff !== 0 ? formatSigned(diff, "kg") : undefined}
                    down={diff < 0}
                  />
                )
              })
          )}
        </Panel.Container>
      </>
    )
  }

  return (
    <Screen header={<AppTopbar />} onRefresh={() => evolution.refetch()} refreshing={evolution.isRefetching}>
      {header}
      {body()}
      <ReminderSheet visible={reminderOpen} onClose={() => setReminderOpen(false)} />
    </Screen>
  )
}

function SummaryTile({ label, value, tone }: { label: string; value: string; tone?: "success" | "warning" }) {
  const { colors, radii, spacing, shadows } = useTheme()

  return (
    <View
      style={[
        {
          flex: 1,
          padding: spacing[3],
          borderRadius: radii.xl,
          borderWidth: 1,
          borderColor: colors.statCard.border,
          backgroundColor: colors.statCard.background,
          gap: 2,
        },
        shadows.card,
      ]}
    >
      <Text variant="captionStrong" tone="muted">
        {label}
      </Text>
      <Text variant="panelTitle" tone={tone ?? "primary"} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
    </View>
  )
}

function RecordRow({
  date,
  value,
  delta,
  down,
  first,
}: {
  date: string
  value: string
  delta?: string
  down: boolean
  first: boolean
}) {
  const { colors, spacing, radii } = useTheme()
  const d = down ? colors.statCard.deltaUp : colors.statCard.deltaDown
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        paddingTop: first ? 0 : spacing[3],
        borderTopWidth: first ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <Text tone="muted" style={{ flex: 1 }}>
        {date}
      </Text>
      {delta ? (
        <View
          style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: radii.xs, backgroundColor: d.background }}
        >
          <Text variant="micro" color={d.text}>
            {delta}
          </Text>
        </View>
      ) : null}
      <Text variant="bodyStrong">{value}</Text>
    </View>
  )
}

function RegisterWeightForm() {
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
    <Panel.Container>
      <Panel.Header title="Registrar peso" description="Um registro por dia — registrar de novo substitui o do dia." />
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
    </Panel.Container>
  )
}

const WEEK = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]

function ReminderSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { spacing } = useTheme()
  const saved = usePreferences(s => s.weightReminder)
  const save = usePreferences(s => s.setWeightReminder)
  const [draft, setDraft] = useState(saved)
  useEffect(() => {
    if (visible) setDraft(saved)
  }, [visible, saved])
  const timeError = draft.enabled && !isValidClock(draft.time) ? "Horário inválido" : undefined

  const submit = () => {
    if (timeError) return
    // TODO: agendar as notificações do lembrete quando houver suporte no backend
    save(draft)
    toast.success(draft.enabled ? "Lembrete de pesagem salvo" : "Lembrete desativado")
    onClose()
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Lembrete de pesagem"
      description="Escolha os dias e o horário para lembrarmos você."
    >
      <SwitchRow
        first
        label="Ativar lembrete"
        value={draft.enabled}
        onValueChange={enabled => setDraft({ ...draft, enabled })}
      />
      {draft.enabled ? (
        <>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2] }}>
            {WEEK.map((label, i) => (
              <ChipToggle
                key={label}
                label={label}
                selected={draft.days.includes(i)}
                onPress={() =>
                  setDraft({
                    ...draft,
                    days: draft.days.includes(i) ? draft.days.filter(d => d !== i) : [...draft.days, i].sort(),
                  })
                }
              />
            ))}
          </View>
          <Input
            label="Horário"
            keyboardType="number-pad"
            placeholder="07:00"
            value={draft.time}
            onChangeText={t => setDraft({ ...draft, time: maskClock(t) })}
            error={timeError}
            maxLength={5}
          />
        </>
      ) : null}
      <Button label="Salvar lembrete" onPress={submit} fullWidth />
    </BottomSheet>
  )
}
