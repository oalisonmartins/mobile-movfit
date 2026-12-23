import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MeasureField } from "@/presentation/components/screens/new-measurement/measure-field"
import { StepHeader } from "@/presentation/components/screens/new-measurement/step-header"
import { NEW_MEASUREMENT_COPY } from "@/presentation/copies/screens/new-measurement"
import type { UseNewMeasurementReturn } from "@/presentation/hooks/screens/progress/use-new-measurement"
import { Button } from "@/shared/components/button"
import { ScreenSkeleton } from "@/shared/components/feedback"
import { Screen, StickyFooter } from "@/shared/components/layout"
import { Text } from "@/shared/components/text"
import { fonts, spacing } from "@/shared/theme"

const NAME_FONT_SIZE = 34
const NAME_LINE_HEIGHT = 38
const NAME_LETTER_SPACING = -1
const SKIP_WIDTH = 110

interface NewMeasurementScreenProps extends UseNewMeasurementReturn {}

export function NewMeasurementScreen({
  onClose,
  isLoading,
  steps,
  position,
  name,
  tip,
  field,
  nextLabel,
  isSaving,
  onNext,
  onSkip,
}: NewMeasurementScreenProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <Screen
      hasDock={false}
      contentStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      header={<StepHeader steps={steps} onClose={onClose} />}
      footer={
        isLoading ? undefined : (
          <StickyFooter>
            <Button
              label={NEW_MEASUREMENT_COPY.skip}
              variant="outline"
              size="lg"
              isDisabled={isSaving}
              style={styles.skip}
              onPress={onSkip}
            />
            <Button
              label={nextLabel}
              size="lg"
              isLoading={isSaving}
              style={styles.next}
              onPress={onNext}
            />
          </StickyFooter>
        )
      }
    >
      {isLoading ? (
        <ScreenSkeleton cards={2} />
      ) : (
        <>
          <View style={styles.heading}>
            <Text
              variant="label"
              style={{ color: colors.area.progress.accent }}
            >
              {position}
            </Text>
            <Text style={styles.name} accessibilityRole="header">
              {name}
            </Text>
            <Text variant="bodyLg" tone="secondary">
              {tip}
            </Text>
          </View>
          <MeasureField key={name} {...field} />
        </>
      )}
    </Screen>
  )
}

const styles = StyleSheet.create({
  content: {
    paddingTop: spacing[6],
    paddingHorizontal: spacing[6],
    gap: spacing[6],
  },
  heading: {
    gap: spacing[1.5],
  },
  name: {
    fontFamily: fonts.extrabold,
    fontSize: NAME_FONT_SIZE,
    lineHeight: NAME_LINE_HEIGHT,
    letterSpacing: NAME_LETTER_SPACING,
  },
  skip: {
    width: SKIP_WIDTH,
  },
  next: {
    flex: 1,
  },
})
