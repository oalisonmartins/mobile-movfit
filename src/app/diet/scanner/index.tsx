import useBarcodeScanner from "@/hooks/screens/use-barcode-scanner"
import { BarcodeScannerScreen } from "@/screens/barcode-scanner"

const BarcodeScannerContainer = () => {
  const barcodeScanner = useBarcodeScanner()

  return <BarcodeScannerScreen {...barcodeScanner} />
}

export default BarcodeScannerContainer
