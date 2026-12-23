import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Skeleton } from "./skeleton"

interface ScreenSkeletonProps {
  cards?: number
  accessibilityLabel?: string
}

export function ScreenSkeleton({
  cards = 3,
  accessibilityLabel = "Carregando",
}: ScreenSkeletonProps) {
  const {
    theme: { sizes, spacing, radii },
  } = useUnistyles()
  const cardKeys = Array.from({ length: cards }, (_, position) => {
    return `skeleton-card-${position}`
  })

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      style={{ gap: sizes.screen.sectionGap }}
    >
      <View style={{ gap: spacing[2] }}>
        <Skeleton width="40%" />

        <Skeleton width="70%" height={sizes.skeleton.title} />

        <Skeleton width="90%" />
      </View>

      {cardKeys.map(cardKey => {
        return (
          <Skeleton
            key={cardKey}
            height={sizes.skeleton.card}
            radius={radii.card}
          />
        )
      })}
    </View>
  )
}
