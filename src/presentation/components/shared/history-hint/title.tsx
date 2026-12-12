import { Text } from "@/presentation/components/shared/text"

interface TitleProps {
  children: string
}

export const Title = ({ children }: TitleProps) => {
  return <Text variant="bodyStrong">{children}</Text>
}
