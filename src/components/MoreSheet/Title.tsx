import { useTheme } from "@/contexts/theme"
import { Text } from "../Text"

type TitleProps = {
  children: string
}

export const Title = ({ children }: TitleProps) => {
  const { colors, spacing } = useTheme()

  return (
    <Text
      variant="sectionTitle"
      color={colors.sheet.title}
      accessibilityRole="header"
      style={{ marginBottom: spacing[3.5] }}
    >
      {children}
    </Text>
  )
}
