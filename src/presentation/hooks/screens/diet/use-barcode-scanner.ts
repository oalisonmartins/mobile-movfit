import { type BarcodeScanningResult, useCameraPermissions } from "expo-camera"
import * as Haptics from "expo-haptics"
import { router, useLocalSearchParams } from "expo-router"
import { useRef, useState } from "react"
import { Linking, Platform } from "react-native"
import { foodController } from "@/application/controllers/food-controller"
import { BARCODE_SCANNER_COPY } from "@/presentation/copies/screens/barcode-scanner"
import { useLoggingMeal } from "@/presentation/hooks/use-logging-meal"
import { useProductSheet } from "@/presentation/hooks/use-product-sheet"
import type { ErrorCode } from "@/shared/constants/api/error-codes"
import { ApiError } from "@/shared/errors/api-error"
import { toast } from "@/shared/lib/toast"

const FOOD_NOT_FOUND_BY_BARCODE_ERROR_CODE =
  "FOOD_NOT_FOUND_BY_BARCODE" satisfies ErrorCode
const BARCODE_PATTERN = /^\d{8,14}$/
const SCANNED_BARCODE_TYPES = ["ean13", "ean8", "upc_a", "upc_e"] as const

type SearchParams = {
  mealId?: string
  date?: string
  origin?: string
}

type ScannerStatus = "scanning" | "searching" | "found" | "notFound"

export function useBarcodeScanner() {
  const params = useLocalSearchParams<SearchParams>()
  const [permission, requestPermission] = useCameraPermissions()
  const loggingMeal = useLoggingMeal({
    date: params.date,
    mealId: params.mealId,
  })
  const { selectedMeal } = loggingMeal
  const lockRef = useRef(false)
  const [status, setStatus] = useState<ScannerStatus>("scanning")
  const [isTorchOn, setIsTorchOn] = useState(false)
  const [isManualOpen, setIsManualOpen] = useState(false)
  const [manualCode, setManualCode] = useState("")
  const [manualError, setManualError] = useState<string>()

  function resumeScanning() {
    lockRef.current = false
    setStatus("scanning")
  }

  const productSheet = useProductSheet({
    loggingMeal,
    icon: "check",
    secondaryAction: {
      label: BARCODE_SCANNER_COPY.scanAnother,
      onPress: () => {
        productSheet.sheet.onClose()
      },
    },
    onAdded: () => {
      router.dismissTo("/active-diet")
    },
    onClosed: resumeScanning,
  })

  async function lookUp(barcode: string) {
    lockRef.current = true
    setStatus("searching")

    try {
      const food = await foodController.fetchFoodByBarcode(barcode)

      setStatus("found")
      productSheet.open(food)
    } catch (error) {
      if (
        error instanceof ApiError &&
        error.code === FOOD_NOT_FOUND_BY_BARCODE_ERROR_CODE
      ) {
        setStatus("notFound")
        return
      }

      toast.error(
        error instanceof Error
          ? error.message
          : BARCODE_SCANNER_COPY.notFoundTitle,
      )
      resumeScanning()
    }
  }

  function scanBarcode({ data }: BarcodeScanningResult) {
    if (lockRef.current) {
      return
    }

    lockRef.current = true
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
    lookUp(data)
  }

  function submitManualCode() {
    const barcode = manualCode.trim()

    if (!BARCODE_PATTERN.test(barcode)) {
      setManualError(BARCODE_SCANNER_COPY.manual.invalid)
      return
    }

    setIsManualOpen(false)
    setManualCode("")
    setManualError(undefined)
    lookUp(barcode)
  }

  function openManualCode() {
    lockRef.current = true
    setIsManualOpen(true)
  }

  function closeManualCode() {
    setIsManualOpen(false)
    setManualError(undefined)
    if (status === "scanning") {
      lockRef.current = false
    }
  }

  function searchByName() {
    if (params.origin === "add-food") {
      router.back()
      return
    }

    router.replace({
      pathname: "/diets/add-food",
      params: selectedMeal
        ? { date: loggingMeal.date, mealId: selectedMeal.id }
        : { date: loggingMeal.date },
    })
  }

  const isGranted = permission?.granted ?? false
  const isNotFound = status === "notFound"

  function describeTitle() {
    if (isNotFound) {
      return BARCODE_SCANNER_COPY.notFoundTitle
    }
    if (status === "searching") {
      return BARCODE_SCANNER_COPY.searching
    }

    return BARCODE_SCANNER_COPY.title
  }

  function describeHint() {
    if (isNotFound) {
      return BARCODE_SCANNER_COPY.notFoundHint
    }
    if (selectedMeal) {
      return BARCODE_SCANNER_COPY.describeHint(selectedMeal.name)
    }

    return BARCODE_SCANNER_COPY.hint
  }

  return {
    isPermissionPending: permission === null,
    isGranted,
    onClose: router.back,
    camera: {
      enableTorch: isTorchOn,
      barcodeScannerSettings: { barcodeTypes: [...SCANNED_BARCODE_TYPES] },
      onBarcodeScanned: status === "scanning" ? scanBarcode : undefined,
    },
    topBar: {
      isTorchOn,
      canUseTorch: isGranted && Platform.OS !== "web",
      onClose: router.back,
      onToggleTorch: () => {
        setIsTorchOn(isOn => {
          return !isOn
        })
      },
    },
    isScanning: status === "scanning",
    footer: {
      title: describeTitle(),
      description: describeHint(),
      isBusy: status === "searching",
      actions: [
        ...(isNotFound
          ? [
              {
                key: "try-again",
                label: BARCODE_SCANNER_COPY.tryAgain,
                variant: "outline" as const,
                onPress: resumeScanning,
              },
            ]
          : [
              {
                key: "type-code",
                label: BARCODE_SCANNER_COPY.typeCode,
                variant: "outline" as const,
                onPress: openManualCode,
              },
            ]),
        {
          key: "search-by-name",
          label: BARCODE_SCANNER_COPY.searchByName,
          variant: "text" as const,
          onPress: searchByName,
        },
      ],
    },
    permission: {
      canAskAgain: permission?.canAskAgain ?? true,
      onAllow: requestPermission,
      onOpenSettings: Linking.openSettings,
      onTypeCode: openManualCode,
      onSearchByName: searchByName,
    },
    manualCodeSheet: {
      isVisible: isManualOpen,
      value: manualCode,
      error: manualError,
      onChangeText: (value: string) => {
        setManualCode(value.replace(/\D/g, ""))
        setManualError(undefined)
      },
      onSubmit: submitManualCode,
      onClose: closeManualCode,
    },
    productSheet: productSheet.sheet,
  }
}

export type UseBarcodeScannerReturn = ReturnType<typeof useBarcodeScanner>
