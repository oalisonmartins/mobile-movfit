import { X } from "lucide-react-native"
import { StyleSheet, TextInput, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { CategoryPicker } from "@/components/screens/recipe-editor/category-picker"
import { CoverPicker } from "@/components/screens/recipe-editor/cover-picker"
import { IngredientEditor } from "@/components/screens/recipe-editor/ingredient-editor"
import { RecipeTotals } from "@/components/screens/recipe-editor/recipe-totals"
import { ConfirmSheet } from "@/components/shared/bottom-sheet/confirm-sheet"
import { Button } from "@/components/shared/button"
import { ErrorState, ScreenSkeleton } from "@/components/shared/feedback"
import { FoodSheet } from "@/components/shared/food-sheet"
import { BackHeader, Screen, StickyFooter } from "@/components/shared/layout"
import { Text } from "@/components/shared/text"
import { fonts, radii, spacing } from "@/constants/theme"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"
import type { RecipeEditorState } from "@/hooks/screens/use-recipe-editor"

const FIELD_HEIGHT = 44
const NAME_FONT_SIZE = 15
const DESCRIPTION_FONT_SIZE = 14

type Props = RecipeEditorState

export const RecipeEditorScreen = ({
  title,
  isPending,
  errorMessage,
  refresh,
  onCancel,
  cover,
  name,
  description,
  categoryPicker,
  ingredientsError,
  ingredients,
  onAddIngredient,
  totalsLabel,
  isSubmitting,
  onSubmit,
  foodSheet,
  discardSheet,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const fieldStyle = {
    backgroundColor: colors.recipes.coverPickerBackground,
    borderColor: colors.recipes.coverPickerBorder,
    color: colors.text.primary,
  }

  const renderContent = () => {
    if (isPending) {
      return <ScreenSkeleton cards={2} />
    }

    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={refresh} />
    }

    return (
      <>
        <View style={styles.identity}>
          <CoverPicker
            isUploading={cover.isUploading}
            imageUrl={cover.imageUrl}
            onPress={cover.onPress}
            category={cover.category}
          />

          <View style={styles.fields}>
            <TextInput
              value={name.value}
              onChangeText={name.onChangeText}
              placeholder={RECIPE_EDITOR_COPY.namePlaceholder}
              placeholderTextColor={colors.text.placeholder}
              accessibilityLabel={RECIPE_EDITOR_COPY.nameLabel}
              accessibilityHint={name.error}
              style={[
                styles.field,
                styles.name,
                fieldStyle,
                name.error ? { borderColor: colors.text.danger } : null,
              ]}
            />
            <TextInput
              value={description.value}
              onChangeText={description.onChangeText}
              placeholder={RECIPE_EDITOR_COPY.descriptionPlaceholder}
              placeholderTextColor={colors.text.placeholder}
              accessibilityLabel={RECIPE_EDITOR_COPY.descriptionLabel}
              multiline
              style={[styles.field, styles.description, fieldStyle]}
            />
          </View>
        </View>

        {name.error ? (
          <Text variant="caption" color={colors.text.danger}>
            {name.error}
          </Text>
        ) : null}
        <CategoryPicker {...categoryPicker} />
        <IngredientEditor.Root
          error={ingredientsError}
          isEmpty={ingredients.length === 0}
          footer={<IngredientEditor.Add onPress={onAddIngredient} />}
        >
          {ingredients.map(({ key, ...ingredient }) => (
            <IngredientEditor.Row key={key} {...ingredient} />
          ))}
        </IngredientEditor.Root>
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        hasDock={false}
        contentStyle={styles.content}
        header={
          <BackHeader
            title={title}
            backIcon={X}
            backLabel={RECIPE_EDITOR_COPY.cancel}
            onBack={onCancel}
          />
        }
        footer={
          isPending || errorMessage ? undefined : (
            <StickyFooter>
              <View style={styles.footer}>
                <RecipeTotals label={totalsLabel} />
                <Button
                  label={RECIPE_EDITOR_COPY.submit}
                  size="lg"
                  isFullWidth
                  isLoading={isSubmitting}
                  onPress={onSubmit}
                />
              </View>
            </StickyFooter>
          )
        }
      >
        {renderContent()}
      </Screen>
      <FoodSheet {...foodSheet} />
      <ConfirmSheet
        {...discardSheet}
        title={RECIPE_EDITOR_COPY.discard.title}
        description={RECIPE_EDITOR_COPY.discard.description}
        confirmLabel={RECIPE_EDITOR_COPY.discard.confirm}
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
    gap: spacing[3.5],
  },
  identity: {
    flexDirection: "row",
    gap: spacing[3],
  },
  fields: {
    flex: 1,
    gap: spacing[2],
  },
  field: {
    minHeight: FIELD_HEIGHT,
    borderRadius: radii.field,
    borderWidth: 1,
    paddingHorizontal: spacing[3],
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: NAME_FONT_SIZE,
  },
  description: {
    paddingTop: spacing[3],
    fontFamily: fonts.medium,
    fontSize: DESCRIPTION_FONT_SIZE,
  },
  footer: {
    flex: 1,
    gap: spacing[2.5],
  },
})
