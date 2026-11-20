import { router } from "expo-router"
import { Salad } from "lucide-react-native"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import {
  EmptyState,
  ErrorState,
  ScreenSkeleton,
} from "@/components/common/Feedback"
import { BackHeader } from "@/components/common/Layout"
import { Settings } from "@/components/common/Settings"
import { useDiets } from "@/hooks/queries/diet/use-diets"
import type { DietSummary } from "@/types/diet"
import { describeDietSummary } from "@/utils/diets/describe-diet-summary"

const DEFAULT_DIET_NAME = "Dieta sem nome"

const openDiet = (dietId: string) =>
  router.navigate({ pathname: "/diet/[id]", params: { id: dietId } })

const sortByNewest = (diets: DietSummary[]) =>
  diets
    .slice()
    .sort(
      (first, second) => second.createdAt.getTime() - first.createdAt.getTime(),
    )

export const DietHistoryScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const diets = useDiets()

  const activeDiet = diets.data?.find(diet => diet.isActive)
  const previousDiets = sortByNewest(
    diets.data?.filter(diet => !diet.isActive) ?? [],
  )

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader title="Minhas dietas" onBack={() => router.back()} />
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom: sizes.screen.paddingX + insets.bottom,
        }}
      >
        {diets.isPending ? (
          <ScreenSkeleton cards={2} />
        ) : diets.isError ? (
          <ErrorState
            message={diets.error.message}
            onRetry={() => diets.refetch()}
          />
        ) : diets.data.length === 0 ? (
          <EmptyState
            icon={Salad}
            tone="success"
            title="Nenhuma dieta ainda"
            description="As dietas que você montar ficam guardadas aqui para consultar ou voltar a usar."
            actionLabel="Montar uma dieta"
            onAction={() => router.navigate("/diet/new")}
          />
        ) : (
          <>
            {activeDiet ? (
              <Settings.Section title="Em uso">
                <Settings.Row
                  isFirst
                  icon={Salad}
                  tone="success"
                  label={activeDiet.name || DEFAULT_DIET_NAME}
                  description={describeDietSummary(activeDiet)}
                  onPress={() => openDiet(activeDiet.id)}
                />
              </Settings.Section>
            ) : null}

            {previousDiets.length > 0 ? (
              <Settings.Section
                title="Anteriores"
                footer="Abra uma dieta para ver as refeições ou voltar a usá-la."
              >
                {previousDiets.map((diet, dietIndex) => (
                  <Settings.Row
                    key={diet.id}
                    isFirst={dietIndex === 0}
                    icon={Salad}
                    label={diet.name || DEFAULT_DIET_NAME}
                    description={describeDietSummary(diet)}
                    onPress={() => openDiet(diet.id)}
                  />
                ))}
              </Settings.Section>
            ) : null}
          </>
        )}
      </ScrollView>
    </View>
  )
}

export default DietHistoryScreen
