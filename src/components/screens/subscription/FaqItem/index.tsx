import { ChevronDown } from "lucide-react-native"
import { useState } from "react"
import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  question: string
  answer: string
  first: boolean
}

export const FaqItem = ({ question, answer, first }: Props) => {
  const {
    theme: { colors, spacing, sizes },
  } = useUnistyles()
  const f = colors.plan.faq
  const [open, setOpen] = useState(false)
  return (
    <View style={{ borderTopWidth: first ? 0 : 1, borderTopColor: f.divider }}>
      <Pressable
        onPress={() => setOpen(o => !o)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing[3],
          minHeight: 52,
        }}
      >
        <Text variant="bodyStrong" color={f.question} style={{ flex: 1 }}>
          {question}
        </Text>
        <ChevronDown
          size={sizes.icon.md}
          color={f.chevron}
          style={{ transform: [{ rotate: open ? "180deg" : "0deg" }] }}
        />
      </Pressable>
      {open ? (
        <Text
          variant="sm"
          color={f.answer}
          style={{ paddingBottom: spacing[3] }}
        >
          {answer}
        </Text>
      ) : null}
    </View>
  )
}
