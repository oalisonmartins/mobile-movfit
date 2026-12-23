import { Text } from "@/shared/components/text"

interface TitleProps {
  children: string
}

export function Title({ children }: TitleProps) {
  return <Text variant="bodyStrong">{children}</Text>
}
