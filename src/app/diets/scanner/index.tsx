import { useBarcodeScanner } from "@/presentation/hooks/screens/diet"
import { BarcodeScannerScreen } from "@/presentation/screens/diet/barcode-scanner"

export default function BarcodeScannerContainer() {
  const barcodeScanner = useBarcodeScanner()
  return <BarcodeScannerScreen {...barcodeScanner} />
}
