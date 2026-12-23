import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import { FORGOT_PASSWORD_COPY } from "@/presentation/copies/screens/forgot-password"
import { Button } from "@/shared/components/button"
import { Text } from "@/shared/components/text"
import { AuthContainer } from "../auth-container"
import { AuthFooter } from "../auth-footer"
import { AuthNavigation } from "../auth-navigation"
import { AuthResultMessage } from "../auth-result-message"
import { SentEmailCard } from "./sent-email-card"

interface ForgotPasswordEmailSentProps {
  sentEmail: string
  isSubmitting: boolean
  onCorrect: () => void
  backToSignIn: () => void
  resendLink: () => Promise<void>
}

export function ForgotPasswordEmailSent({
  sentEmail,
  isSubmitting,
  onCorrect,
  backToSignIn,
  resendLink,
}: ForgotPasswordEmailSentProps) {
  const insets = useSafeAreaInsets()

  return (
    <AuthContainer insets={insets}>
      <AuthNavigation />

      <AuthResultMessage
        icon="mail"
        title={FORGOT_PASSWORD_COPY.sentTitle}
        message={FORGOT_PASSWORD_COPY.sentMessage}
      >
        <SentEmailCard
          email={sentEmail}
          correctLabel={FORGOT_PASSWORD_COPY.correctEmail}
          correctAccessibilityLabel={
            FORGOT_PASSWORD_COPY.correctEmailAccessibilityLabel
          }
          onCorrect={onCorrect}
        />
      </AuthResultMessage>

      <AuthFooter>
        <Button
          isFullWidth
          size="lg"
          onPress={backToSignIn}
          label={FORGOT_PASSWORD_COPY.backToSignIn}
        />

        <Button
          isFullWidth
          size="lg"
          variant="quiet"
          onPress={resendLink}
          isLoading={isSubmitting}
          label={FORGOT_PASSWORD_COPY.resend}
        />

        <Text variant="caption" tone="muted" style={styles.spamHint}>
          {FORGOT_PASSWORD_COPY.spamHint}
        </Text>
      </AuthFooter>
    </AuthContainer>
  )
}

const styles = StyleSheet.create({
  spamHint: {
    textAlign: "center",
  },
})
