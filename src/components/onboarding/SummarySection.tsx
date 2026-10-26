import { Pencil } from "lucide-react-native"
import { type ReactNode } from "react"
import { Pressable, View } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"
import { Panel } from "../Panel"

type SummarySectionProps = {
  title: string
  onEdit: () => void
  children: ReactNode
}

export const SummarySection = ({ title, onEdit, children }: SummarySectionProps) => {
  const { colors, spacing, sizes } = useTheme()

  return (
    <Panel.Container>
      <Panel.Header
        title={title}
        action={
          <Pressable
            onPress={onEdit}
            accessibilityRole="button"
            accessibilityLabel={`Editar ${title}`}
            hitSlop={8}
            style={{ flexDirection: "row", alignItems: "center", gap: spacing[1], minHeight: sizes.minTouch - 12 }}
          >
            <Pencil size={sizes.icon.xs} color={colors.text.brand} />

            <Text variant="label" tone="brand">
              Editar
            </Text>
          </Pressable>
        }
      />

      <View>{children}</View>
    </Panel.Container>
  )
}
