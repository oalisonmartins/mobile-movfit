import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { DietMealList } from "@/presentation/components/screens/diet-detail/diet-meal-list"
import { DietSummaryCard } from "@/presentation/components/screens/diet-detail/diet-summary-card"
import { UseDietSheet } from "@/presentation/components/screens/diet-detail/use-diet-sheet"
import { ConfirmSheet } from "@/presentation/components/shared/bottom-sheet/confirm-sheet"
import { Button } from "@/presentation/components/shared/button"
import {
  ErrorState,
  ScreenSkeleton,
} from "@/presentation/components/shared/feedback"
import {
  BackHeader,
  Screen,
  StickyFooter,
} from "@/presentation/components/shared/layout"
import { Text } from "@/presentation/components/shared/text"
import { DIET_DETAIL_COPY } from "@/presentation/copies/screens/diet-detail"
import type { DietDetailState } from "@/presentation/hooks/screens/use-diet-detail"

type Props = DietDetailState

export const DietDetailScreen = ({
  isPending,
  error,
  refresh,
  onBack,
  title,
  subtitle,
  summary,
  meals,
  isActive,
  onUse,
  isActivating,
  onEdit,
  onRemove,
  removeSheet,
  confirmSheet,
}: Props) => {
  const renderContent = () => {
    if (isPending) return <ScreenSkeleton cards={3} />
    if (error) return <ErrorState message={error.message} onRetry={refresh} />

    return (
      <>
        <View style={styles.titles}>
          <Text variant="pageTitle" accessibilityRole="header">
            {title}
          </Text>
          <Text variant="sm" tone="muted">
            {subtitle}
          </Text>
        </View>
        <DietSummaryCard {...summary} />
        {meals.length > 0 ? (
          <DietMealList.Root title={DIET_DETAIL_COPY.meals}>
            {meals.map(({ id, ...meal }, mealIndex) => (
              <DietMealList.Meal key={id} isFirst={mealIndex === 0} {...meal} />
            ))}
          </DietMealList.Root>
        ) : null}
        <Button
          label={DIET_DETAIL_COPY.remove}
          variant="destructiveQuiet"
          isFullWidth
          onPress={onRemove}
        />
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
            title=""
            backLabel={DIET_DETAIL_COPY.back}
            onBack={onBack}
          />
        }
        footer={
          isPending || error ? undefined : (
            <StickyFooter>
              <View style={styles.footer}>
                {isActive ? (
                  <Button
                    label={DIET_DETAIL_COPY.edit}
                    size="lg"
                    isFullWidth
                    onPress={onEdit}
                  />
                ) : (
                  <>
                    <Button
                      label={DIET_DETAIL_COPY.use}
                      size="lg"
                      isFullWidth
                      isLoading={isActivating}
                      onPress={onUse}
                    />
                    <Text variant="caption" tone="muted" style={styles.hint}>
                      {DIET_DETAIL_COPY.useHint}
                    </Text>
                  </>
                )}
              </View>
            </StickyFooter>
          )
        }
      >
        {renderContent()}
      </Screen>
      <UseDietSheet {...confirmSheet} />
      <ConfirmSheet
        {...removeSheet}
        title={DIET_DETAIL_COPY.removeConfirm.title}
        description={DIET_DETAIL_COPY.removeConfirm.description}
        confirmLabel={DIET_DETAIL_COPY.removeConfirm.confirm}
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
  titles: {
    gap: spacing[0.5],
    paddingHorizontal: spacing[1],
  },
  footer: {
    flex: 1,
    gap: spacing[2],
  },
  hint: {
    textAlign: "center",
  },
})
