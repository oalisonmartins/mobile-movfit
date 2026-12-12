import { ChevronLeft, History, SearchX, Sparkles } from "lucide-react-native"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { FOOD_AMOUNT_INPUT } from "@/constants/food-amount"
import { RECENT_FOODS_VISIBLE } from "@/constants/food-sheet"
import { UNIT_LABELS } from "@/constants/units"
import type { DietMeal, Food } from "@/domain/types/diet"
import { FoodSelection } from "@/domain/types/food-selection"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { EmptyState } from "@/presentation/components/shared/feedback"
import { Select, Stepper } from "@/presentation/components/shared/input"
import { SearchField } from "@/presentation/components/shared/search-field"
import { SegmentedControl } from "@/presentation/components/shared/segmented-control"
import { Text } from "@/presentation/components/shared/text"
import { FOOD_SHEET_COPY } from "@/presentation/copies/screens/food-sheet"
import { useFoodSearch } from "@/presentation/hooks/data/food/use-food-search"
import { useDebouncedValue } from "@/presentation/hooks/use-debounced-value"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useRecentFoods } from "@/presentation/stores/recent-foods"
import { formatClockFromSeconds } from "@/utils/dates/format-clock-from-seconds"
import { clamp } from "@/utils/numbers/clamp"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { fromGrams } from "@/utils/units/from-grams"
import { toGrams } from "@/utils/units/to-grams"
import { FoodTile } from "./food-tile"
import { GramPresets } from "./gram-presets"
import { MacroPreview } from "./macro-preview"
import { MealChips } from "./meal-chips"
import { SectionTitle } from "./section-title"

type AmountMode = "automatic" | "manual"

interface FoodSheetProps {
  isVisible: boolean
  meals?: DietMeal[]
  initialMealId?: string
  isLoading?: boolean
  confirmLabel?: string
  description?: string
  canUseAutomaticAmount?: boolean
  onClose: () => void
  onConfirm: (selection: FoodSelection) => void
}

export const FoodSheet = ({
  isVisible,
  meals,
  initialMealId,
  isLoading = false,
  confirmLabel = "Adicionar",
  description = "Base TACO, Open Food Facts e USDA",
  canUseAutomaticAmount = false,
  onClose,
  onConfirm,
}: FoodSheetProps) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const recentFoods = useRecentFoods(({ state }) => state.items)
  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useFoodSearch(debouncedTerm)
  const { unitSystem } = useUnitSystem()
  const amountInput = FOOD_AMOUNT_INPUT[unitSystem]
  const foodAmountUnit = UNIT_LABELS[unitSystem].foodAmount
  const [food, setFood] = useState<Food | null>(null)
  const [amount, setAmount] = useState(amountInput.initial)
  const grams = toGrams(amount, unitSystem)
  const [mealId, setMealId] = useState(initialMealId)
  const [amountMode, setAmountMode] = useState<AmountMode>("automatic")
  const isAmountAutomatic = canUseAutomaticAmount && amountMode === "automatic"

  useEffect(() => {
    if (isVisible) {
      setMealId(initialMealId ?? meals?.[0]?.id)
      return
    }

    setFood(null)
    setTerm("")
    setAmount(amountInput.initial)
    setAmountMode("automatic")
  }, [isVisible, initialMealId, meals, amountInput.initial])

  const recentGramsByFoodId = new Map(
    recentFoods.map(recent => [recent.food.id, recent.grams]),
  )
  const getDefaultAmount = (item: Food) => {
    const recentGrams = recentGramsByFoodId.get(item.id)

    if (recentGrams === undefined) {
      return amountInput.initial
    }

    return clamp(
      Math.round(fromGrams(recentGrams, unitSystem)),
      amountInput.min,
      amountInput.max,
    )
  }
  const getDefaultGrams = (item: Food) =>
    toGrams(getDefaultAmount(item), unitSystem)
  const isSearching = debouncedTerm !== ""
  const visibleRecents = isSearching
    ? []
    : recentFoods.slice(0, RECENT_FOODS_VISIBLE)
  const results = search.data ?? []

  const openFood = (item: Food) => {
    setFood(item)
    setAmount(getDefaultAmount(item))
  }

  const quickAdd = (item: Food) =>
    onConfirm({
      food: item,
      grams: getDefaultGrams(item),
      mealId,
      isAmountAutomatic: canUseAutomaticAmount,
    })

  const renderTile = (item: Food) => (
    <FoodTile
      food={item}
      grams={getDefaultGrams(item)}
      isQuickAddDisabled={isLoading}
      onPress={() => openFood(item)}
      onQuickAdd={() => quickAdd(item)}
    />
  )

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={food ? food.name : "Adicionar alimento"}
      description={
        food
          ? `${formatNumber(food.macros.caloriesPer100g)} kcal a cada 100 g${unitSystem === "IMPERIAL" ? ` (${formatFoodAmount(fromGrams(100, unitSystem), unitSystem)})` : ""}`
          : description
      }
      isScrollable={!!food}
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

          {!!meals?.length && (
            <Select
              label="Refeição"
              value={mealId}
              onChange={setMealId}
              options={meals.map(meal => ({
                value: meal.id,
                label: meal.name,
                description: formatClockFromSeconds(
                  meal.scheduledTimeInSeconds,
                ),
              }))}
            />
          )}

          {canUseAutomaticAmount && (
            <SegmentedControl
              accessibilityLabel={FOOD_SHEET_COPY.amountMode}
              options={[
                { value: "automatic", label: FOOD_SHEET_COPY.automatic },
                { value: "manual", label: FOOD_SHEET_COPY.manual },
              ]}
              value={amountMode}
              onChange={setAmountMode}
            />
          )}

          {isAmountAutomatic && (
            <Text variant="body" tone="secondary">
              {FOOD_SHEET_COPY.automaticDescription}
            </Text>
          )}

          {!isAmountAutomatic && (
            <Stepper
              label="Quantidade"
              value={amount}
              onChange={setAmount}
              step={amountInput.step}
              min={amountInput.min}
              max={amountInput.max}
              unit={foodAmountUnit}
            />
          )}

          {!isAmountAutomatic && (
            <GramPresets
              value={amount}
              presets={amountInput.presets}
              unit={foodAmountUnit}
              onChange={setAmount}
            />
          )}

          {!isAmountAutomatic && <MacroPreview food={food} grams={grams} />}

          <Button
            label={confirmLabel}
            isLoading={isLoading}
            isDisabled={!isAmountAutomatic && amount < amountInput.min}
            onPress={() =>
              onConfirm({ food, grams, mealId, isAmountAutomatic })
            }
            isFullWidth
          />
        </>
      ) : (
        <>
          {!!meals?.length && (
            <MealChips meals={meals} value={mealId} onChange={setMealId} />
          )}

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
            ItemSeparatorComponent={() => (
              <View style={{ height: spacing[2] }} />
            )}
            ListHeaderComponent={
              <View style={{ gap: spacing[2], marginBottom: spacing[2] }}>
                {visibleRecents.length > 0 && (
                  <>
                    <SectionTitle title="Recentes" icon={History} />

                    {visibleRecents.map(recent => (
                      <View key={recent.food.id}>
                        {renderTile(recent.food)}
                      </View>
                    ))}
                  </>
                )}

                <SectionTitle
                  title={
                    isSearching
                      ? `Resultados para “${debouncedTerm}”`
                      : "Sugestões"
                  }
                  icon={isSearching ? undefined : Sparkles}
                  detail={
                    isSearching && results.length > 0
                      ? `${results.length}`
                      : undefined
                  }
                />

                {search.isFetching && (
                  <ActivityIndicator color={colors.status.activityIndicator} />
                )}
              </View>
            }
            ListEmptyComponent={
              search.isPending ? undefined : (
                <EmptyState
                  variant="inline"
                  icon={SearchX}
                  title={
                    search.isError
                      ? search.error.message
                      : "Nenhum alimento encontrado"
                  }
                  description={
                    search.isError
                      ? undefined
                      : "Tente um termo mais curto ou o nome sem a marca."
                  }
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
