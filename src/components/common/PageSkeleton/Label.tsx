import { Skeleton } from "@/components/common/Feedback"

const LABEL_HEIGHT = 12

type Props = {
  width?: number
}

export const Label = ({ width = 60 }: Props) => (
  <Skeleton width={width} height={LABEL_HEIGHT} />
)
