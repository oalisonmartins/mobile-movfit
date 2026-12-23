import { View, type ViewProps } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  RULE_ICON_SIZE,
  RULE_ICON_STROKE_WIDTH,
} from "@/presentation/constants/auth/password-rules"
import { PASSWORD_RULES } from "@/presentation/constants/password-rules"
import { Icon } from "@/shared/components/icon"
import { Text } from "@/shared/components/text"

interface PasswordRulesProps {
  password: string
  onLayout?: ViewProps["onLayout"]
}

export function PasswordRules({ password, onLayout }: PasswordRulesProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  const ruleColors = colors.auth.passwordRule

  return (
    <View
      onLayout={onLayout}
      accessibilityLabel="Requisitos da senha"
      accessibilityLiveRegion="polite"
      style={styles.container}
    >
      {PASSWORD_RULES.map(rule => {
        const isMet = rule.test(password)

        return (
          <View
            key={rule.id}
            accessible
            accessibilityLabel={`${rule.label}: ${isMet ? "atendido" : "pendente"}`}
            style={styles.rule}
          >
            <Icon
              name={isMet ? "check" : "close"}
              size={RULE_ICON_SIZE}
              color={isMet ? ruleColors.okIcon : ruleColors.pendingIcon}
              strokeWidth={RULE_ICON_STROKE_WIDTH}
            />

            <Text
              variant="sm"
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

const styles = StyleSheet.create(theme => {
  return {
    label: {
      flexShrink: 1,
    },
    container: {
      flexDirection: "row",
      flexWrap: "wrap",
      rowGap: theme.spacing[1.5],
      columnGap: theme.spacing[3],
      paddingHorizontal: theme.spacing[1],
    },
    rule: {
      flexDirection: "row",
      alignItems: "center",
      width: "47%",
      gap: theme.spacing[1.5],
    },
  }
})
