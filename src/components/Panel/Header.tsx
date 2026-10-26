import { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

type HeaderProps = {
  title: string
  description?: string
  action?: ReactNode
}

export const Header = ({ title, description, action }: HeaderProps) => {
  const {
    colors: { panel },
  } = useTheme()

  return (
    <View style={styles.container}>
      <View style={styles.textsGroup}>
        <Text variant="panelTitle" color={panel.title} accessibilityRole="header">
          {title}
        </Text>

        {description && (
          <Text variant="sm" color={panel.description} style={styles.description}>
            {description}
          </Text>
        )}
      </View>

      {action}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textsGroup: {
    flex: 1,
  },
  description: {
    marginTop: 1,
  },
})
