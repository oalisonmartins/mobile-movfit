import { type Href, Link } from "expo-router"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"

interface SwitchLinkProps {
  label: string
  action: string
  href: Href
}

export function SwitchLink({ label, action, href }: SwitchLinkProps) {
  return (
    <View style={styles.container}>
      <Text variant="body" tone="secondary">
        {label}
      </Text>

      <Link href={href} replace asChild>
        <Text
          variant="bodyStrong"
          tone="brand"
          accessibilityRole="link"
          style={styles.action}
        >
          {action}
        </Text>
      </Link>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "auto",
      gap: theme.spacing[1.5],
    },
    action: {
      paddingVertical: theme.spacing[2.5],
    },
  }
})
