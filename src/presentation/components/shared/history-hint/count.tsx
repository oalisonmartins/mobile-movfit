import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ProgressTrack } from "@/presentation/components/shared/progress"
import { Text } from "@/presentation/components/shared/text"

interface CountProps {
  current: number
  goal: number
  itemsName: string
}

export const Count = ({ current, goal, itemsName }: CountProps) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()

  return (
    <View style={{ gap: spacing[1.5], paddingTop: spacing[1.5] }}>
      <ProgressTrack
        value={goal > 0 ? current / goal : 0}
        color={colors.text.brand}
        height={sizes.progress.heightSm}
      />

      <Text variant="captionStrong" tone="brand">
        {`${current} de ${goal} ${itemsName} para ver o gráfico`}
      </Text>
    </View>
  )
}
