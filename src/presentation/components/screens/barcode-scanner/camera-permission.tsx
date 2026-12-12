import { Camera } from "lucide-react-native"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { Button } from "@/presentation/components/shared/button"
import { EmptyState } from "@/presentation/components/shared/feedback"
import { BARCODE_SCANNER_COPY } from "@/presentation/copies/screens/barcode-scanner"

const { permission: COPY } = BARCODE_SCANNER_COPY

interface CameraPermissionProps {
  canAskAgain: boolean
  onAllow: () => void
  onOpenSettings: () => void
  onTypeCode: () => void
  onSearchByName: () => void
}

export const CameraPermission = ({
  canAskAgain,
  onAllow,
  onOpenSettings,
  onTypeCode,
  onSearchByName,
}: CameraPermissionProps) => (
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

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  actions: {
    gap: spacing[2],
  },
})
