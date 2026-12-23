import { Text } from "@/shared/components/text"

interface DescriptionProps {
  children: string
}

export function Description({ children }: DescriptionProps) {
  return (
    <Text variant="sm" tone="muted">
      {children}
    </Text>
  )
}
