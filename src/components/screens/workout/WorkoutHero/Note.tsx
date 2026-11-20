import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  children: ReactNode
}

export const Note = ({ children }: Props) => {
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
