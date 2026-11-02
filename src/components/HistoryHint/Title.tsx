import { Text } from "../Text"

interface TitleProps {
  children: string
}

export const Title = ({ children }: TitleProps) => {
  return <Text variant="bodyStrong">{children}</Text>
}
