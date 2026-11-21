import { StyleSheet, View } from "react-native"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { spacing } from "@/constants/theme"
import { TRAINING_GUIDE_COPY } from "@/copies/screens/training-guide"
import { Progression } from "./Progression"
import { RirScale } from "./RirScale"
import { Section } from "./Section"
import { SetTypes } from "./SetTypes"

type Props = {
  visible: boolean
  onClose: () => void
}

export const Sheet = ({ visible, onClose }: Props) => (
  <BottomSheet
    visible={visible}
    onClose={onClose}
    title={TRAINING_GUIDE_COPY.title}
  >
    <View style={styles.content}>
      <Section
        title={TRAINING_GUIDE_COPY.setTypes.title}
        description={TRAINING_GUIDE_COPY.setTypes.description}
      >
        <SetTypes />
      </Section>
      <Section
        title={TRAINING_GUIDE_COPY.repsInReserve.title}
        description={TRAINING_GUIDE_COPY.repsInReserve.description}
      >
        <RirScale />
      </Section>
      <Section
        title={TRAINING_GUIDE_COPY.progression.title}
        description={TRAINING_GUIDE_COPY.progression.description}
      >
        <Progression />
      </Section>
      <Button
        label={TRAINING_GUIDE_COPY.confirm}
        size="lg"
        fullWidth
        onPress={onClose}
      />
    </View>
  </BottomSheet>
)

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
})
