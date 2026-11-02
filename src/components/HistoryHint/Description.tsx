import { Text } from "../Text"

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
