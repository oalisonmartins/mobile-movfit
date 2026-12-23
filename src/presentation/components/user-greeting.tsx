import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { formatAsShortDate } from "@/application/helpers/dates/format-as-short-date"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { getGreetingByHour } from "@/presentation/helpers/dates/get-greeting-by-hour"
import { Text } from "@/shared/components/text"
import { capitalize } from "@/shared/helpers/capitalize"
import { getFirstName } from "@/shared/helpers/user/get-first-name"

interface UserGreetingProps {
  name: string
  summary?: string
}

export function UserGreeting({ name, summary }: UserGreetingProps) {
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
