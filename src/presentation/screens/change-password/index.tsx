import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { Auth } from "@/presentation/components/screens/auth"
import { Button } from "@/presentation/components/shared/button"
import { ControlledPasswordInput } from "@/presentation/components/shared/input"
import {
  BackHeader,
  Screen,
  StickyFooter,
} from "@/presentation/components/shared/layout"
import { CHANGE_PASSWORD_COPY } from "@/presentation/copies/screens/change-password"
import type { ChangePasswordState } from "@/presentation/hooks/screens/use-change-password"

type Props = ChangePasswordState

export const ChangePasswordScreen = ({
  onBack,
  control,
  newPassword,
  hasPassword,
  isSubmitting,
  onSubmit,
  isSendingReset,
  onForgot,
}: Props) => (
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
