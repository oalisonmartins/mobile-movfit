import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { Text } from "@/presentation/components/shared/text"

interface TermsNoticeProps {
  prefix: string
  termsOfUse: string
  connector: string
  privacyPolicy: string
  suffix: string
}

export const TermsNotice = ({
  prefix,
  termsOfUse,
  connector,
  privacyPolicy,
  suffix,
}: TermsNoticeProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <Text
      variant="caption"
      tone="muted"
      style={[styles.notice, { paddingHorizontal: spacing[3] }]}
    >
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

const styles = StyleSheet.create({
  notice: {
    textAlign: "center",
  },
})
