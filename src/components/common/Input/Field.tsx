import { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"

type Props = {
  label?: string
  hint?: string
  error?: string
  children: ReactNode
}

export const Field = ({ label, hint, error, children }: Props) => {
  const {
    theme: {
      colors: { input },
    },
  } = useUnistyles()

  const message = error ?? hint

  return (
    <View style={styles.container}>
      {label ? (
        <Text variant="label" color={input.label}>
          {label}
        </Text>
      ) : null}

      {children}

      {message ? (
        <Text variant="caption" color={error ? input.error : input.hint}>
          {message}
        </Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1.5],
  },
})
