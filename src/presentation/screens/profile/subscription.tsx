import { StyleSheet, View } from "react-native"
import { PlanCard } from "@/presentation/components/screens/subscription/plan-card"
import { SUBSCRIPTION_COPY } from "@/presentation/copies/screens/subscription"
import type { UseSubscriptionPlansReturn } from "@/presentation/hooks/screens/profile/use-subscription-plans"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { BackHeader, Screen } from "@/shared/components/layout"
import { PillSwitch } from "@/shared/components/pill-switch"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

interface SubscriptionScreenProps extends UseSubscriptionPlansReturn {}

export function SubscriptionScreen({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  description,
  billing,
  plans,
}: SubscriptionScreenProps) {
  function renderContent() {
    if (isLoading) {
      return <ScreenSkeleton cards={2} />
    }
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={onRetry} />
    }

    return (
      <>
        <View style={styles.heading}>
          <Text variant="pageTitle">{SUBSCRIPTION_COPY.headline}</Text>
          {description ? (
            <Text variant="body" tone="secondary">
              {description}
            </Text>
          ) : null}
        </View>
        <PillSwitch {...billing} />
        {plans.map(({ id, ...plan }) => {
          return <PlanCard key={id} {...plan} />
        })}
        <Text variant="caption" tone="muted" style={styles.footer}>
          {SUBSCRIPTION_COPY.footer}
        </Text>
      </>
    )
  }

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      header={
        <BackHeader
          title={SUBSCRIPTION_COPY.title}
          onBack={onBack}
          backLabel={SUBSCRIPTION_COPY.back}
        />
      }
    >
      {renderContent()}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[1],
    gap: spacing[3.5],
  },
  heading: {
    gap: spacing[1],
  },
  footer: {
    textAlign: "center",
  },
})
