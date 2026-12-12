import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"
import { capitalize } from "@/utils/capitalize"
import { formatAsShortDate } from "@/utils/dates/format-as-short-date"
import { getGreetingByHour } from "@/utils/dates/get-greeting-by-hour"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { getFirstName } from "@/utils/user/get-first-name"

interface GreetingProps {
  name: string
  summary?: string
}

export const Greeting = ({ name, summary }: GreetingProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const now = nowInTimezone()
  const firstName = getFirstName(name)

  return (
    <View style={styles.container}>
      <Text
        variant="captionStrong"
        color={colors.topbar.date}
        numberOfLines={1}
      >
        {capitalize(formatAsShortDate(now))}
      </Text>

      <Text
        variant="panelTitle"
        color={colors.topbar.greeting}
        numberOfLines={1}
        accessibilityRole="header"
      >
        {firstName
          ? `${getGreetingByHour(now)}, ${firstName}`
          : getGreetingByHour(now)}
      </Text>

      {!!summary && (
        <Text
          variant="captionStrong"
          color={colors.topbar.summary}
          numberOfLines={1}
        >
          {summary}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 1,
  },
})
