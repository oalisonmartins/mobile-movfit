import { ChevronLeft, History, SearchX, Sparkles } from "lucide-react-native"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { EmptyState } from "@/components/common/Feedback"
import { Select, Stepper } from "@/components/common/Input"
import { SearchField } from "@/components/common/SearchField"
import { Text } from "@/components/common/Text"
import { useFoodSearch } from "@/hooks/queries/food/use-food-search"
import { useDebouncedValue } from "@/hooks/use-debounced-value"
import { useRecentFoodsStore } from "@/stores/recent-foods"
import type { DietMeal, Food } from "@/types/diet"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { formatNumber } from "@/utils/numbers/format-number"
import { FoodTile } from "./FoodTile"
import { GramPresets } from "./GramPresets"
import { MacroPreview } from "./MacroPreview"
import { MealChips } from "./MealChips"
import { SectionTitle } from "./SectionTitle"

const DEFAULT_GRAMS = 100

const RECENT_FOODS_VISIBLE = 4

export interface FoodSelection {
  food: Food
  grams: number
  mealId?: string
}

type Props = {
  visible: boolean
  onClose: () => void
  onConfirm: (selection: FoodSelection) => void
  meals?: DietMeal[]
  initialMealId?: string
  loading?: boolean
  confirmLabel?: string
  description?: string
}

export const FoodSheet = ({
  visible,
  onClose,
  onConfirm,
  meals,
  initialMealId,
  loading = false,
  confirmLabel = "Adicionar",
  description = "Base TACO, Open Food Facts e USDA",
}: Props) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const recentFoods = useRecentFoodsStore(state => state.items)
  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useFoodSearch(debouncedTerm)
  const [food, setFood] = useState<Food | null>(null)
  const [grams, setGrams] = useState(DEFAULT_GRAMS)
  const [mealId, setMealId] = useState(initialMealId)

  useEffect(() => {
    if (visible) {
      setMealId(initialMealId ?? meals?.[0]?.id)
      return
    }

    setFood(null)
    setTerm("")
    setGrams(DEFAULT_GRAMS)
  }, [visible, initialMealId, meals])

  const recentGramsByFoodId = new Map(recentFoods.map(recent => [recent.food.id, recent.grams]))
  const getDefaultGrams = (item: Food) => recentGramsByFoodId.get(item.id) ?? DEFAULT_GRAMS
  const isSearching = debouncedTerm !== ""
  const visibleRecents = isSearching ? [] : recentFoods.slice(0, RECENT_FOODS_VISIBLE)
  const results = search.data ?? []

  const openFood = (item: Food) => {
    setFood(item)
    setGrams(getDefaultGrams(item))
  }

  const quickAdd = (item: Food) => onConfirm({ food: item, grams: getDefaultGrams(item), mealId })

  const renderTile = (item: Food) => (
    <FoodTile
      food={item}
      grams={getDefaultGrams(item)}
      isQuickAddDisabled={loading}
      onPress={() => openFood(item)}
      onQuickAdd={() => quickAdd(item)}
    />
  )

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={food ? food.name : "Adicionar alimento"}
      description={food ? `${formatNumber(food.macros.caloriesPer100g)} kcal a cada 100 g` : description}
      scroll={!!food}
    >
      {food ? (
        <>
          <Pressable
            onPress={() => setFood(null)}
            accessibilityRole="button"
            style={[styles.back, { gap: spacing[1] }]}
          >
            <ChevronLeft size={sizes.icon.sm} color={colors.text.brand} />
            <Text variant="label" tone="brand">
              Voltar à busca
            </Text>
          </Pressable>
          {meals?.length ? (
            <Select
              label="Refeição"
              value={mealId}
              onChange={setMealId}
              options={meals.map(meal => ({
                value: meal.id,
                label: meal.name,
                description: formatClockFromSeconds(meal.scheduledTimeInSeconds),
              }))}
            />
          ) : null}
          <Stepper label="Quantidade" value={grams} onChange={setGrams} step={10} min={1} max={2000} unit="g" />
          <GramPresets value={grams} onChange={setGrams} />
          <MacroPreview food={food} grams={grams} />
          <Button
            label={confirmLabel}
            loading={loading}
            disabled={grams < 1}
            onPress={() => onConfirm({ food, grams, mealId })}
            fullWidth
          />
        </>
      ) : (
        <>
          {meals?.length ? <MealChips meals={meals} value={mealId} onChange={setMealId} /> : null}
          <SearchField
            value={term}
            placeholder="Arroz, frango, banana…"
            accessibilityLabel="Buscar alimento"
            onChangeText={setTerm}
          />
          <FlatList
            data={results}
            keyExtractor={item => item.id}
            style={styles.list}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            ItemSeparatorComponent={() => <View style={{ height: spacing[2] }} />}
            ListHeaderComponent={
              <View style={{ gap: spacing[2], marginBottom: spacing[2] }}>
                {visibleRecents.length > 0 ? (
                  <>
                    <SectionTitle title="Recentes" icon={History} />
                    {visibleRecents.map(recent => (
                      <View key={recent.food.id}>{renderTile(recent.food)}</View>
                    ))}
                  </>
                ) : null}
                <SectionTitle
                  title={isSearching ? `Resultados para “${debouncedTerm}”` : "Sugestões"}
                  icon={isSearching ? undefined : Sparkles}
                  detail={isSearching && results.length > 0 ? `${results.length}` : undefined}
                />
                {search.isFetching ? <ActivityIndicator color={colors.status.activityIndicator} /> : null}
              </View>
            }
            ListEmptyComponent={
              search.isPending ? undefined : (
                <EmptyState
                  variant="inline"
                  icon={SearchX}
                  title={search.isError ? search.error.message : "Nenhum alimento encontrado"}
                  description={search.isError ? undefined : "Tente um termo mais curto ou o nome sem a marca."}
                />
              )
            }
            renderItem={({ item }) => renderTile(item)}
          />
        </>
      )}
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  back: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    minHeight: 32,
  },
  list: {
    height: 460,
    flexShrink: 1,
  },
})
