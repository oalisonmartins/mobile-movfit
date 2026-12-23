import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"

interface AuthFormProps {
  children: React.ReactNode
}

export function AuthForm({ children }: AuthFormProps) {
  return <View style={styles.form}>{children}</View>
}

const styles = StyleSheet.create(theme => {
  return {
    form: {
      gap: theme.spacing[4],
    },
  }
})
