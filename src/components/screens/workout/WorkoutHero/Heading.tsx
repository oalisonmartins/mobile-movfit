import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"

const DONE_CHECK_SIZE = 14
const DONE_CHECK_STROKE_WIDTH = 3

type Props = {
  overline: string
  title: string
  description?: string
  isDone?: boolean
}

export const Heading = ({ overline, title, description, isDone }: Props) => {
  const {
    theme: { colors, fonts, spacing },
  } = useUnistyles()
  const featured = colors.panel.featured
  const overlineColor = isDone ? colors.workout.hero.done : featured.accent

  return (
    <View style={{ gap: spacing[1] }}>
      <View
        style={{ flexDirection: "row", alignItems: "center", gap: spacing[1] }}
      >
        {isDone ? (
          <Icon
            name="check"
            size={DONE_CHECK_SIZE}
            color={overlineColor}
            strokeWidth={DONE_CHECK_STROKE_WIDTH}
          />
        ) : null}
        <Text
          variant="captionStrong"
          color={overlineColor}
          style={{ fontFamily: fonts.extrabold }}
        >
          {overline}
        </Text>
      </View>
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
