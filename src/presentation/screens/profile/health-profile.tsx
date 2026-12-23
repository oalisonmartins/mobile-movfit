import {
  Droplets,
  ShieldCheck,
  Stethoscope,
  Syringe,
} from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { HEALTH_PROFILE_COPY } from "@/presentation/copies/screens/health-profile"
import type { UseHealthProfileEditorReturn } from "@/presentation/hooks/screens/profile/use-health-profile-editor"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { Button } from "@/shared/components/button"
import { ErrorState, ScreenSkeleton } from "@/shared/components/feedback"
import { Field, Input } from "@/shared/components/input"
import { BackHeader, Screen, StickyFooter } from "@/shared/components/layout"
import { SegmentedControl } from "@/shared/components/segmented-control"
import { SettingsSection } from "@/shared/components/settings/settings-section"
import { SwitchSettingsRow } from "@/shared/components/settings/switch-settings-row"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

interface HealthProfileScreenProps extends UseHealthProfileEditorReturn {}

export function HealthProfileScreen({
  onBack,
  isLoading,
  errorMessage,
  onRetry,
  showsReproductiveStatus,
  reproductiveStatus,
  dueDate,
  conditions,
  fluidRestriction,
  consent,
  canSave,
  isSaving,
  onSave,
  canRemove,
  onRemove,
  removeSheet,
}: HealthProfileScreenProps) {
  function renderContent() {
    if (isLoading) {
      return <ScreenSkeleton cards={3} />
    }
    if (errorMessage) {
      return <ErrorState message={errorMessage} onRetry={onRetry} />
    }

    return (
      <>
        <Text variant="body" tone="secondary" style={styles.intro}>
          {HEALTH_PROFILE_COPY.intro}
        </Text>
        {showsReproductiveStatus ? (
          <Field label={HEALTH_PROFILE_COPY.moment}>
            <SegmentedControl
              accessibilityLabel={HEALTH_PROFILE_COPY.moment}
              options={reproductiveStatus.options}
              value={reproductiveStatus.value}
              onChange={reproductiveStatus.onChange}
            />
          </Field>
        ) : null}
        {dueDate.isVisible ? (
          <Input
            label={HEALTH_PROFILE_COPY.dueDate}
            placeholder={HEALTH_PROFILE_COPY.dueDatePlaceholder}
            hint={HEALTH_PROFILE_COPY.dueDateHint}
            keyboardType="number-pad"
            maxLength={10}
            value={dueDate.value}
            onChangeText={dueDate.onChangeText}
            error={dueDate.error}
          />
        ) : null}
        <SettingsSection title={HEALTH_PROFILE_COPY.conditions}>
          <SwitchSettingsRow
            isFirst
            icon={Syringe}
            tone="info"
            label={HEALTH_PROFILE_COPY.diabetes}
            description={HEALTH_PROFILE_COPY.diabetesDescription}
            isEnabled={conditions.hasDiabetes}
            onValueChange={conditions.onChangeDiabetes}
          />
          <SwitchSettingsRow
            icon={Stethoscope}
            tone="pink"
            label={HEALTH_PROFILE_COPY.kidneyDisease}
            description={HEALTH_PROFILE_COPY.kidneyDiseaseDescription}
            isEnabled={conditions.hasKidneyDisease}
            onValueChange={conditions.onChangeKidneyDisease}
          />
          <SwitchSettingsRow
            icon={Droplets}
            tone="info"
            label={HEALTH_PROFILE_COPY.fluidRestriction}
            description={HEALTH_PROFILE_COPY.fluidRestrictionDescription}
            isEnabled={conditions.hasFluidRestriction}
            onValueChange={conditions.onChangeFluidRestriction}
          />
        </SettingsSection>
        {fluidRestriction.isVisible ? (
          <Input
            label={HEALTH_PROFILE_COPY.fluidRestrictionLimit}
            hint={HEALTH_PROFILE_COPY.fluidRestrictionHint}
            unit={fluidRestriction.unit}
            keyboardType="decimal-pad"
            value={fluidRestriction.value}
            onChangeText={fluidRestriction.onChangeText}
            error={fluidRestriction.error}
          />
        ) : null}
        <SettingsSection>
          <SwitchSettingsRow
            isFirst
            icon={ShieldCheck}
            tone="success"
            label={HEALTH_PROFILE_COPY.consent}
            description={HEALTH_PROFILE_COPY.consentDescription}
            isEnabled={consent.value}
            onValueChange={consent.onChange}
          />
        </SettingsSection>
        {canRemove ? (
          <Button
            label={HEALTH_PROFILE_COPY.remove}
            variant="destructiveQuiet"
            onPress={onRemove}
            isFullWidth
          />
        ) : null}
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
            title={HEALTH_PROFILE_COPY.title}
            onBack={onBack}
            backLabel={HEALTH_PROFILE_COPY.back}
          />
        }
        footer={
          isLoading || errorMessage ? undefined : (
            <StickyFooter>
              <Button
                label={HEALTH_PROFILE_COPY.save}
                size="lg"
                isLoading={isSaving}
                isDisabled={!canSave}
                onPress={onSave}
                style={styles.submit}
              />
            </StickyFooter>
          )
        }
      >
        {renderContent()}
      </Screen>
      <ConfirmSheet
        {...removeSheet}
        title={HEALTH_PROFILE_COPY.confirmRemove.title}
        description={HEALTH_PROFILE_COPY.confirmRemove.description}
        confirmLabel={HEALTH_PROFILE_COPY.confirmRemove.confirm}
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
    paddingTop: spacing[2],
    gap: spacing[4],
  },
  intro: {
    paddingHorizontal: spacing[1],
  },
  submit: {
    flex: 1,
  },
})
