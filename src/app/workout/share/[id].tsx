import { router, useLocalSearchParams } from "expo-router"
import { Copy, Download, History, Share } from "lucide-react-native"
import { type ComponentRef, useRef, useState } from "react"
import { type LayoutChangeEvent, ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { EmptyState } from "@/components/common/Feedback"
import { SegmentedTabs, SwitchRow } from "@/components/common/Input"
import { BackHeader } from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import {
  SHARE_CARD_WIDTH,
  type ShareCardVariant,
  WorkoutShareCard,
} from "@/components/screens/workout/ShareCard"
import { ShareDestination } from "@/components/screens/workout/ShareDestination"
import {
  SHARE_STAGE_HEIGHT,
  ShareStage,
} from "@/components/screens/workout/ShareStage"
import { useWorkoutPlanDays } from "@/hooks/queries/workout/use-workout-plan-days"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useShareImage } from "@/hooks/use-share-image"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutSessionDetail } from "@/hooks/use-workout-session-detail"
import { formatNumber } from "@/utils/numbers/format-number"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { groupSetsByRadar } from "@/utils/workouts/group-sets-by-radar"
import { countValidSetsByMuscle } from "@/utils/workouts/sessions/count-valid-sets-by-muscle"
import { detectSessionRecords } from "@/utils/workouts/sessions/detect-session-records"
import { isValidSet } from "@/utils/workouts/sessions/is-valid-set"
import { summarizeSession } from "@/utils/workouts/sessions/summarize-session"

const SECONDS_IN_MINUTE = 60

const VARIANT_OPTIONS: { value: ShareCardVariant; label: string }[] = [
  { value: "dark", label: "Escuro" },
  { value: "light", label: "Claro" },
  { value: "sticker", label: "Sticker" },
]

const DOT_SIZE = 6
const ACTIVE_DOT_WIDTH = 18

export const WorkoutShareScreen = () => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { id: sessionId } = useLocalSearchParams<{ id: string }>()
  const session = useWorkoutSessionDetail(sessionId)
  const history = useWorkoutHistory()
  const planDays = useWorkoutPlanDays(session?.workoutPlanId ?? "")
  const setTypeOptions = useSetTypeOptions()
  const { unitSystem, units } = useUnitSystem()
  const cardRef = useRef<ComponentRef<typeof View>>(null)
  const { busyAction, saveToGallery, copyToClipboard, shareImage } =
    useShareImage(cardRef)
  const [variant, setVariant] = useState<ShareCardVariant>("dark")
  const [showExercises, setShowExercises] = useState(true)
  const [showStats, setShowStats] = useState(true)
  const [stageWidth, setStageWidth] = useState(0)
  const [cardHeight, setCardHeight] = useState(0)

  const header = (
    <BackHeader title="Compartilhar treino" onBack={() => router.back()} />
  )

  if (!session) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        {header}
        <View style={{ padding: sizes.screen.paddingX }}>
          <EmptyState
            icon={History}
            title="Treino não encontrado"
            description="Esse registro não está mais salvo neste aparelho."
          />
        </View>
      </View>
    )
  }

  const workoutDays = planDays.data ?? []
  const letter =
    findWeekSplitDay(buildWeekSplit(workoutDays), session.workoutDayId)
      ?.letter ?? null
  const axes = groupSetsByRadar(
    countValidSetsByMuscle({ session, workoutDays, setTypeOptions }),
  )
  const exercises = session.exercises
    .map(exercise => ({
      name: exercise.name,
      sets: exercise.sets.filter(
        workoutSet =>
          workoutSet.completedAt !== null &&
          isValidSet(workoutSet, setTypeOptions),
      ).length,
    }))
    .filter(exercise => exercise.sets > 0)
  const summary = summarizeSession(session, setTypeOptions)
  const records = detectSessionRecords({
    session,
    sessions: history,
    setTypeOptions,
    unitSystem,
  })

  const stagePadding = spacing[4]
  const widthScale =
    stageWidth > 0 ? (stageWidth - stagePadding * 2) / SHARE_CARD_WIDTH : 1
  const heightScale =
    cardHeight > 0 ? (SHARE_STAGE_HEIGHT - stagePadding * 2) / cardHeight : 1
  const scale = Math.min(1, widthScale, heightScale)

  const measureStage = (event: LayoutChangeEvent) =>
    setStageWidth(event.nativeEvent.layout.width)
  const measureCard = (event: LayoutChangeEvent) =>
    setCardHeight(event.nativeEvent.layout.height)

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      {header}
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: spacing[3.5],
          paddingBottom: sizes.screen.paddingX + insets.bottom,
        }}
      >
        <View onLayout={measureStage} style={{ gap: spacing[3] }}>
          <ShareStage variant={variant}>
            <View style={{ transform: [{ scale }] }}>
              <View ref={cardRef} collapsable={false} onLayout={measureCard}>
                <WorkoutShareCard.Root variant={variant}>
                  <WorkoutShareCard.Header
                    letter={letter}
                    name={session.name}
                  />
                  <WorkoutShareCard.Muscles
                    axes={axes}
                    exercises={showExercises ? exercises : undefined}
                  />
                  {showStats ? (
                    <WorkoutShareCard.Stats
                      minutes={String(
                        Math.max(
                          1,
                          Math.round(
                            summary.durationInSeconds / SECONDS_IN_MINUTE,
                          ),
                        ),
                      )}
                      sets={String(summary.workingSetsCount)}
                      volume={`${formatNumber(fromKilograms(summary.volumeInKg, unitSystem))} ${units.weight}`}
                      records={records.length}
                    />
                  ) : null}
                </WorkoutShareCard.Root>
              </View>
            </View>
          </ShareStage>

          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={{
              flexDirection: "row",
              justifyContent: "center",
              gap: spacing[1.5],
            }}
          >
            {VARIANT_OPTIONS.map(option => (
              <View
                key={option.value}
                style={{
                  width: option.value === variant ? ACTIVE_DOT_WIDTH : DOT_SIZE,
                  height: DOT_SIZE,
                  borderRadius: radii.full,
                  backgroundColor:
                    option.value === variant
                      ? colors.shareCard.dots.active
                      : colors.shareCard.dots.inactive,
                }}
              />
            ))}
          </View>
        </View>

        <SegmentedTabs
          options={VARIANT_OPTIONS}
          value={variant}
          onChange={setVariant}
          fullWidth
        />

        <Panel.Root padding={spacing[3.5]}>
          <View>
            <SwitchRow
              first
              label="Mostrar exercícios"
              value={showExercises}
              onValueChange={setShowExercises}
            />
            <SwitchRow
              label="Mostrar estatísticas"
              value={showStats}
              onValueChange={setShowStats}
            />
          </View>
        </Panel.Root>

        <View style={{ flexDirection: "row", gap: spacing[1] }}>
          <ShareDestination
            icon={Download}
            label="Salvar imagem"
            isBusy={busyAction === "save"}
            isDisabled={busyAction !== null}
            onPress={saveToGallery}
          />
          <ShareDestination
            icon={Copy}
            label="Copiar"
            isBusy={busyAction === "copy"}
            isDisabled={busyAction !== null}
            onPress={copyToClipboard}
          />
          <ShareDestination
            icon={Share}
            label="Mais"
            isBusy={busyAction === "share"}
            isDisabled={busyAction !== null}
            onPress={shareImage}
          />
        </View>
      </ScrollView>
    </View>
  )
}

export default WorkoutShareScreen
