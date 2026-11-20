import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  overline: string
  title: string
  description?: string
  isDone?: boolean
}

export const Heading = ({ overline, title, description, isDone }: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const featured = colors.panel.featured

  return (
    <View style={{ gap: spacing[1] }}>
      <Text variant="overline" color={featured.accent}>
        {overline}
        {isDone ? (
          <Text variant="overline" color={colors.workout.hero.done}>
            {"  ✓ Feito"}
          </Text>
        ) : null}
      </Text>
      <Text
        variant="pageTitle"
        color={featured.title}
        accessibilityRole="header"
      >
        {title}
      </Text>
      {description ? (
        <Text variant="body" color={featured.text}>
          {description}
        </Text>
      ) : null}
    </View>
  )
}
