import { Text } from "@/components/common/Text"

type Props = {
  children: string
}

export const Title = ({ children }: Props) => {
  return <Text variant="bodyStrong">{children}</Text>
}
