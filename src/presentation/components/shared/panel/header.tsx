import { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"

interface HeaderProps {
  title: string
  description?: string
  action?: ReactNode
}

export const Header = ({ title, description, action }: HeaderProps) => {
  const {
    theme: {
      colors: { panel },
    },
  } = useUnistyles()

  return (
    <View style={styles.container}>
      <View style={styles.textsGroup}>
        <Text
          variant="panelTitle"
          color={panel.title}
          accessibilityRole="header"
        >
          {title}
        </Text>

        {description && (
          <Text
            variant="sm"
            color={panel.description}
            style={styles.description}
          >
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
