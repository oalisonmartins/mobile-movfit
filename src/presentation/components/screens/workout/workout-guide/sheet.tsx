import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { WORKOUT_GUIDE_COPY } from "@/presentation/copies/screens/workout-guide"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { spacing } from "@/shared/theme"
import { Progression } from "./progression"
import { RirScale } from "./rir-scale"
import { Section } from "./section"
import { SetTypes } from "./set-types"

interface SheetProps {
  isVisible: boolean
  onClose: () => void
}

export function Sheet({ isVisible, onClose }: SheetProps) {
  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      title={WORKOUT_GUIDE_COPY.title}
    >
      <View style={styles.content}>
        <Section
          title={WORKOUT_GUIDE_COPY.setTypes.title}
          description={WORKOUT_GUIDE_COPY.setTypes.description}
        >
          <SetTypes />
        </Section>

        <Section
          title={WORKOUT_GUIDE_COPY.repsInReserve.title}
          description={WORKOUT_GUIDE_COPY.repsInReserve.description}
        >
          <RirScale />
        </Section>

        <Section
          title={WORKOUT_GUIDE_COPY.progression.title}
          description={WORKOUT_GUIDE_COPY.progression.description}
        >
          <Progression />
        </Section>

        <Button
          label={WORKOUT_GUIDE_COPY.confirm}
          size="lg"
          isFullWidth
          onPress={onClose}
        />
      </View>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
})
