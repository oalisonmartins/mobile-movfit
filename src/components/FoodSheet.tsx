import { ChevronLeft, Search, SearchX } from "lucide-react-native"
import { useEffect, useState } from "react"
import { ActivityIndicator, FlatList, Pressable, View } from "react-native"

import { scaleMacros, useFoodSearch } from "@/api/foods"
import type { DietMeal, Food } from "@/api/types"
import { formatNumber, secondsToClock } from "@/lib/format"
import { useDebounced } from "@/lib/useDebounced"
import { useTheme } from "@/theme/ThemeProvider"
import { BottomSheet } from "./BottomSheet"
import { Button } from "./Button"
import { EmptyState } from "./Feedback"
import { Select, Stepper, TextField } from "./Inputs"
import { Text } from "./Text"

export interface FoodSelection {
  food: Food
  grams: number
  mealId?: string
}

/**
 * Sheet de alimento: busca com debounce na API, escolha da refeição,
 * quantidade com stepper e preview de macros.
 */
export function FoodSheet({
  visible,
  onClose,
  onConfirm,
  meals,
  initialMealId,
  loading,
  confirmLabel = "Adicionar",
}: {
  visible: boolean
  onClose: () => void
  onConfirm: (selection: FoodSelection) => void
  /** Quando informado, mostra a escolha da refeição */
  meals?: DietMeal[]
  initialMealId?: string
  loading?: boolean
  confirmLabel?: string
}) {
  const { colors, spacing, sizes } = useTheme()
  const [term, setTerm] = useState("")
  const debounced = useDebounced(term.trim(), 300)
  const search = useFoodSearch(debounced)
  const [food, setFood] = useState<Food | null>(null)
  const [grams, setGrams] = useState(100)
  const [mealId, setMealId] = useState(initialMealId)

  useEffect(() => {
    if (visible) {
      setMealId(initialMealId ?? meals?.[0]?.id)
    } else {
      setFood(null)
      setTerm("")
      setGrams(100)
    }
  }, [visible, initialMealId, meals])

  const macros = food ? scaleMacros(food, grams) : null

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={food ? food.name : "Adicionar alimento"}
      description={
        food
          ? `${formatNumber(food.macros.caloriesPer100g)} kcal a cada 100 g`
          : "Busque na base TACO, Open Food Facts e USDA"
      }
      scroll={!!food}
    >
      {food && macros ? (
        <>
          <Pressable
            onPress={() => setFood(null)}
            accessibilityRole="button"
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing[1],
              alignSelf: "flex-start",
              minHeight: 32,
            }}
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
              options={meals.map(m => ({
                value: m.id,
                label: m.name,
                description: secondsToClock(m.scheduledTimeInSeconds),
              }))}
            />
          ) : null}
          <Stepper label="Quantidade" value={grams} onChange={setGrams} step={10} min={1} max={2000} unit="g" />
          <MacroPreview
            items={[
              {
                label: "Calorias",
                value: `${formatNumber(macros.calories)} kcal`,
                color: colors.progress.macros.calories,
              },
              {
                label: "Proteínas",
                value: `${formatNumber(macros.proteins, 1)} g`,
                color: colors.progress.macros.protein,
              },
              {
                label: "Carboidratos",
                value: `${formatNumber(macros.carbs, 1)} g`,
                color: colors.progress.macros.carbs,
              },
              { label: "Fibras", value: `${formatNumber(macros.fibers, 1)} g`, color: colors.progress.macros.fat },
            ]}
          />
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
          <TextField
            subtle
            icon={Search}
            placeholder="Buscar alimento (ex.: arroz, frango)"
            value={term}
            onChangeText={setTerm}
            autoCorrect={false}
            returnKeyType="search"
            accessibilityLabel="Buscar alimento"
          />
          <FlatList
            data={search.data ?? []}
            keyExtractor={f => f.id}
            style={{ maxHeight: 420 }}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
              search.isFetching ? (
                <ActivityIndicator color={colors.status.activityIndicator} style={{ marginVertical: spacing[2] }} />
              ) : null
            }
            ListEmptyComponent={
              search.isPending ? null : (
                <EmptyState
                  variant="inline"
                  icon={SearchX}
                  title={search.isError ? search.error.message : "Nenhum alimento encontrado. Tente outro termo."}
                />
              )
            }
            renderItem={({ item }) => (
              <Pressable
                onPress={() => setFood(item)}
                accessibilityRole="button"
                accessibilityLabel={`${item.name}, ${formatNumber(item.macros.caloriesPer100g)} kcal por 100 gramas`}
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "center",
                  gap: spacing[3],
                  minHeight: 56,
                  paddingVertical: spacing[2],
                  borderBottomWidth: 1,
                  borderBottomColor: colors.surface.divider,
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <View style={{ flex: 1 }}>
                  <Text variant="bodyStrong" numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text variant="caption" tone="muted">
                    {[item.brand, item.source].filter(Boolean).join(" · ")}
                  </Text>
                </View>
                <Text variant="label" tone="brand">
                  {formatNumber(item.macros.caloriesPer100g)} kcal
                </Text>
              </Pressable>
            )}
          />
        </>
      )}
    </BottomSheet>
  )
}

function MacroPreview({ items }: { items: { label: string; value: string; color: string }[] }) {
  const { colors, spacing, radii } = useTheme()
  return (
    <View accessibilityLabel="Prévia de macros" style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2] }}>
      {items.map(item => (
        <View
          key={item.label}
          style={{
            width: "48.5%",
            padding: spacing[3],
            borderRadius: radii.lg,
            backgroundColor: colors.surface.subtle,
            gap: 2,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[1.5] }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: item.color }} />
            <Text variant="caption" tone="muted">
              {item.label}
            </Text>
          </View>
          <Text variant="panelTitle">{item.value}</Text>
        </View>
      ))}
    </View>
  )
}
