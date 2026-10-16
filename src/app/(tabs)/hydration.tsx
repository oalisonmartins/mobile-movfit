import { format, subDays } from "date-fns"
import { Droplet, GlassWater, X } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { BottomSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { BarChart } from "@/components/Charts"
import { EmptyState, ErrorState, InfoNote, ScreenSkeleton } from "@/components/Feedback"
import { UnitInput } from "@/components/Inputs"
import { PageHeader, Panel, PanelTitle, Screen } from "@/components/Layout"
import { RingProgress } from "@/components/Progress"
import { QuickWaterButton } from "@/components/QuickWaterButton"
import { Text } from "@/components/Text"
import { CHART_DATE_FORMAT } from "@/constants/dates"
import { useTheme } from "@/contexts/theme"
import { useCreateHydrationEntry } from "@/hooks/mutations/hydration/use-create-hydration-entry"
import { useDeleteHydrationEntry } from "@/hooks/mutations/hydration/use-delete-hydration-entry"
import { useUndoHydrationEntryDeletion } from "@/hooks/mutations/hydration/use-undo-hydration-entry-deletion"
import { useHydrationLogs } from "@/hooks/queries/hydration/use-hydration-logs"
import { useHydrationProgress } from "@/hooks/queries/hydration/use-hydration-progress"
import { HydrationEntry } from "@/types/hydration-entry"
import { formatTime } from "@/utils/dates/format-time"
import { getLast7DaysRange } from "@/utils/dates/get-last-7-days-range"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { describeHydrationRemaining } from "@/utils/hydration/describe-hydration-remaining"
import { formatMl } from "@/utils/numbers/format-ml"
import { formatNumber } from "@/utils/numbers/format-number"
import { parseInteger } from "@/utils/numbers/parse-integer"

const QUICK = [250, 500, 600, 900]

export default function HydrationScreen() {
  const { colors, sizes, spacing } = useTheme()

  const [customOpen, setCustomOpen] = useState(false)

  const today = nowInTimezone()
  const week = getLast7DaysRange(today)
  const hydrationProgress = useHydrationProgress(week.end)
  const hydrationLogs = useHydrationLogs(week.start, week.end)

  const { mutate: createHydrationEntry } = useCreateHydrationEntry()
  const { mutate: deleteHydrationEntry } = useDeleteHydrationEntry()
  const { mutate: undoHydrationEntryDeletion } = useUndoHydrationEntryDeletion()

  const refetch = () => {
    hydrationProgress.refetch()
    hydrationLogs.refetch()
  }

  if (hydrationProgress.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (hydrationProgress.isError) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={hydrationProgress.isRefetching}>
        <ErrorState message={hydrationProgress.error.message} onRetry={refetch} />
      </Screen>
    )
  }

  const target = hydrationProgress.data.targetConsumptionInMl
  const consumed = hydrationProgress.data.totalConsumed.inMl
  const percent = hydrationProgress.data.totalConsumed.inPercentage
  const todayLog = hydrationLogs.data?.find(l => l.date.slice(0, 10) === week.end)
  const entries = [...(todayLog?.hydrationEntries ?? [])].sort((a, b) => b.consumedAt.localeCompare(a.consumedAt))

  const add = (amountInMl: number) => {
    createHydrationEntry(
      { amountInMl },
      {
        onSuccess: () => toast.success(`${formatMl(amountInMl)} registrados`),
        onError: error => toast.error(error.message),
      },
    )
  }

  const remove = (hydrationEntry: HydrationEntry) => {
    deleteHydrationEntry(
      { hydrationEntry },
      {
        onSuccess: () =>
          toast(`${formatMl(hydrationEntry.amountConsumedInMl)} removidos`, {
            action: {
              label: "Desfazer",
              onClick: () => undoHydrationEntryDeletion({ hydrationEntry }),
            },
          }),
        onError: error => toast.error(error.message),
      },
    )
  }

  const chart = Array.from({ length: 7 }, (_, i) => {
    const day = subDays(today, 6 - i)

    const hydrationLog = hydrationLogs.data?.find(hydrationLog => {
      return hydrationLog.date.slice(0, 10) === toApiDate(day)
    })

    return {
      label: format(day, CHART_DATE_FORMAT),
      value:
        hydrationLog?.hydrationEntries.reduce((totalConsumed, hydrationEntry) => {
          return totalConsumed + hydrationEntry.amountConsumedInMl
        }, 0) ?? 0,
    }
  })

  return (
    <Screen
      header={<AppTopbar />}
      onRefresh={refetch}
      refreshing={hydrationProgress.isRefetching || hydrationLogs.isRefetching}
    >
      <PageHeader
        eyebrow="Hidratação"
        title={`Meta de hoje: ${formatMl(target)}`}
        subtitle="Calculada a partir do seu peso e da sua rotina de treinos."
      />

      <Panel style={{ alignItems: "center" }}>
        <RingProgress
          size={sizes.ring.large}
          strokeWidth={sizes.ring.largeStroke}
          progress={percent}
          color={colors.water.ring}
          trackColor={colors.water.ringTrack}
        >
          <Text variant="display" color={colors.progress.ring.text}>
            {Math.round(percent * 100)}%
          </Text>
          <Text variant="sm" color={colors.progress.ring.sub}>
            {formatNumber(consumed)} de {formatMl(target)}
          </Text>
        </RingProgress>

        <View style={{ flexDirection: "row", gap: spacing[2], alignSelf: "stretch" }}>
          {QUICK.map(ml => (
            <QuickWaterButton key={ml} label={`${ml} ml`} onPress={() => add(ml)} />
          ))}
        </View>

        <Button label="Outro valor" icon={GlassWater} variant="outline" fullWidth onPress={() => setCustomOpen(true)} />
      </Panel>

      <InfoNote>{describeHydrationRemaining(consumed, target)}</InfoNote>

      <Panel>
        <PanelTitle
          title="Histórico do dia"
          description={`${entries.length} registro${entries.length === 1 ? "" : "s"}`}
        />
        {entries.length === 0 ? (
          <EmptyState variant="inline" icon={Droplet} title="Nenhum registro hoje. Comece com um copo d'água!" />
        ) : (
          entries.map((entry, i) => (
            <HistoryRow key={entry.id} entry={entry} first={i === 0} onRemove={() => remove(entry)} />
          ))
        )}
      </Panel>

      <Panel>
        <PanelTitle title="Últimos 7 dias" description={`Linha de meta: ${formatMl(target)}`} />
        <BarChart data={chart} goal={target} formatValue={formatMl} />
      </Panel>

      <CustomAmountSheet
        visible={customOpen}
        onClose={() => setCustomOpen(false)}
        onSubmit={amountInMl => {
          setCustomOpen(false)
          add(amountInMl)
        }}
      />
    </Screen>
  )
}

function HistoryRow({ entry, first, onRemove }: { entry: HydrationEntry; first: boolean; onRemove: () => void }) {
  const { colors, spacing, radii, sizes } = useTheme()
  const w = colors.water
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
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: radii.md,
          backgroundColor: w.historyIcon.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Droplet size={sizes.icon.sm} color={w.historyIcon.icon} />
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong">{formatMl(entry.amountConsumedInMl)}</Text>
        <Text variant="caption" tone="muted">
          {formatTime(entry.consumedAt)}
        </Text>
      </View>
      <Pressable
        onPress={onRemove}
        accessibilityRole="button"
        accessibilityLabel={`Remover ${formatMl(entry.amountConsumedInMl)}`}
        style={{ width: sizes.minTouch, height: sizes.minTouch, alignItems: "center", justifyContent: "center" }}
      >
        <X size={sizes.icon.md} color={w.removeIcon} />
      </Pressable>
    </View>
  )
}

function CustomAmountSheet({
  visible,
  onClose,
  onSubmit,
}: {
  visible: boolean
  onClose: () => void
  onSubmit: (ml: number) => void
}) {
  const { spacing } = useTheme()
  const [value, setValue] = useState("")
  const [error, setError] = useState<string>()
  const submit = () => {
    const ml = parseInteger(value)
    if (!ml || ml < 10 || ml > 3000) {
      setError("Informe um valor entre 10 e 3.000 ml")
      return
    }
    setValue("")
    setError(undefined)
    onSubmit(ml)
  }
  return (
    <BottomSheet visible={visible} onClose={onClose} title="Outro valor" description="Quanto você bebeu agora?">
      <UnitInput
        label="Quantidade"
        unit="ml"
        keyboardType="number-pad"
        placeholder="350"
        value={value}
        onChangeText={setValue}
        error={error}
        autoFocus
        onSubmitEditing={submit}
      />
      <View style={{ flexDirection: "row", gap: spacing[2] }}>
        {[150, 250, 750].map(ml => (
          <QuickWaterButton key={ml} label={`${ml} ml`} onPress={() => setValue(String(ml))} />
        ))}
      </View>
      <Button label="Registrar" onPress={submit} fullWidth />
    </BottomSheet>
  )
}
