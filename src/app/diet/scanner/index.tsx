import useBarcodeScanner from "@/presentation/hooks/screens/use-barcode-scanner"
import { BarcodeScannerScreen } from "@/presentation/screens/barcode-scanner"

const BarcodeScannerContainer = () => {
  const barcodeScanner = useBarcodeScanner()

  return <BarcodeScannerScreen {...barcodeScanner} />
}

export default BarcodeScannerContainer
