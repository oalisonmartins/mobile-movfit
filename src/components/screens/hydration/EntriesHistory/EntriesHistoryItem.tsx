import { Droplet, X } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { Text } from "@/components/common/Text"
import { radii, sizes, spacing } from "@/constants/theme"
import { useDeleteHydrationEntry } from "@/hooks/mutations/hydration/use-delete-hydration-entry"
import { useUndoHydrationEntryDeletion } from "@/hooks/mutations/hydration/use-undo-hydration-entry-deletion"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { HydrationEntry } from "@/types/hydration-entry"
import { formatTime } from "@/utils/dates/format-time"
import { formatVolume } from "@/utils/units/format-volume"

type Props = {
  hydrationEntry: HydrationEntry
  isFirst: boolean
}

export const EntriesHistoryItem = ({ hydrationEntry, isFirst }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()

  const { unitSystem } = useUnitSystem()
  const { mutate: deleteHydrationEntry } = useDeleteHydrationEntry()
  const { mutate: undoHydrationEntryDeletion } = useUndoHydrationEntryDeletion()

  const deleteEntry = (hydrationEntry: HydrationEntry) => {
    deleteHydrationEntry(
      { hydrationEntry },
      {
        onSuccess: () =>
          toast(
            `${formatVolume(hydrationEntry.amountConsumed, unitSystem)} removidos`,
            {
              action: {
                label: "Desfazer",
                onClick: () => undoHydrationEntryDeletion({ hydrationEntry }),
              },
            },
          ),
        onError: error => toast.error(error.message),
      },
    )
  }

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing[3],
        paddingTop: isFirst ? 0 : spacing[3],
        borderTopWidth: isFirst ? 0 : 1,
        borderTopColor: colors.surface.divider,
      }}
    >
      <View
        style={{
          width: sizes.iconBox.md,
          height: sizes.iconBox.md,
          borderRadius: radii.lg,
          backgroundColor: colors.water.historyIcon.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Droplet size={sizes.icon.sm} color={colors.water.historyIcon.icon} />
      </View>

      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong">
          {formatVolume(hydrationEntry.amountConsumed, unitSystem)}
        </Text>

        <Text variant="caption" tone="muted">
          {formatTime(hydrationEntry.consumedAt)}
        </Text>
      </View>

      <Pressable
        onPress={() => deleteEntry(hydrationEntry)}
        accessibilityRole="button"
        accessibilityLabel={`Remover ${formatVolume(hydrationEntry.amountConsumed, unitSystem)}`}
        style={{
          width: sizes.minTouch,
          height: sizes.minTouch,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <X size={sizes.icon.md} color={colors.water.removeIcon} />
      </Pressable>
    </View>
  )
}
