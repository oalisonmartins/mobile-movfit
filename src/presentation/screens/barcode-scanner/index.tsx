import { CameraView } from "expo-camera"
import { StatusBar } from "expo-status-bar"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"
import { CameraPermission } from "@/presentation/components/screens/barcode-scanner/camera-permission"
import { ManualCodeSheet } from "@/presentation/components/screens/barcode-scanner/manual-code-sheet"
import { ScanFrame } from "@/presentation/components/screens/barcode-scanner/scan-frame"
import { ScannerFooter } from "@/presentation/components/screens/barcode-scanner/scanner-footer"
import { ScannerTopBar } from "@/presentation/components/screens/barcode-scanner/scanner-top-bar"
import { ProductSheet } from "@/presentation/components/screens/diet/product-sheet"
import type { BarcodeScannerState } from "@/presentation/hooks/screens/use-barcode-scanner"

const TOP_AREA_FLEX = 1
const BOTTOM_AREA_FLEX = 1.2

type Props = BarcodeScannerState

export const BarcodeScannerScreen = ({
  isPermissionPending,
  isGranted,
  camera,
  topBar,
  isScanning,
  footer,
  permission,
  manualCodeSheet,
  productSheet,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { scanner } = colors

  const renderContent = () => {
    if (isPermissionPending) {
      return null
    }

    if (!isGranted)
      return (
        <View
          style={[
            styles.permission,
            { paddingTop: insets.top + sizes.minTouch + spacing[6] },
          ]}
        >
          <CameraPermission {...permission} />
        </View>
      )

    return (
      <>
        <CameraView style={StyleSheet.absoluteFill} facing="back" {...camera} />

        <View style={StyleSheet.absoluteFill}>
          <View
            style={[styles.topArea, { backgroundColor: scanner.overlay }]}
          />
          <ScanFrame isScanning={isScanning} />

          <View
            style={[styles.bottomArea, { backgroundColor: scanner.overlay }]}
          >
            <ScannerFooter {...footer} />
          </View>
        </View>
      </>
    )
  }

  return (
    <View style={[styles.container, { backgroundColor: scanner.background }]}>
      <StatusBar style="light" />
      {renderContent()}
      <ScannerTopBar {...topBar} />
      <ManualCodeSheet {...manualCodeSheet} />
      <ProductSheet {...productSheet} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topArea: {
    flex: TOP_AREA_FLEX,
  },
  bottomArea: {
    flex: BOTTOM_AREA_FLEX,
  },
  permission: {
    flex: 1,
    paddingHorizontal: spacing[4],
  },
})
