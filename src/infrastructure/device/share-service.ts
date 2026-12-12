import * as Clipboard from "expo-clipboard"
import { Asset } from "expo-media-library"
import * as Sharing from "expo-sharing"
import type { ComponentRef, RefObject } from "react"
import type { View } from "react-native"
import { captureRef } from "react-native-view-shot"

type CaptureTarget = RefObject<ComponentRef<typeof View> | null>

interface ShareImageInput {
  target: CaptureTarget
  dialogTitle: string
}

const capture = (target: CaptureTarget, result: "tmpfile" | "base64") =>
  captureRef(target, { format: "png", quality: 1, result })

export const shareService = {
  saveToGallery: async (target: CaptureTarget) => {
    const uri = await capture(target, "tmpfile")

    await Asset.create(uri)
  },
  copyToClipboard: async (target: CaptureTarget) => {
    const base64 = await capture(target, "base64")

    await Clipboard.setImageAsync(base64)
  },
  isSharingAvailable: () => Sharing.isAvailableAsync(),
  share: async ({ target, dialogTitle }: ShareImageInput) => {
    const uri = await capture(target, "tmpfile")

    await Sharing.shareAsync(uri, {
      mimeType: "image/png",
      UTI: "public.png",
      dialogTitle,
    })
  },
}
