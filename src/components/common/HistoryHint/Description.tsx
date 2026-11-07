import { Text } from "@/components/common/Text"

type Props = {
  children: string
}

export const Description = ({ children }: Props) => {
  return (
    <Text variant="sm" tone="muted">
      {children}
    </Text>
  )
}
