import { StyleSheet, View } from "react-native"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { BackHeader, Screen } from "@/components/common/Layout"
import { Text } from "@/components/common/Text"
import { BillingSwitch } from "@/components/screens/subscription/BillingSwitch"
import { PlanCard } from "@/components/screens/subscription/PlanCard"
import { spacing } from "@/constants/theme"
import { SUBSCRIPTION_COPY } from "@/copies/screens/subscription"
import type { SubscriptionPlansState } from "@/hooks/useSubscriptionPlans"

type Props = SubscriptionPlansState

export const SubscriptionScreen = ({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  description,
  billing,
  plans,
}: Props) => {
  const renderContent = () => {
    if (isLoading) return <ScreenSkeleton cards={2} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />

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
        <BillingSwitch {...billing} />
        {plans.map(({ id, ...plan }) => (
          <PlanCard key={id} {...plan} />
        ))}
        <Text variant="caption" tone="muted" style={styles.footer}>
          {SUBSCRIPTION_COPY.footer}
        </Text>
      </>
    )
  }

  return (
    <Screen
      withDock={false}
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
