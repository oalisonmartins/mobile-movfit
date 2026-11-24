import {
  Droplets,
  ShieldCheck,
  Stethoscope,
  Syringe,
} from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { ErrorState, ScreenSkeleton } from "@/components/common/Feedback"
import { Field, Input } from "@/components/common/Input"
import { BackHeader, Screen, StickyFooter } from "@/components/common/Layout"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Settings } from "@/components/common/Settings"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { HEALTH_PROFILE_COPY } from "@/copies/screens/health-profile"
import type { HealthProfileEditorState } from "@/hooks/screens/use-health-profile-editor"

type Props = HealthProfileEditorState

export const HealthProfileScreen = ({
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
}: Props) => {
  const renderContent = () => {
    if (isLoading) return <ScreenSkeleton cards={3} />
    if (errorMessage)
      return <ErrorState message={errorMessage} onRetry={onRetry} />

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
        <Settings.Section title={HEALTH_PROFILE_COPY.conditions}>
          <Settings.SwitchRow
            isFirst
            icon={Syringe}
            tone="info"
            label={HEALTH_PROFILE_COPY.diabetes}
            description={HEALTH_PROFILE_COPY.diabetesDescription}
            value={conditions.hasDiabetes}
            onValueChange={conditions.onChangeDiabetes}
          />
          <Settings.SwitchRow
            icon={Stethoscope}
            tone="pink"
            label={HEALTH_PROFILE_COPY.kidneyDisease}
            description={HEALTH_PROFILE_COPY.kidneyDiseaseDescription}
            value={conditions.hasKidneyDisease}
            onValueChange={conditions.onChangeKidneyDisease}
          />
          <Settings.SwitchRow
            icon={Droplets}
            tone="info"
            label={HEALTH_PROFILE_COPY.fluidRestriction}
            description={HEALTH_PROFILE_COPY.fluidRestrictionDescription}
            value={conditions.hasFluidRestriction}
            onValueChange={conditions.onChangeFluidRestriction}
          />
        </Settings.Section>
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
        <Settings.Section>
          <Settings.SwitchRow
            isFirst
            icon={ShieldCheck}
            tone="success"
            label={HEALTH_PROFILE_COPY.consent}
            description={HEALTH_PROFILE_COPY.consentDescription}
            value={consent.value}
            onValueChange={consent.onChange}
          />
        </Settings.Section>
        {canRemove ? (
          <Button
            label={HEALTH_PROFILE_COPY.remove}
            variant="destructiveQuiet"
            onPress={onRemove}
            fullWidth
          />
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
                loading={isSaving}
                disabled={!canSave}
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
        destructive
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
