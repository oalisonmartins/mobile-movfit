import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Skeleton } from "./Skeleton"

type Props = {
  cards?: number
}

export const ScreenSkeleton = ({ cards = 3 }: Props) => {
  const {
    theme: { sizes, spacing, radii },
  } = useUnistyles()

  return (
    <View style={{ gap: sizes.screen.sectionGap }}>
      <View style={{ gap: spacing[2] }}>
        <Skeleton width="40%" />
        <Skeleton width="70%" height={sizes.skeleton.title} />
        <Skeleton width="90%" />
      </View>
      {Array.from({ length: cards }, (_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: lista estática
        <Skeleton key={i} height={sizes.skeleton.card} radius={radii["2xl"]} />
      ))}
    </View>
  )
}
