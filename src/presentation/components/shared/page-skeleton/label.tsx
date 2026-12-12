import { LABEL_HEIGHT } from "@/constants/page-skeleton"
import { Skeleton } from "@/presentation/components/shared/feedback"

interface LabelProps {
  width?: number
}

export const Label = ({ width = 60 }: LabelProps) => (
  <Skeleton width={width} height={LABEL_HEIGHT} />
)
