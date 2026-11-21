import useBarcodeScanner from "@/hooks/useBarcodeScanner"
import { BarcodeScannerScreen } from "@/screens/barcode-scanner"

const BarcodeScannerContainer = () => {
  const barcodeScanner = useBarcodeScanner()

  return <BarcodeScannerScreen {...barcodeScanner} />
}

export default BarcodeScannerContainer
