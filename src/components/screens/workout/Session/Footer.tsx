import { ChevronLeft, ChevronRight, Flag } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { useWorkoutSessionStore } from "@/stores/workout"
import { useWorkoutSession } from "./context"
import { RestBar } from "./RestBar"
import { RestPrompt } from "./RestPrompt"

type Props = {
  onFinish: () => void
}

export const Footer = ({ onFinish }: Props) => {
  const {
    theme: { colors, sizes, spacing, zIndex },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { session, exerciseIndex } = useWorkoutSession()
  const goToExercise = useWorkoutSessionStore(state => state.goToExercise)

  const isLastExercise = exerciseIndex === session.exercises.length - 1

  return (
    <View
      style={[
        styles.container,
        {
          zIndex: zIndex.footer,
          gap: spacing[2.5],
          paddingHorizontal: sizes.screen.paddingX,
          paddingTop: spacing[3],
          paddingBottom: Math.max(insets.bottom, spacing[4]),
          backgroundColor: colors.surface.glass,
          borderTopColor: colors.surface.border,
        },
      ]}
    >
      <RestBar />
      <RestPrompt onFinish={onFinish} />
      <View style={[styles.actions, { gap: spacing[2.5] }]}>
        <Button
          label="Anterior"
          icon={ChevronLeft}
          variant="outline"
          disabled={exerciseIndex === 0}
          onPress={() => goToExercise(exerciseIndex - 1)}
        />
        {isLastExercise ? (
          <Button
            label="Concluir treino"
            icon={Flag}
            onPress={onFinish}
            style={styles.primary}
          />
        ) : (
          <Button
            label="Próximo"
            iconRight={ChevronRight}
            onPress={() => goToExercise(exerciseIndex + 1)}
            style={styles.primary}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
  },
  actions: {
    flexDirection: "row",
  },
  primary: {
    flex: 1,
  },
})
