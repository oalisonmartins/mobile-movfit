import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"

interface NoteProps {
  children: ReactNode
}

export const Note = ({ children }: NoteProps) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()

  return (
    <View
      style={{
        paddingTop: spacing[3],
        borderTopWidth: 1,
        borderTopColor: colors.workout.hero.divider,
      }}
    >
      <Text variant="sm" color={colors.panel.featured.text}>
        {children}
      </Text>
    </View>
  )
}
