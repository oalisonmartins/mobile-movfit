import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"

interface TermsNoticeProps {
  prefix: string
  termsOfUse: string
  connector: string
  privacyPolicy: string
  suffix: string
}

export function TermsNotice({
  prefix,
  termsOfUse,
  connector,
  privacyPolicy,
  suffix,
}: TermsNoticeProps) {
  return (
    <Text variant="caption" tone="muted" style={styles.notice}>
      {prefix}

      <Text variant="captionStrong" tone="secondary">
        {termsOfUse}
      </Text>

      {connector}

      <Text variant="captionStrong" tone="secondary">
        {privacyPolicy}
      </Text>

      {suffix}
    </Text>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    notice: {
      textAlign: "center",
      paddingHorizontal: theme.spacing[3],
    },
  }
})
