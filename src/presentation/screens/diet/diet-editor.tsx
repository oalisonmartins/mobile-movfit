import { Pencil, Plus, TriangleAlert, X } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { FoodSheet } from "@/presentation/components/food-sheet"
import { DietBuilder } from "@/presentation/components/screens/diet/diet-builder"
import { MealTypePicker } from "@/presentation/components/screens/diet/meal-type-picker"
import { AddMealSheet } from "@/presentation/components/screens/diet-editor/add-meal-sheet"
import { MealBlock } from "@/presentation/components/screens/diet-editor/meal-block"
import { MealSettingsSheet } from "@/presentation/components/screens/diet-editor/meal-settings-sheet"
import { PlannedVersusGoal } from "@/presentation/components/screens/diet-editor/planned-versus-goal"
import { RenameSheet } from "@/presentation/components/screens/diet-editor/rename-sheet"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import type { UseDietEditorReturn } from "@/presentation/hooks/screens/diet/use-diet-editor"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { Button } from "@/shared/components/button"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { Input } from "@/shared/components/input"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"
import { SortableList } from "@/shared/components/sortable-list"
import { Text } from "@/shared/components/text"
import { motion, sizes, spacing } from "@/shared/theme"

interface DietEditorScreenProps extends UseDietEditorReturn {}

export function DietEditorScreen({
  title,
  cancelLabel,
  submitLabel,
  isPending,
  errorMessage,
  refresh,
  onCancel,
  isNew,
  renameButton,
  renameSheet,
  name,
  planned,
  automaticHint,
  mealsError,
  unrecognizedLabelsWarning,
  meals,
  onAddMeal,
  isSubmitting,
  onSubmit,
  foodSheet,
  addMealSheet,
  createMealSheet,
  mealSettingsSheet,
  discardSheet,
}: DietEditorScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  function renderContent() {
    if (isPending) {
      return <ScreenSkeleton cards={3} />
    }
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={refresh} />
    }

    return (
      <>
        {!!unrecognizedLabelsWarning && (
          <View style={styles.warning} accessibilityRole="alert">
            <TriangleAlert
              size={sizes.icon.md}
              color={colors.dietEditor.over}
            />

            <Text
              variant="caption"
              color={colors.dietEditor.over}
              style={styles.warningText}
            >
              {unrecognizedLabelsWarning}
            </Text>
          </View>
        )}

        {isNew ? (
          <Input
            label={DIET_EDITOR_COPY.nameLabel}
            placeholder={DIET_EDITOR_COPY.namePlaceholder}
            {...name}
          />
        ) : null}
        <View style={styles.meals}>
          <Text
            variant="label"
            tone="secondary"
            accessibilityRole="header"
            style={styles.mealsTitle}
          >
            {DIET_EDITOR_COPY.meals}
          </Text>
          {mealsError ? (
            <Text variant="caption" tone="danger">
              {mealsError}
            </Text>
          ) : null}
          {meals.map(
            ({
              key,
              foods,
              recipes,
              macros,
              guidance,
              suggestions,
              actions,
              onReorderFoods,
              ...meal
            }) => {
              return (
                <MealBlock.Root key={key} {...meal}>
                  <MealBlock.Macros macros={macros} />
                  <SortableList.Root onReorder={onReorderFoods}>
                    {foods.map(({ key: foodKey, ...food }, foodIndex) => {
                      return (
                        <SortableList.Item key={foodKey} index={foodIndex}>
                          <MealBlock.Food
                            {...food}
                            isSortable={foods.length > 1}
                          />
                        </SortableList.Item>
                      )
                    })}
                  </SortableList.Root>
                  {recipes.map(({ key: recipeKey, ...recipe }) => {
                    return (
                      <View key={recipeKey} style={styles.recipe}>
                        <DietBuilder.RecipeCard {...recipe} />
                      </View>
                    )
                  })}
                  <MealBlock.Suggestions
                    guidance={guidance}
                    suggestions={suggestions}
                  />
                  <MealBlock.Actions {...actions} />
                </MealBlock.Root>
              )
            },
          )}
          <Pressable
            onPress={onAddMeal}
            accessibilityRole="button"
            style={({ pressed }) => {
              return [styles.addMeal, pressed && styles.pressed]
            }}
          >
            <Plus size={sizes.icon.md} color={colors.dietEditor.addMeal} />
            <Text variant="bodyLg" color={colors.dietEditor.addMeal}>
              {DIET_EDITOR_COPY.addMeal}
            </Text>
          </Pressable>
        </View>
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock={false}
        contentStyle={styles.content}
        header={
          <View>
            <BackHeader
              title={title}
              subtitle={
                isNew ? undefined : (
                  <Pressable
                    onPress={renameButton.onPress}
                    accessibilityRole="button"
                    accessibilityLabel={renameButton.accessibilityLabel}
                    hitSlop={spacing[2]}
                    style={({ pressed }) => {
                      return [styles.rename, pressed && styles.pressed]
                    }}
                  >
                    <Text variant="sm" tone="muted" numberOfLines={1}>
                      {renameButton.label}
                    </Text>
                    <Pencil size={sizes.icon.xs} color={colors.text.muted} />
                  </Pressable>
                )
              }
              backIcon={X}
              backLabel={cancelLabel}
              onBack={onCancel}
            />
            {isPending || errorMessage ? null : (
              <View style={styles.summary}>
                <PlannedVersusGoal {...planned} hint={automaticHint} />
              </View>
            )}
          </View>
        }
        footer={
          isPending || errorMessage ? undefined : (
            <StickyFooter>
              <Button
                label={submitLabel}
                size="lg"
                isLoading={isSubmitting}
                onPress={onSubmit}
                style={styles.submit}
              />
            </StickyFooter>
          )
        }
      >
        {renderContent()}
      </Screen>
      <FoodSheet {...foodSheet} />
      <AddMealSheet {...addMealSheet} />
      <MealTypePicker.CreateSheet {...createMealSheet} />
      <MealSettingsSheet {...mealSettingsSheet} />
      <RenameSheet {...renameSheet} />
      <ConfirmSheet
        {...discardSheet}
        title={DIET_EDITOR_COPY.discard.title}
        description={DIET_EDITOR_COPY.discard.description}
        confirmLabel={DIET_EDITOR_COPY.discard.confirm}
        isDestructive
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    gap: spacing[4],
  },
  warning: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing[2],
    paddingHorizontal: spacing[1],
  },
  warningText: {
    flexShrink: 1,
  },
  meals: {
    gap: spacing[2.5],
  },
  mealsTitle: {
    paddingHorizontal: spacing[1],
  },
  summary: {
    paddingHorizontal: sizes.screen.paddingX,
    paddingTop: spacing[2],
    paddingBottom: spacing[3],
  },
  rename: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing[1.5],
  },
  recipe: {
    paddingVertical: spacing[2],
  },
  addMeal: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing[2],
    minHeight: sizes.minTouch,
    paddingHorizontal: spacing[1],
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
  submit: {
    flex: 1,
  },
})
