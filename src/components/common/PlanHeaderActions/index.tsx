import { Ellipsis, PencilLine } from "lucide-react-native"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"

type Props = {
  editLabel: string
  moreLabel: string
  onEdit: () => void
  onMore: () => void
}

export const PlanHeaderActions = ({
  editLabel,
  moreLabel,
  onEdit,
  onMore,
}: Props) => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()

  return (
    <>
      <IconButton
        icon={PencilLine}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.secondary}
        accessibilityLabel={editLabel}
        onPress={onEdit}
      />
      <IconButton
        icon={Ellipsis}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.secondary}
        accessibilityLabel={moreLabel}
        onPress={onMore}
      />
    </>
  )
}
