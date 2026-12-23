import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { PasswordRules } from "@/presentation/components/screens/auth/password-rules"
import { CHANGE_PASSWORD_COPY } from "@/presentation/copies/screens/change-password"
import type { UseChangePasswordReturn } from "@/presentation/hooks/screens/profile/use-change-password"
import { Button } from "@/shared/components/button"
import { ControlledPasswordInput } from "@/shared/components/input"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"

interface ChangePasswordScreenProps extends UseChangePasswordReturn {}

export function ChangePasswordScreen({
  onBack,
  control,
  newPassword,
  hasPassword,
  isSubmitting,
  onSubmit,
  isSendingReset,
  onForgot,
}: ChangePasswordScreenProps) {
  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      header={
        <BackHeader
          title={CHANGE_PASSWORD_COPY.title}
          onBack={onBack}
          backLabel={CHANGE_PASSWORD_COPY.back}
        />
      }
      footer={
        <StickyFooter>
          <View style={styles.actions}>
            <Button
              label={CHANGE_PASSWORD_COPY.save}
              size="lg"
              isLoading={isSubmitting}
              isFullWidth
              onPress={onSubmit}
            />
            {hasPassword && (
              <Button
                label={CHANGE_PASSWORD_COPY.forgot}
                variant="ghost"
                size="sm"
                isLoading={isSendingReset}
                isFullWidth
                onPress={onForgot}
              />
            )}
          </View>
        </StickyFooter>
      }
    >
      {hasPassword && (
        <ControlledPasswordInput
          control={control}
          name="currentPassword"
          label={CHANGE_PASSWORD_COPY.currentPassword}
          autoComplete="current-password"
          textContentType="password"
        />
      )}
      <ControlledPasswordInput
        control={control}
        name="newPassword"
        label={CHANGE_PASSWORD_COPY.newPassword}
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <ControlledPasswordInput
        control={control}
        name="confirmPassword"
        label={CHANGE_PASSWORD_COPY.confirmPassword}
        autoComplete="new-password"
        textContentType="newPassword"
        enterKeyHint="done"
        onSubmitEditing={() => {
          return onSubmit()
        }}
      />
      <PasswordRules password={newPassword} />
    </Screen>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    content: {
      paddingTop: theme.spacing[2],
      gap: theme.spacing[4],
    },
    actions: {
      flex: 1,
      gap: theme.spacing[1.5],
    },
  }
})
