import { Skeleton } from "@/components/shared/feedback"
import { LABEL_HEIGHT } from "@/constants/page-skeleton"

interface LabelProps {
  width?: number
}

export const Label = ({ width = 60 }: LabelProps) => (
  <Skeleton width={width} height={LABEL_HEIGHT} />
)
