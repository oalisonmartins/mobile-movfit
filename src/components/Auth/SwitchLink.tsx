import { type Href, Link } from "expo-router"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

interface SwitchLinkProps {
  label: string
  action: string
  href: Href
}

export const SwitchLink = ({ label, action, href }: SwitchLinkProps) => {
  const { spacing } = useTheme()

  return (
    <View style={[styles.container, { gap: spacing[1.5] }]}>
      <Text variant="sm" tone="muted">
        {label}
      </Text>
      <Link href={href} replace asChild>
        <Text variant="label" tone="brand" accessibilityRole="link" style={{ paddingVertical: spacing[2.5] }}>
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
