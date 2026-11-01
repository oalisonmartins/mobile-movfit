import * as Haptics from "expo-haptics"
import { useKeepAwake } from "expo-keep-awake"
import { router, useLocalSearchParams } from "expo-router"
import { Check, ChevronLeft, ChevronRight, Flag, Timer } from "lucide-react-native"
import { useEffect, useMemo, useState } from "react"
import { Pressable, ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { toast } from "sonner-native"
import { ConfirmSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { EmptyState, ErrorState, ImagePlaceholder, ScreenSkeleton } from "@/components/Feedback"
import { BackHeader, StickyFooter } from "@/components/Layout"
import { Panel } from "@/components/Panel"
import { ProgressTrack } from "@/components/Progress"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { useActiveWorkoutPlan } from "@/hooks/queries/workout/use-active-workout-plan"
import { useRunHydrated, useWorkoutHistoryStore, useWorkoutRunStore } from "@/stores/workout"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"
import { formatRepsRange } from "@/utils/workouts/format-reps-range"

export default function RunWorkoutScreen() {
  useKeepAwake()
  const { colors, sizes, spacing, radii } = useTheme()
  const insets = useSafeAreaInsets()
  const { day: dayId } = useLocalSearchParams<{ day: string }>()
  const plan = useActiveWorkoutPlan()
  const run = useWorkoutRunStore(s => s.run)
  const startRun = useWorkoutRunStore(s => s.start)
  const update = useWorkoutRunStore(s => s.update)
  const clearRun = useWorkoutRunStore(s => s.clear)
  const addHistory = useWorkoutHistoryStore(s => s.add)
  const [now, setNow] = useState(Date.now())
  const [exitOpen, setExitOpen] = useState(false)
  const hydrated = useRunHydrated()

  const day = plan.data?.workoutDays.find(d => d.id === dayId)
  const exercises = useMemo(() => (day?.exercises ?? []).slice().sort((a, b) => a.order - b.order), [day])

  useEffect(() => {
    if (hydrated && day && run?.workoutDayId !== day.id) startRun(day.id)
  }, [hydrated, day, run?.workoutDayId, startRun])

  const resting = !!run?.restEndsAt && run.restEndsAt > now
  useEffect(() => {
    if (!run?.restEndsAt) return
    const id = setInterval(() => {
      const t = Date.now()
      setNow(t)
      if (run.restEndsAt && t >= run.restEndsAt) {
        update({ restEndsAt: null })
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)
      }
    }, 250)
    return () => clearInterval(id)
  }, [run?.restEndsAt, update])

  if (plan.isPending || (day && !run)) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title="Treino" onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          <ScreenSkeleton />
        </View>
      </View>
    )
  }

  if (plan.isError || !day || day.isRest || !run) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title="Treino" onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {plan.isError ? (
            <ErrorState message={plan.error.message} onRetry={() => plan.refetch()} />
          ) : (
            <EmptyState
              icon={Flag}
              title="Treino não encontrado"
              description="Esse dia não tem exercícios no plano ativo."
            />
          )}
        </View>
      </View>
    )
  }

  const index = Math.min(run.exerciseIndex, exercises.length - 1)
  const exercise = exercises[index]
  const done = run.doneSets[exercise.id] ?? Array.from({ length: exercise.targetSets }, () => false)
  const totalSets = exercises.reduce((s, e) => s + e.targetSets, 0)
  const doneSets = exercises.reduce((s, e) => s + (run.doneSets[e.id]?.filter(Boolean).length ?? 0), 0)
  const isLast = index === exercises.length - 1
  const restLeft = resting && run.restEndsAt ? Math.ceil((run.restEndsAt - now) / 1000) : 0

  const toggleSet = (i: number) => {
    const next = [...done]
    next[i] = !next[i]
    if (next[i]) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      update({
        doneSets: { ...run.doneSets, [exercise.id]: next },
        restEndsAt: exercise.restTimeInSeconds > 0 ? Date.now() + exercise.restTimeInSeconds * 1000 : null,
      })
      setNow(Date.now())
    } else {
      update({ doneSets: { ...run.doneSets, [exercise.id]: next } })
    }
  }

  const goTo = (i: number) => update({ exerciseIndex: i, restEndsAt: null })

  const finish = () => {
    addHistory({
      id: `${day.id}-${Date.now()}`,
      name: day.name,
      finishedAt: new Date().toISOString(),
      durationInSeconds: Math.round((Date.now() - run.startedAt) / 1000),
      completedSets: doneSets,
      totalSets,
    })
    clearRun()
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    toast.success("Treino concluído!")
    router.back()
  }

  const r = colors.workout.run

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader
        title={day.name}
        onBack={() => setExitOpen(true)}
        right={
          <Text variant="label" tone="muted" style={{ paddingRight: spacing[2] }}>
            {doneSets}/{totalSets} séries
          </Text>
        }
      />
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
        }}
      >
        <ProgressTrack value={totalSets ? doneSets / totalSets : 0} color={r.progress.fill} />

        <View style={{ gap: spacing[1] }}>
          <Text variant="eyebrow" tone="brand">
            Exercício {index + 1} de {exercises.length}
          </Text>
          <Text variant="pageTitle" accessibilityRole="header">
            {exercise.name}
          </Text>
          <Text tone="muted">
            {exercise.targetSets} séries × {formatRepsRange(exercise)} reps · descanso {exercise.restTimeInSeconds}s
          </Text>
        </View>

        <ImagePlaceholder label="demonstração do exercício" />

        {resting ? (
          <Panel.Container tone="featured">
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[2] }}>
              <Timer size={sizes.icon.md} color={r.restPanel.text} />
              <Text variant="label" color={r.restPanel.text}>
                Descanso
              </Text>
            </View>
            <Text variant="display" color={r.restPanel.title} accessibilityLiveRegion="polite">
              {formatTimerFromSeconds(restLeft)}
            </Text>
            <ProgressTrack
              value={exercise.restTimeInSeconds ? restLeft / exercise.restTimeInSeconds : 0}
              color={colors.progress.restTimer.fill}
            />
            <View style={{ flexDirection: "row", gap: spacing[2.5] }}>
              <Pressable
                onPress={() => run.restEndsAt && update({ restEndsAt: run.restEndsAt + 15_000 })}
                accessibilityRole="button"
                accessibilityLabel="Adicionar 15 segundos"
                style={{
                  flex: 1,
                  height: sizes.button.default,
                  borderRadius: radii.field,
                  borderWidth: 1,
                  borderColor: r.restPanel.ghostBorder,
                  backgroundColor: r.restPanel.ghostBackground,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text variant="bodyStrong" color={r.restPanel.title}>
                  +15s
                </Text>
              </Pressable>
              <Button label="Pular" variant="glow" onPress={() => update({ restEndsAt: null })} style={{ flex: 1 }} />
            </View>
          </Panel.Container>
        ) : null}

        <View style={{ gap: spacing[2] }} accessibilityRole="list">
          {done.map((isDone, i) => {
            const s = isDone ? r.setDone : r.set
            return (
              <Pressable
                // biome-ignore lint/suspicious/noArrayIndexKey: séries são posicionais
                key={i}
                onPress={() => toggleSet(i)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isDone }}
                accessibilityLabel={`Série ${i + 1}, ${formatRepsRange(exercise)} repetições`}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing[3],
                  minHeight: 56,
                  paddingHorizontal: spacing[4],
                  borderRadius: radii.field,
                  borderWidth: 1.5,
                  borderColor: s.border,
                  backgroundColor: s.background,
                }}
              >
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: isDone ? r.setDone.checkBackground : "transparent",
                    borderWidth: isDone ? 0 : 2,
                    borderColor: r.set.check,
                  }}
                >
                  {isDone ? <Check size={sizes.icon.sm} color={r.setDone.check} strokeWidth={3} /> : null}
                </View>
                <Text variant="bodyStrong" color={s.text} style={{ flex: 1 }}>
                  Série {i + 1}
                </Text>
                <Text variant="label" color={s.text}>
                  {formatRepsRange(exercise)} reps
                </Text>
              </Pressable>
            )
          })}
        </View>
      </ScrollView>

      <StickyFooter>
        <Button
          label="Anterior"
          icon={ChevronLeft}
          variant="outline"
          disabled={index === 0}
          onPress={() => goTo(index - 1)}
        />
        {isLast ? (
          <Button label="Concluir" icon={Flag} variant="success" onPress={finish} style={{ flex: 1 }} />
        ) : (
          <Button label="Próximo" iconRight={ChevronRight} onPress={() => goTo(index + 1)} style={{ flex: 1 }} />
        )}
      </StickyFooter>

      <ConfirmSheet
        visible={exitOpen}
        onClose={() => setExitOpen(false)}
        title="Sair do treino?"
        description="Seu progresso fica salvo e você pode continuar depois de onde parou."
        confirmLabel="Sair e continuar depois"
        onConfirm={() => {
          setExitOpen(false)
          router.back()
        }}
      >
        <Button
          label="Descartar treino"
          variant="ghost"
          onPress={() => {
            clearRun()
            setExitOpen(false)
            router.back()
          }}
        />
      </ConfirmSheet>
    </View>
  )
}
