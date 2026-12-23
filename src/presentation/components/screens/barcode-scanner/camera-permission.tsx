import { Camera } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { BARCODE_SCANNER_COPY } from "@/presentation/copies/screens/barcode-scanner"
import { Button } from "@/shared/components/button"
import { EmptyState } from "@/shared/components/feedback"
import { spacing } from "@/shared/theme"

const { permission: COPY } = BARCODE_SCANNER_COPY

interface CameraPermissionProps {
  canAskAgain: boolean
  onAllow: () => void
  onOpenSettings: () => void
  onTypeCode: () => void
  onSearchByName: () => void
}

export function CameraPermission({
  canAskAgain,
  onAllow,
  onOpenSettings,
  onTypeCode,
  onSearchByName,
}: CameraPermissionProps) {
  return (
    <View style={styles.container}>
      <EmptyState
        icon={Camera}
        tone="success"
        title={COPY.title}
        description={canAskAgain ? COPY.description : COPY.deniedDescription}
        actionLabel={canAskAgain ? COPY.allow : COPY.openSettings}
        onAction={canAskAgain ? onAllow : onOpenSettings}
      />

      <View style={styles.actions}>
        <Button
          label={BARCODE_SCANNER_COPY.typeCode}
          variant="outline"
          isFullWidth
          onPress={onTypeCode}
        />

        <Button
          label={BARCODE_SCANNER_COPY.searchByName}
          variant="ghost"
          isFullWidth
          onPress={onSearchByName}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  actions: {
    gap: spacing[2],
  },
})
