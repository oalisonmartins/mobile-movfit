import { Droplet, GlassWater, X } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import { toast } from "sonner-native"

import type { HydrationEntry } from "@/api/types"
import {
  lastSevenDays,
  restoreWater,
  useAddWater,
  useHydrationLogs,
  useHydrationProgress,
  useRemoveWater,
} from "@/api/water"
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
import { formatDay, formatMl, formatNumber, formatTime } from "@/lib/format"
import { describeWaterRemaining } from "@/lib/water"
import { useTheme } from "@/theme/ThemeProvider"

const QUICK = [200, 300, 500]

export default function HydrationScreen() {
  const { colors, sizes, spacing } = useTheme()
  const week = lastSevenDays()
  const progress = useHydrationProgress(week.to)
  const logs = useHydrationLogs(week.from, week.to)
  const addWater = useAddWater()
  const removeWater = useRemoveWater()
  const [customOpen, setCustomOpen] = useState(false)

  const refetch = () => {
    progress.refetch()
    logs.refetch()
  }

  if (progress.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (progress.isError) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={progress.isRefetching}>
        <ErrorState message={progress.error.message} onRetry={refetch} />
      </Screen>
    )
  }

  const target = progress.data.targetConsumptionInMl
  const consumed = progress.data.totalConsumed.inMl
  const percent = progress.data.totalConsumed.inPercentage
  const todayLog = logs.data?.find(l => l.date.slice(0, 10) === week.to)
  const entries = [...(todayLog?.hydrationEntries ?? [])].sort((a, b) => b.consumedAt.localeCompare(a.consumedAt))

  const add = (ml: number) =>
    addWater.mutate(ml, {
      onSuccess: () => toast.success(`${formatMl(ml)} registrados`),
      onError: e => toast.error(e.message),
    })

  const remove = (entry: HydrationEntry) =>
    removeWater.mutate(entry, {
      onSuccess: () =>
        toast(`${formatMl(entry.amountConsumedInMl)} removidos`, {
          action: { label: "Desfazer", onClick: () => restoreWater(entry) },
        }),
      onError: e => toast.error(e.message),
    })

  // Garante os 7 dias no gráfico, mesmo sem registro
  const chart = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(`${week.from}T12:00:00Z`)
    day.setUTCDate(day.getUTCDate() + i)
    const key = day.toISOString().slice(0, 10)
    const log = logs.data?.find(l => l.date.slice(0, 10) === key)
    return {
      label: formatDay(key, { weekday: "short" }).replace(".", ""),
      value: log?.hydrationEntries.reduce((s, e) => s + e.amountConsumedInMl, 0) ?? 0,
    }
  })

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={progress.isRefetching || logs.isRefetching}>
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

      <InfoNote>{describeWaterRemaining(consumed, target)}</InfoNote>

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
        onSubmit={ml => {
          setCustomOpen(false)
          add(ml)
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
    const ml = Number(value.replace(/\D/g, ""))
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
