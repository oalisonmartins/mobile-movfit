import { type Href, Link } from "expo-router"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"

interface SwitchLinkProps {
  label: string
  action: string
  href: Href
}

export const SwitchLink = ({ label, action, href }: SwitchLinkProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View style={[styles.container, { gap: spacing[1.5] }]}>
      <Text variant="body" tone="secondary">
        {label}
      </Text>

      <Link href={href} replace asChild>
        <Text
          variant="bodyStrong"
          tone="brand"
          accessibilityRole="link"
          style={{ paddingVertical: spacing[2.5] }}
        >
          {action}
        </Text>
      </Link>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "auto",
  },
})
