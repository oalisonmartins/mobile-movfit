import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Skeleton } from "./skeleton"

interface ScreenSkeletonProps {
  cards?: number
  accessibilityLabel?: string
}

export const ScreenSkeleton = ({
  cards = 3,
  accessibilityLabel = "Carregando",
}: ScreenSkeletonProps) => {
  const {
    theme: { sizes, spacing, radii },
  } = useUnistyles()
  const cardKeys = Array.from(
    { length: cards },
    (_, position) => `skeleton-card-${position}`,
  )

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

      {cardKeys.map(cardKey => (
        <Skeleton
          key={cardKey}
          height={sizes.skeleton.card}
          radius={radii.card}
        />
      ))}
    </View>
  )
}
