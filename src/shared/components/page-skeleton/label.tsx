import { Skeleton } from "@/shared/components/feedback"
import { LABEL_HEIGHT } from "@/shared/constants/page-skeleton"

interface LabelProps {
  width?: number
}

export function Label({ width = 60 }: LabelProps) {
  return <Skeleton width={width} height={LABEL_HEIGHT} />
}
