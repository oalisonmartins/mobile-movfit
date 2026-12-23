import { Copy, Download, History, Share } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { WorkoutShareCard } from "@/presentation/components/screens/workout/share-card"
import { ShareDestination } from "@/presentation/components/screens/workout/share-destination"
import { ShareStage } from "@/presentation/components/screens/workout/share-stage"
import { SHARE_CARD_WIDTH } from "@/presentation/constants/workout/share-card"
import { SHARE_STAGE_HEIGHT } from "@/presentation/constants/workout/share-stage"
import type { UseWorkoutShareReturn } from "@/presentation/hooks/screens/workout/use-workout-share"
import type { ShareCardVariant } from "@/presentation/types/workout-share"
import { EmptyState } from "@/shared/components/feedback"
import { SegmentedTabs, SwitchRow } from "@/shared/components/input"
import { BackHeader } from "@/shared/components/layout"
import { Panel } from "@/shared/components/panel"

interface WorkoutShareScreenProps extends UseWorkoutShareReturn {}

const VARIANT_OPTIONS: { value: ShareCardVariant; label: string }[] = [
  { value: "dark", label: "Escuro" },
  { value: "light", label: "Claro" },
  { value: "sticker", label: "Sticker" },
]

const DOT_SIZE = 6
const ACTIVE_DOT_WIDTH = 18

export function WorkoutShareScreen({
  onBack,
  session,
  cardRef,
  actions: { busyAction, saveToGallery, copyToClipboard, shareImage },
  variant,
  setVariant,
  showExercises,
  setShowExercises,
  showStats,
  setShowStats,
  stageWidth,
  cardHeight,
  onStageLayout,
  onCardLayout,
  letter,
  axes,
  exercises,
  stats,
}: WorkoutShareScreenProps) {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()

  const header = <BackHeader title="Compartilhar treino" onBack={onBack} />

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

  const stagePadding = spacing[4]
  const widthScale =
    stageWidth > 0 ? (stageWidth - stagePadding * 2) / SHARE_CARD_WIDTH : 1
  const heightScale =
    cardHeight > 0 ? (SHARE_STAGE_HEIGHT - stagePadding * 2) / cardHeight : 1
  const scale = Math.min(1, widthScale, heightScale)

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
        <View onLayout={onStageLayout} style={{ gap: spacing[3] }}>
          <ShareStage variant={variant}>
            <View style={{ transform: [{ scale }] }}>
              <View ref={cardRef} collapsable={false} onLayout={onCardLayout}>
                <WorkoutShareCard.Root variant={variant}>
                  <WorkoutShareCard.Header
                    letter={letter}
                    name={session.name}
                  />
                  <WorkoutShareCard.Muscles
                    axes={axes}
                    exercises={showExercises ? exercises : undefined}
                  />
                  {showStats && stats ? (
                    <WorkoutShareCard.Stats {...stats} />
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
            {VARIANT_OPTIONS.map(option => {
              return (
                <View
                  key={option.value}
                  style={{
                    width:
                      option.value === variant ? ACTIVE_DOT_WIDTH : DOT_SIZE,
                    height: DOT_SIZE,
                    borderRadius: radii.full,
                    backgroundColor:
                      option.value === variant
                        ? colors.shareCard.dots.active
                        : colors.shareCard.dots.inactive,
                  }}
                />
              )
            })}
          </View>
        </View>

        <SegmentedTabs
          options={VARIANT_OPTIONS}
          value={variant}
          onChange={setVariant}
          isFullWidth
        />

        <Panel.Root padding={spacing[3.5]}>
          <View>
            <SwitchRow
              isFirst
              label="Mostrar exercícios"
              isEnabled={showExercises}
              onValueChange={setShowExercises}
            />
            <SwitchRow
              label="Mostrar estatísticas"
              isEnabled={showStats}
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
