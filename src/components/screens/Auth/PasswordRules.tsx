import { StyleSheet, View, type ViewProps } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Icon } from "@/components/common/Icon"
import { Text } from "@/components/common/Text"
import { PASSWORD_RULES } from "@/constants/password-rules"

const RULE_ICON_SIZE = 14
const RULE_ICON_STROKE_WIDTH = 2.6

type Props = {
  password: string
  onLayout?: ViewProps["onLayout"]
}

export const PasswordRules = ({ password, onLayout }: Props) => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const ruleColors = colors.auth.passwordRule

  return (
    <View
      onLayout={onLayout}
      accessibilityLabel="Requisitos da senha"
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        {
          rowGap: spacing[1.5],
          columnGap: spacing[3],
          paddingHorizontal: spacing[1],
        },
      ]}
    >
      {PASSWORD_RULES.map(rule => {
        const isMet = rule.test(password)

        return (
          <View
            key={rule.id}
            accessible
            accessibilityLabel={`${rule.label}: ${isMet ? "atendido" : "pendente"}`}
            style={[styles.rule, { gap: spacing[1.5] }]}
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
