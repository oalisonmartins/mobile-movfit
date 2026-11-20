import { Check, Circle } from "lucide-react-native"
import { StyleSheet, View, type ViewProps } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { PASSWORD_RULES } from "@/constants/password-rules"

type Props = {
  password: string
  onLayout?: ViewProps["onLayout"]
}

export const PasswordRules = ({ password, onLayout }: Props) => {
  const {
    theme: { colors, sizes, spacing },
  } = useUnistyles()
  const ruleColors = colors.auth.passwordRule

  return (
    <View
      onLayout={onLayout}
      accessibilityLabel="Requisitos da senha"
      style={[
        styles.container,
        { rowGap: spacing[1.5], columnGap: spacing[3] },
      ]}
    >
      {PASSWORD_RULES.map(rule => {
        const isMet = rule.test(password)
        const Icon = isMet ? Check : Circle

        return (
          <View
            key={rule.id}
            accessible
            accessibilityLabel={`${rule.label}: ${isMet ? "atendido" : "pendente"}`}
            style={[styles.rule, { gap: spacing[1.5] }]}
          >
            <Icon
              size={sizes.icon.xs}
              color={isMet ? ruleColors.okIcon : ruleColors.pendingIcon}
              strokeWidth={isMet ? 3 : 2}
            />
            <Text
              variant="caption"
              color={isMet ? ruleColors.ok : ruleColors.pending}
              style={styles.label}
            >
              {rule.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  label: {
    flexShrink: 1,
  },
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  rule: {
    flexDirection: "row",
    alignItems: "center",
    width: "47%",
  },
})
