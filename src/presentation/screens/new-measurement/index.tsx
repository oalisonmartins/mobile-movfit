import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { fonts, spacing } from "@/constants/theme"
import { MeasureField } from "@/presentation/components/screens/new-measurement/measure-field"
import { StepHeader } from "@/presentation/components/screens/new-measurement/step-header"
import { Button } from "@/presentation/components/shared/button"
import { ScreenSkeleton } from "@/presentation/components/shared/feedback"
import { Screen, StickyFooter } from "@/presentation/components/shared/layout"
import { Text } from "@/presentation/components/shared/text"
import { NEW_MEASUREMENT_COPY } from "@/presentation/copies/screens/new-measurement"
import type { NewMeasurementState } from "@/presentation/hooks/screens/use-new-measurement"

const NAME_FONT_SIZE = 34
const NAME_LINE_HEIGHT = 38
const NAME_LETTER_SPACING = -1
const SKIP_WIDTH = 110

type Props = NewMeasurementState

export const NewMeasurementScreen = ({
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
}: Props) => {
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
