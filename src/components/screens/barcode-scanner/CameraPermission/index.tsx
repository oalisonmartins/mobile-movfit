import { Camera } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { Button } from "@/components/common/Button"
import { EmptyState } from "@/components/common/Feedback"
import { spacing } from "@/constants/theme"
import { BARCODE_SCANNER_COPY } from "@/copies/screens/barcode-scanner"

const { permission: COPY } = BARCODE_SCANNER_COPY

type Props = {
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
}: Props) => (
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
        fullWidth
        onPress={onTypeCode}
      />
      <Button
        label={BARCODE_SCANNER_COPY.searchByName}
        variant="ghost"
        fullWidth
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
