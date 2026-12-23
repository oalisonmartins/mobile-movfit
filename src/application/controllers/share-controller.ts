import type { ComponentRef, RefObject } from "react"
import type { View } from "react-native"
import { shareAdapter } from "@/infrastructure/device/share-adapter"

type CaptureTarget = RefObject<ComponentRef<typeof View> | null>
interface ShareAdapter {
  saveToGallery(target: CaptureTarget): Promise<void>
  copyToClipboard(target: CaptureTarget): Promise<void>
  isSharingAvailable(): Promise<boolean>
  share(input: { target: CaptureTarget; dialogTitle: string }): Promise<void>
}

export class ShareController {
  constructor(private readonly adapter: ShareAdapter) {}

  saveToGallery(target: CaptureTarget) {
    return this.adapter.saveToGallery(target)
  }

  copyToClipboard(target: CaptureTarget) {
    return this.adapter.copyToClipboard(target)
  }

  isSharingAvailable() {
    return this.adapter.isSharingAvailable()
  }

  share(input: { target: CaptureTarget; dialogTitle: string }) {
    return this.adapter.share(input)
  }
}

export const shareController = new ShareController(shareAdapter)
