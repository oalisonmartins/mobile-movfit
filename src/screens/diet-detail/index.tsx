import { StyleSheet, View } from "react-native"
import { Button } from "@/components/common/Button"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, Screen, StickyFooter } from "@/components/common/Layout"
import { Text } from "@/components/common/Text"
import { DietMealList } from "@/components/screens/diet-detail/DietMealList"
import { DietSummaryCard } from "@/components/screens/diet-detail/DietSummaryCard"
import { UseDietSheet } from "@/components/screens/diet-detail/UseDietSheet"
import { spacing } from "@/constants/theme"
import { DIET_DETAIL_COPY } from "@/copies/screens/diet-detail"
import type { DietDetailState } from "@/hooks/screens/use-diet-detail"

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
      </>
    )
  }

  return (
    <View style={styles.container}>
      <Screen
        withDock={false}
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
                    fullWidth
                    onPress={onEdit}
                  />
                ) : (
                  <>
                    <Button
                      label={DIET_DETAIL_COPY.use}
                      size="lg"
                      fullWidth
                      loading={isActivating}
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
