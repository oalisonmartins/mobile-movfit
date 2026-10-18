import { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

export type FieldProps = {
  label?: string
  hint?: string
  error?: string
  children: ReactNode
}

export const Field = ({ label, hint, error, children }: FieldProps) => {
  const {
    colors: { input },
  } = useTheme()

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
