import { router, useLocalSearchParams } from "expo-router"
import { PencilLine, RotateCcw } from "lucide-react-native"
import { useState } from "react"
import { ScrollView, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import {
  BackHeader,
  PageHeader,
  StickyFooter,
} from "@/components/common/Layout"
import { Panel } from "@/components/common/Panel"
import { Settings } from "@/components/common/Settings"
import { DietBuilder } from "@/components/screens/diet/DietBuilder"
import { useActivateDiet } from "@/hooks/mutations/diet/use-activate-diet"
import { useDiet } from "@/hooks/queries/diet/use-diet"
import { useDietMeals } from "@/hooks/queries/diet/use-diet-meals"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { formatNumber } from "@/utils/numbers/format-number"
import { toGrams } from "@/utils/units/to-grams"

const DEFAULT_DIET_NAME = "Dieta sem nome"

export const DietDetailScreen = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { id } = useLocalSearchParams<{ id: string }>()
  const { unitSystem } = useUnitSystem()
  const diet = useDiet(id ?? "")
  const dietMeals = useDietMeals(id ?? "")
  const activateDiet = useActivateDiet()
  const [isActivateOpen, setIsActivateOpen] = useState(false)
  const macroColors = colors.progress.macros

  const activate = (dietId: string) => {
    activateDiet.mutate(dietId, {
      onSuccess: () => {
        setIsActivateOpen(false)
        toast.success("Dieta em uso")
        router.dismissTo("/diet")
      },
      onError: error => toast.error(error.message),
    })
  }

  if (diet.isPending || diet.isError) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
        <BackHeader title="Dieta" onBack={() => router.back()} />
        <View style={{ padding: sizes.screen.paddingX }}>
          {diet.isPending ? (
            <ScreenSkeleton />
          ) : (
            <ErrorState
              message={diet.error.message}
              onRetry={() => diet.refetch()}
            />
          )}
        </View>
      </View>
    )
  }

  const selectedDiet = diet.data
  const meals = dietMeals.data ?? []

  return (
    <View style={{ flex: 1, backgroundColor: colors.surface.background }}>
      <BackHeader title="Dieta" onBack={() => router.back()} />
      <ScrollView
        contentContainerStyle={{
          padding: sizes.screen.paddingX,
          gap: sizes.screen.sectionGap,
          paddingBottom: sizes.screen.contentBottomWithFooter + insets.bottom,
        }}
      >
        <PageHeader
          title={selectedDiet.name || DEFAULT_DIET_NAME}
          subtitle={`${selectedDiet.isActive ? "Em uso" : "Não está em uso"} · ${meals.length} ${meals.length === 1 ? "refeição" : "refeições"}`}
        />

        <Settings.Section title="Total planejado">
          <Settings.Stats
            items={[
              {
                label: "Calorias",
                value: formatNumber(selectedDiet.totalCalories),
                unit: "kcal por dia",
                color: macroColors.calories,
                isWide: true,
              },
              {
                label: "Proteína",
                value: formatNumber(selectedDiet.totalProteinsInGrams),
                unit: "g",
                color: macroColors.protein,
              },
              {
                label: "Carboidratos",
                value: formatNumber(selectedDiet.totalCarbohydratesInGrams),
                unit: "g",
                color: macroColors.carbs,
              },
              {
                label: "Gordura",
                value: formatNumber(selectedDiet.totalFatsInGrams),
                unit: "g",
                color: macroColors.fat,
              },
            ]}
          />
        </Settings.Section>

        {meals.map(meal => (
          <Panel.Root key={meal.id}>
            <DietBuilder.MealHeader
              title={meal.name}
              time={formatClockFromSeconds(meal.scheduledTimeInSeconds)}
              calories={meal.foods.reduce(
                (total, food) => total + food.calories,
                0,
              )}
            />
            <View>
              {meal.foods.map((food, foodIndex) => (
                <DietBuilder.FoodRow
                  key={food.foodId}
                  name={food.name}
                  grams={toGrams(food.amount, unitSystem)}
                  calories={food.calories}
                  isFirst={foodIndex === 0}
                />
              ))}
            </View>
          </Panel.Root>
        ))}
      </ScrollView>

      <StickyFooter>
        {selectedDiet.isActive ? (
          <Button
            label="Editar dieta"
            icon={PencilLine}
            onPress={() => router.navigate("/diet/edit")}
            style={{ flex: 1 }}
          />
        ) : (
          <Button
            label="Usar esta dieta"
            icon={RotateCcw}
            onPress={() => setIsActivateOpen(true)}
            style={{ flex: 1 }}
          />
        )}
      </StickyFooter>

      <ConfirmSheet
        visible={isActivateOpen}
        onClose={() => setIsActivateOpen(false)}
        title="Voltar a usar esta dieta?"
        description="Ela passa a ser a sua dieta do dia a dia. A dieta atual fica guardada em Minhas dietas."
        confirmLabel="Usar esta dieta"
        loading={activateDiet.isPending}
        onConfirm={() => activate(selectedDiet.id)}
      />
    </View>
  )
}

export default DietDetailScreen
