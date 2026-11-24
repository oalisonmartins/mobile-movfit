import { StyleSheet, View } from "react-native"
import { Button } from "@/components/common/Button"
import { ControlledPasswordInput } from "@/components/common/Input"
import { BackHeader, Screen, StickyFooter } from "@/components/common/Layout"
import { Auth } from "@/components/screens/Auth"
import { spacing } from "@/constants/theme"
import { CHANGE_PASSWORD_COPY } from "@/copies/screens/change-password"
import type { ChangePasswordState } from "@/hooks/screens/use-change-password"

type Props = ChangePasswordState

export const ChangePasswordScreen = ({
  onBack,
  control,
  newPassword,
  isSubmitting,
  onSubmit,
  isSendingReset,
  onForgot,
}: Props) => (
  <Screen
    withDock={false}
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
            loading={isSubmitting}
            fullWidth
            onPress={onSubmit}
          />
          <Button
            label={CHANGE_PASSWORD_COPY.forgot}
            variant="ghost"
            size="sm"
            loading={isSendingReset}
            fullWidth
            onPress={onForgot}
          />
        </View>
      </StickyFooter>
    }
  >
    <ControlledPasswordInput
      control={control}
      name="currentPassword"
      label={CHANGE_PASSWORD_COPY.currentPassword}
      autoComplete="current-password"
      textContentType="password"
    />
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
      onSubmitEditing={() => onSubmit()}
    />
    <Auth.PasswordRules password={newPassword} />
  </Screen>
)

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[2],
    gap: spacing[4],
  },
  actions: {
    flex: 1,
    gap: spacing[1.5],
  },
})
