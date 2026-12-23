import { ChevronLeft, History, SearchX, Sparkles } from "lucide-react-native"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fromGrams, toGrams, UNIT_LABELS } from "@/application/adapters/units"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useGetFoodSearch } from "@/application/hooks/data/food/use-get-food-search"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { FOOD_AMOUNT_INPUT } from "@/presentation/constants/food-amount"
import { RECENT_FOODS_VISIBLE } from "@/presentation/constants/food-sheet"
import { FOOD_SHEET_COPY } from "@/presentation/copies/screens/food-sheet"
import { useRecentFoods } from "@/presentation/stores/recent-foods"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { EmptyState } from "@/shared/components/feedback"
import { Select, Stepper } from "@/shared/components/input"
import { SearchField } from "@/shared/components/search-field"
import { SegmentedControl } from "@/shared/components/segmented-control"
import { Text } from "@/shared/components/text"
import type { DietMeal, Food } from "@/shared/contracts/diet"
import { FoodSelection } from "@/shared/contracts/diet"
import { formatClockFromSeconds } from "@/shared/helpers/dates/format-clock-from-seconds"
import { clamp } from "@/shared/helpers/numbers/clamp"
import { useDebouncedValue } from "@/shared/hooks/use-debounced-value"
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

export function FoodSheet({
  isVisible,
  meals,
  initialMealId,
  isLoading = false,
  confirmLabel = "Adicionar",
  description = "Base TACO, Open Food Facts e USDA",
  canUseAutomaticAmount = false,
  onClose,
  onConfirm,
}: FoodSheetProps) {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const recentFoods = useRecentFoods(({ state }) => {
    return state.items
  })
  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useGetFoodSearch(debouncedTerm)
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
    recentFoods.map(recent => {
      return [recent.food.id, recent.grams]
    }),
  )
  function getDefaultAmount(item: Food) {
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
  function getDefaultGrams(item: Food) {
    return toGrams(getDefaultAmount(item), unitSystem)
  }
  const isSearching = debouncedTerm !== ""
  const visibleRecents = isSearching
    ? []
    : recentFoods.slice(0, RECENT_FOODS_VISIBLE)
  const results = search.data ?? []

  function openFood(item: Food) {
    setFood(item)
    setAmount(getDefaultAmount(item))
  }

  function quickAdd(item: Food) {
    onConfirm({
      food: item,
      grams: getDefaultGrams(item),
      mealId,
      isAmountAutomatic: canUseAutomaticAmount,
    })
  }

  function renderTile(item: Food) {
    return (
      <FoodTile
        food={item}
        grams={getDefaultGrams(item)}
        isQuickAddDisabled={isLoading}
        onPress={() => {
          openFood(item)
        }}
        onQuickAdd={() => {
          quickAdd(item)
        }}
      />
    )
  }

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
            onPress={() => {
              setFood(null)
            }}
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
              options={meals.map(meal => {
                return {
                  value: meal.id,
                  label: meal.name,
                  description: formatClockFromSeconds(
                    meal.scheduledTimeInSeconds,
                  ),
                }
              })}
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
            onPress={() => {
              onConfirm({ food, grams, mealId, isAmountAutomatic })
            }}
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
            keyExtractor={item => {
              return item.id
            }}
            style={styles.list}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            ItemSeparatorComponent={() => {
              return <View style={{ height: spacing[2] }} />
            }}
            ListHeaderComponent={
              <View style={{ gap: spacing[2], marginBottom: spacing[2] }}>
                {visibleRecents.length > 0 && (
                  <>
                    <SectionTitle title="Recentes" icon={History} />

                    {visibleRecents.map(recent => {
                      return (
                        <View key={recent.food.id}>
                          {renderTile(recent.food)}
                        </View>
                      )
                    })}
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
            renderItem={({ item }) => {
              return renderTile(item)
            }}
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
