import { useUnistyles } from "react-native-unistyles"
import { Sparkline } from "@/components/common/Charts"

const TREND_WIDTH = 56
const TREND_HEIGHT = 24

type Props = {
  data: number[]
  color?: string
}

export const Trend = ({ data, color }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  if (data.length < 2) {
    return null
  }

  return (
    <Sparkline
      data={data}
      width={TREND_WIDTH}
      height={TREND_HEIGHT}
      color={color ?? colors.progress.fill}
    />
  )
}
