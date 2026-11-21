import { subDays } from "date-fns"
import { Scale } from "lucide-react-native"
import { type ReactNode, useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { AppTopbar } from "@/components/common/AppTopbar"
import { Chart } from "@/components/common/Charts"
import { Delta } from "@/components/common/Delta"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { HistoryHint } from "@/components/common/HistoryHint"
import { SegmentedTabs } from "@/components/common/Input"
import { PageHeader, Screen } from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import { RecordRow } from "@/components/screens/weight/RecordRow"
import { RegisterWeightForm } from "@/components/screens/weight/RegisterWeightForm"
import { WeightReminderSheet } from "@/components/screens/weight/ReminderSheet"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import {
  CHART_MIN_RECORDS,
  WEIGHT_RELIABLE_TREND_RECORDS,
} from "@/constants/progress-history"
import { UNIT_LABELS } from "@/constants/units"
import { useProfile } from "@/hooks/queries/profile/use-profile"
import { useMe } from "@/hooks/queries/user/use-me"
import { useWeightEvolution } from "@/hooks/queries/weight/use-weight-evolution"
import { formatApiDate } from "@/utils/dates/format-api-date"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { getDeltaTone } from "@/utils/progress/get-delta-tone"
import { formatWeight } from "@/utils/units/format-weight"

const PERIODS = [
  { value: "7", label: "7d" },
  { value: "30", label: "30d" },
  { value: "90", label: "90d" },
] as const

type Period = (typeof PERIODS)[number]["value"]

type Props = {
  headerAccessory?: ReactNode
}

export const WeightScreen = ({ headerAccessory }: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const today = nowInTimezone()
  const [period, setPeriod] = useState<Period>("30")
  const evolution = useWeightEvolution(
    toApiDate(subDays(today, Number(period))),
    toApiDate(today),
  )
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const [reminderOpen, setReminderOpen] = useState(false)

  const goal = profile.data?.goal

  const body = () => {
    if (evolution.isPending) {
      return <ScreenSkeleton cards={2} />
    }

    if (evolution.isError) {
      return (
        <ErrorState
          message={evolution.error.message}
          onRetry={() => evolution.refetch()}
        />
      )
    }

    const { summary, history, unitSystem } = evolution.data
    const weightUnit = UNIT_LABELS[unitSystem].weight
    const firstRecord = history[0]
    const chartLabels = history.map(record =>
      formatApiDate(record.date, CHART_DATE_FORMAT),
    )
    const chartValues = history.map(record => record.weight)
    const { area } = colors.chart

    return (
      <>
        <Panel.Root>
          {summary ? (
            <View style={{ gap: spacing[1] }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing[2.5],
                }}
              >
                <Text variant="pageTitle" accessibilityRole="summary">
                  {formatWeight(summary.currentWeight, unitSystem)}
                </Text>
                <Delta
                  value={summary.difference}
                  unit={weightUnit}
                  tone={getDeltaTone({
                    goal,
                    difference: summary.difference,
                    kind: "weight",
                  })}
                />
              </View>
              {firstRecord && history.length >= CHART_MIN_RECORDS ? (
                <Text variant="sm" tone="muted">
                  desde {formatWeight(summary.initialWeight, unitSystem)} em{" "}
                  {formatApiDate(firstRecord.date, CHART_DATE_FORMAT)}
                </Text>
              ) : firstRecord ? (
                <Text variant="sm" tone="muted">
                  Primeiro registro do período, em{" "}
                  {formatApiDate(firstRecord.date, CHART_DATE_FORMAT)}
                </Text>
              ) : null}
            </View>
          ) : (
            <Panel.Header title="Evolução" />
          )}

          <SegmentedTabs
            fullWidth
            options={[...PERIODS]}
            value={period}
            onChange={setPeriod}
          />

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
                series={[
                  { label: "Peso", color: area.stroke, values: chartValues },
                ]}
                formatValue={value => formatWeight(value, unitSystem)}
              />
            </Chart.Root>
          ) : history.length === 1 ? (
            <HistoryHint.Root icon={Scale}>
              <HistoryHint.Title>Falta só mais um registro</HistoryHint.Title>
              <HistoryHint.Description>
                Registre seu peso de novo nos próximos dias para ver a linha da
                sua evolução.
              </HistoryHint.Description>
              <HistoryHint.Count
                current={1}
                goal={CHART_MIN_RECORDS}
                itemsName="registros"
              />
            </HistoryHint.Root>
          ) : summary ? (
            <HistoryHint.Root icon={Scale} tone="neutral">
              <HistoryHint.Title>
                Nenhuma pesagem neste período
              </HistoryHint.Title>
              <HistoryHint.Description>
                Escolha um período maior acima ou registre seu peso de hoje logo
                abaixo.
              </HistoryHint.Description>
            </HistoryHint.Root>
          ) : (
            <HistoryHint.Root icon={Scale}>
              <HistoryHint.Title>Seu gráfico aparece aqui</HistoryHint.Title>
              <HistoryHint.Description>
                Registre seu peso logo abaixo. A partir do segundo registro,
                você começa a ver como ele muda com o tempo.
              </HistoryHint.Description>
              <HistoryHint.Count
                current={0}
                goal={CHART_MIN_RECORDS}
                itemsName="registros"
              />
            </HistoryHint.Root>
          )}

          {history.length >= CHART_MIN_RECORDS &&
          history.length < WEIGHT_RELIABLE_TREND_RECORDS ? (
            <Text variant="caption" tone="muted">
              Ainda são poucos registros, então a linha pode oscilar. Pese-se 2
              ou 3 vezes por semana, no mesmo horário, para ver uma tendência
              mais fiel.
            </Text>
          ) : null}
        </Panel.Root>

        <RegisterWeightForm onOpenReminder={() => setReminderOpen(true)} />

        <Panel.Root>
          <Panel.Header title="Registros recentes" />
          {history.length === 0 ? (
            <EmptyState
              variant="inline"
              icon={Scale}
              title="Seus registros vão aparecer aqui."
            />
          ) : (
            history
              .slice()
              .reverse()
              .slice(0, 10)
              .map((record, recordIndex, records) => {
                const previous = records[recordIndex + 1]
                const difference = previous
                  ? record.weight - previous.weight
                  : 0

                return (
                  <RecordRow
                    key={record.id}
                    isFirst={recordIndex === 0}
                    date={formatApiDate(record.date, "PP")}
                    value={formatWeight(record.weight, unitSystem)}
                    unit={weightUnit}
                    delta={
                      previous && difference !== 0 ? difference : undefined
                    }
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
    <Screen
      header={<AppTopbar />}
      onRefresh={() => evolution.refetch()}
      refreshing={evolution.isRefetching}
    >
      <PageHeader title="Progresso" actions={headerAccessory} />
      {body()}
      <WeightReminderSheet.Root
        isVisible={reminderOpen}
        closeSheet={() => setReminderOpen(false)}
      >
        <WeightReminderSheet.PermissionToggler />
        <WeightReminderSheet.Config />
        <WeightReminderSheet.SubmitButton />
      </WeightReminderSheet.Root>
    </Screen>
  )
}
