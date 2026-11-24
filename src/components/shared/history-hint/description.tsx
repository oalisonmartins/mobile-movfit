import { Text } from "@/components/shared/text"

interface DescriptionProps {
  children: string
}

export const Description = ({ children }: DescriptionProps) => {
  return (
    <Text variant="sm" tone="muted">
      {children}
    </Text>
  )
}
