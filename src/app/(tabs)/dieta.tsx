import { router } from "expo-router"
import { PauseCircle, Plus, Salad, SlidersHorizontal } from "lucide-react-native"
import { useState } from "react"
import { View } from "react-native"
import { toast } from "sonner-native"

import {
  useActiveDiet,
  useAddNutritionEntry,
  useDeactivateDiet,
  useDietPreference,
  useNutritionEntries,
} from "@/api/diet"
import { pickProgress, useNutritionProgress } from "@/api/goals"
import type { NutritionProgressItem } from "@/api/types"
import { AppTopbar } from "@/components/AppTopbar"
import { ConfirmSheet } from "@/components/BottomSheet"
import { Button } from "@/components/Button"
import { EmptyState, ErrorState, ScreenSkeleton } from "@/components/Feedback"
import { FoodSheet } from "@/components/FoodSheet"
import { KeyValueRow, PageHeader, Panel, PanelTitle, Screen } from "@/components/Layout"
import { MealCard } from "@/components/MealCard"
import { MacroBar } from "@/components/Progress"
import { Text } from "@/components/Text"
import { formatNumber, todayApiDay } from "@/lib/format"
import { DIET_GOAL_LABELS, DIET_TYPE_LABELS, joinLabels } from "@/lib/labels"
import { useTheme } from "@/theme/ThemeProvider"

const describe = (item: NutritionProgressItem | undefined) =>
  item ? `${formatNumber(item.consumed)}${item.unit} / ${formatNumber(item.target)}${item.unit}` : "—"

export default function DietScreen() {
  const { colors, spacing } = useTheme()
  const today = todayApiDay()
  const diet = useActiveDiet()
  const preference = useDietPreference()
  const progress = useNutritionProgress(today)
  const entries = useNutritionEntries(today)
  const addEntry = useAddNutritionEntry()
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
  const subtitle = `Objetivo: ${DIET_GOAL_LABELS[pref.goal]} · ${pref.mealsPerDay} refeições por dia`

  if (!diet.data) {
    return (
      <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
        <PageHeader eyebrow="Dieta" title="Sua dieta" subtitle={subtitle} />
        <EmptyState
          icon={Salad}
          tone="success"
          title="Monte sua dieta para acompanhar as refeições do dia"
          description="Suas metas já estão calculadas. Organize as refeições e os alimentos — o resto a gente acompanha."
          actionLabel="Configurar minha dieta"
          onAction={() => router.navigate("/dieta/nova")}
        />
      </Screen>
    )
  }

  const activeDiet = diet.data
  const kcal = pickProgress(progress.data, "calories")
  const m = colors.progress.macros

  return (
    <Screen header={<AppTopbar />} onRefresh={refetch} refreshing={refreshing}>
      <PageHeader
        eyebrow={`Plano ativo: ${activeDiet.name ?? "Minha dieta"}`}
        title="Dieta"
        subtitle={subtitle}
        actions={
          <>
            <Button
              label="Desativar"
              icon={PauseCircle}
              variant="outline"
              size="sm"
              onPress={() => setConfirmOpen(true)}
            />
            <Button label="Adicionar alimento" icon={Plus} size="sm" onPress={() => setFood({ open: true })} />
          </>
        }
      />

      <Panel>
        <PanelTitle title="Metas diárias" />
        <View style={{ flexDirection: "row", alignItems: "baseline", gap: spacing[2] }}>
          <Text variant="price">{formatNumber(kcal?.consumed ?? 0)}</Text>
          <Text variant="bodyStrong" tone="muted">
            / {formatNumber(kcal?.target ?? 0)} kcal
          </Text>
        </View>
        <MacroBar
          label="Calorias"
          value={kcal?.consumed ?? 0}
          goal={kcal?.target ?? 0}
          unit="kcal"
          color={m.calories}
        />
        {(
          [
            ["proteins", "Proteína", m.protein],
            ["carbohydrates", "Carboidratos", m.carbs],
            ["fats", "Gordura", m.fat],
          ] as const
        ).map(([key, label, color]) => {
          const item = pickProgress(progress.data, key)
          return (
            <MacroBar
              key={key}
              label={label}
              value={item?.consumed ?? 0}
              goal={item?.target ?? 0}
              unit="g"
              color={color}
            />
          )
        })}
        <View>
          <KeyValueRow first label="Fibras" value={describe(pickProgress(progress.data, "fibers"))} />
          <KeyValueRow label="Açúcares totais" value={describe(pickProgress(progress.data, "total_sugars"))} />
          <KeyValueRow label="Açúcares adicionados" value={describe(pickProgress(progress.data, "added_sugars"))} />
        </View>
      </Panel>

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

      <Panel>
        <PanelTitle
          title="Preferências da dieta"
          action={
            <Button
              label="Editar"
              icon={SlidersHorizontal}
              variant="ghost"
              size="sm"
              onPress={() => router.navigate("/preferencias")}
            />
          }
        />
        <View>
          <KeyValueRow first label="Tipo de dieta" value={DIET_TYPE_LABELS[pref.dietType]} />
          <KeyValueRow label="Refeições por dia" value={String(pref.mealsPerDay)} />
          <KeyValueRow label="Restrições" value={joinLabels(pref.restrictions)} />
          <KeyValueRow label="Alergias" value={joinLabels(pref.allergies)} />
        </View>
      </Panel>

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
