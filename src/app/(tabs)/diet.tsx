import { router } from "expo-router"
import { Pause, Salad, SlidersHorizontal, UtensilsCrossed } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"
import { AppTopbar } from "@/components/AppTopbar"
import { ConfirmSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { FoodSheet } from "@/components/FoodSheet"
import { KeyValueRow, PageHeader, Screen } from "@/components/Layout"
import { MacroSummary } from "@/components/MacroSummary"
import { MealCard } from "@/components/MealCard"
import { Panel } from "@/components/Panel"
import { DIET_TYPE_LABELS, GOAL_LABELS } from "@/constants/labels"
import { useDeactivateDiet } from "@/hooks/mutations/diet/use-deactive-diet"
import { useCreateNutritionEntry } from "@/hooks/mutations/nutrition/use-create-nutrition-entry"
import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useNutritionEntries } from "@/hooks/queries/nutrition/use-nutrition-entries"
import {
  NutritionProgressItem,
  pickProgress,
  useNutritionProgress,
} from "@/hooks/queries/nutrition/use-nutrition-progress"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { joinLabels } from "@/utils/join-labels"
import { formatNumber } from "@/utils/numbers/format-number"

const describe = (item: NutritionProgressItem | undefined) =>
  item ? `${formatNumber(item.consumed)}${item.unit} / ${formatNumber(item.target)}${item.unit}` : "—"

export default function DietScreen() {
  const today = toApiDate(nowInTimezone())

  const diet = useActiveDiet()
  const preference = useDietPreference()
  const progress = useNutritionProgress(today)
  const entries = useNutritionEntries(today)
  const addEntry = useCreateNutritionEntry()
  const deactivate = useDeactivateDiet()
  const [food, setFood] = useState<{ open: boolean; mealId?: string }>({ open: false })
  const [confirmOpen, setConfirmOpen] = useState(false)

  const refetch = () => {
    for (const q of [diet, preference, progress, entries]) q.refetch()
  }
  const refreshing = [diet, preference, progress, entries].some(q => q.isRefetching)

  if (diet.isPending || preference.isPending) {
    return (
      <Screen header={<AppTopbar />}>
        <ScreenSkeleton cards={3} />
      </Screen>
    )
  }

  if (diet.isError || preference.isError) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
        <ErrorState message={(diet.error ?? preference.error)?.message} onRetry={refetch} />
      </Screen>
    )
  }

  const pref = preference.data
  const mealsPerDay = `${pref.mealsPerDay} refeições por dia`

  if (!diet.data) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
        <PageHeader eyebrow="Dieta" title="Sua dieta" subtitle={mealsPerDay} />
        <EmptyState
          icon={Salad}
          tone="success"
          title="Monte sua dieta para acompanhar as refeições do dia"
          description="Suas metas já estão calculadas. Organize as refeições e os alimentos — o resto a gente acompanha."
          actionLabel="Configurar minha dieta"
          onAction={() => router.navigate("/diet/new")}
        />
      </Screen>
    )
  }

  const activeDiet = diet.data

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
      <PageHeader
        eyebrow="Dieta"
        title={activeDiet.name || "Minha dieta"}
        subtitle={`${GOAL_LABELS[activeDiet.goal]} · ${mealsPerDay}`}
        actions={
          <>
            <Button label="Desativar" icon={Pause} variant="outline" size="sm" onPress={() => setConfirmOpen(true)} />
            <Button label="Novo alimento" icon={UtensilsCrossed} size="sm" onPress={() => setFood({ open: true })} />
          </>
        }
      />

      <Panel.Container>
        <Panel.Header title="Metas diárias" />

        <MacroSummary progress={progress.data} />

        <View>
          <KeyValueRow first label="Fibras" value={describe(pickProgress(progress.data, "fibers"))} />
          <KeyValueRow label="Açúcares totais" value={describe(pickProgress(progress.data, "total_sugars"))} />
          <KeyValueRow label="Açúcares adicionados" value={describe(pickProgress(progress.data, "added_sugars"))} />
        </View>
      </Panel.Container>

      {activeDiet.meals
        .slice()
        .sort((a, b) => a.scheduledTimeInSeconds - b.scheduledTimeInSeconds)
        .map(meal => (
          <MealCard
            key={meal.id}
            meal={meal}
            entries={(entries.data ?? []).filter(e => e.mealId === meal.id)}
            onAddFood={() => setFood({ open: true, mealId: meal.id })}
          />
        ))}

      <Panel.Container>
        <Panel.Header
          title="Preferências da dieta"
          action={
            <Button
              label="Editar"
              icon={SlidersHorizontal}
              variant="ghost"
              size="sm"
              onPress={() => router.navigate("/preferences")}
            />
          }
        />
        <View>
          <KeyValueRow first label="Tipo de dieta" value={DIET_TYPE_LABELS[pref.dietType]} />
          <KeyValueRow label="Refeições por dia" value={String(pref.mealsPerDay)} />
          <KeyValueRow label="Restrições" value={joinLabels(pref.restrictions)} />
          <KeyValueRow label="Alergias" value={joinLabels(pref.allergies)} />
        </View>
      </Panel.Container>

      <FoodSheet
        visible={food.open}
        onClose={() => setFood({ open: false })}
        meals={activeDiet.meals}
        initialMealId={food.mealId}
        loading={addEntry.isPending}
        onConfirm={({ food: selected, grams, mealId }) =>
          addEntry.mutate(
            {
              foodId: selected.id,
              amountConsumedInGrams: grams,
              consumedAt: new Date().toISOString(),
              mealId,
              dietId: activeDiet.id,
            },
            {
              onSuccess: () => {
                toast.success(`${selected.name} adicionado`)
                setFood({ open: false })
              },
              onError: e => toast.error(e.message),
            },
          )
        }
      />

      <ConfirmSheet
        visible={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Desativar a dieta atual?"
        description="Você deixa de acompanhar as refeições desta dieta. Suas metas continuam calculadas e você pode montar outra quando quiser."
        confirmLabel="Desativar"
        destructive
        loading={deactivate.isPending}
        onConfirm={() =>
          deactivate.mutate(undefined, {
            onSuccess: () => {
              setConfirmOpen(false)
              toast.success("Dieta desativada")
            },
            onError: e => toast.error(e.message),
          })
        }
      />
    </Screen>
  )
}
