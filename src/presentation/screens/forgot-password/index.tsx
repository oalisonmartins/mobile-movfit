import { Control, UseFormHandleSubmit } from "react-hook-form"
import { StyleSheet } from "react-native"
import { Auth } from "@/presentation/components/screens/auth"
import { Button } from "@/presentation/components/shared/button"
import { Text } from "@/presentation/components/shared/text"
import { FORGOT_PASSWORD_COPY } from "@/presentation/copies/screens/forgot-password"
import { ForgotPasswordSchema } from "@/presentation/schemas/auth"

interface ForgotPasswordScreenProps {
  sentEmail: string | null
  control: Control<ForgotPasswordSchema>
  isSubmitting: boolean
  handleSubmit: UseFormHandleSubmit<ForgotPasswordSchema>
  sendLink: (data: ForgotPasswordSchema) => Promise<boolean>
  resendLink: () => Promise<void>
  correctEmail: () => void
  backToSignin: () => void
}

export const ForgotPasswordScreen = ({
  sentEmail,
  control,
  isSubmitting,
  handleSubmit,
  sendLink,
  resendLink,
  correctEmail,
  backToSignin,
}: ForgotPasswordScreenProps) => {
  if (sentEmail) {
    return (
      <Auth.Root>
        <Auth.Navigation />

        <Auth.ResultMessage.Root>
          <Auth.ResultMessage.Halo icon="mail" />
          <Auth.ResultMessage.Texts
            title={FORGOT_PASSWORD_COPY.sentTitle}
            message={FORGOT_PASSWORD_COPY.sentMessage}
          />
          <Auth.SentEmailCard
            email={sentEmail}
            correctLabel={FORGOT_PASSWORD_COPY.correctEmail}
            correctAccessibilityLabel={
              FORGOT_PASSWORD_COPY.correctEmailAccessibilityLabel
            }
            onCorrect={correctEmail}
          />
        </Auth.ResultMessage.Root>

        <Auth.Footer>
          <Button
            label={FORGOT_PASSWORD_COPY.backToSignin}
            size="lg"
            isFullWidth
            onPress={backToSignin}
          />

          <Button
            label={FORGOT_PASSWORD_COPY.resend}
            variant="quiet"
            size="lg"
            isFullWidth
            onPress={resendLink}
            isLoading={isSubmitting}
          />

          <Text variant="caption" tone="muted" style={styles.spamHint}>
            {FORGOT_PASSWORD_COPY.spamHint}
          </Text>
        </Auth.Footer>
      </Auth.Root>
    )
  }

  return (
    <Auth.Root>
      <Auth.Header
        icon="key"
        title={FORGOT_PASSWORD_COPY.title}
        subtitle={FORGOT_PASSWORD_COPY.subtitle}
      />

      <Auth.Panel>
        <Auth.Form>
          <Auth.ForgotPasswordFields control={control} />

          <Button
            label={FORGOT_PASSWORD_COPY.submit}
            size="lg"
            isFullWidth
            isLoading={isSubmitting}
            onPress={handleSubmit(sendLink)}
          />
        </Auth.Form>

        <Auth.SwitchLink
          label={FORGOT_PASSWORD_COPY.switchLabel}
          action={FORGOT_PASSWORD_COPY.switchAction}
          href="/(auth)/signin"
        />
      </Auth.Panel>
    </Auth.Root>
  )
}

const styles = StyleSheet.create({
  spamHint: {
    textAlign: "center",
  },
})
