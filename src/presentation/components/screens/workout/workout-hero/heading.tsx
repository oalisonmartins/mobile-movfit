import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  DONE_CHECK_SIZE,
  DONE_CHECK_STROKE_WIDTH,
} from "@/presentation/constants/workout/workout-hero"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"

interface HeadingProps {
  overline: string
  title: string
  description?: string
  isDone?: boolean
}

export function Heading({
  overline,
  title,
  description,
  isDone,
}: HeadingProps) {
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
        {!!isDone && (
          <Icon
            name="check"
            size={DONE_CHECK_SIZE}
            color={overlineColor}
            strokeWidth={DONE_CHECK_STROKE_WIDTH}
          />
        )}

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

      {!!description && (
        <Text variant="body" color={featured.text}>
          {description}
        </Text>
      )}
    </View>
  )
}
