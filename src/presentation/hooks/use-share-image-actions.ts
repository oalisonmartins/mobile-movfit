import { usePermissions } from "expo-media-library"
import { type ComponentRef, type RefObject, useState } from "react"
import type { View } from "react-native"
import { shareService } from "@/infrastructure/device/share-service"
import { toast } from "@/infrastructure/lib/toast"

type ShareAction = "save" | "copy" | "share"

const CAPTURE_ERROR_MESSAGE =
  "Não foi possível gerar a imagem. Tente de novo em instantes."

export const useShareImageActions = (
  target: RefObject<ComponentRef<typeof View> | null>,
) => {
  const [busyAction, setBusyAction] = useState<ShareAction | null>(null)
  const [permission, requestPermission] = usePermissions({
    writeOnly: true,
    granularPermissions: ["photo"],
  })

  const run = async (action: ShareAction, task: () => Promise<void>) => {
    if (busyAction) return

    setBusyAction(action)

    try {
      await task()
    } finally {
      setBusyAction(null)
    }
  }

  const saveToGallery = () =>
    run("save", async () => {
      const response = permission?.granted
        ? permission
        : await requestPermission()

      if (!response.granted) {
        toast.error(
          "Sem acesso às fotos. Libere a permissão nas configurações do aparelho para salvar a imagem.",
        )
        return
      }

      try {
        await shareService.saveToGallery(target)
        toast.success("Imagem salva na galeria")
      } catch {
        toast.error(CAPTURE_ERROR_MESSAGE)
      }
    })

  const copyToClipboard = () =>
    run("copy", async () => {
      try {
        await shareService.copyToClipboard(target)
        toast.success("Imagem copiada")
      } catch {
        toast.error(
          "Não foi possível copiar a imagem. Tente salvar na galeria ou usar Mais.",
        )
      }
    })

  const shareImage = () =>
    run("share", async () => {
      const isAvailable = await shareService.isSharingAvailable()

      if (!isAvailable) {
        toast.error(
          "O compartilhamento não está disponível neste aparelho. Salve a imagem na galeria.",
        )
        return
      }

      try {
        await shareService.share({ target, dialogTitle: "Compartilhar treino" })
      } catch {
        toast.error(CAPTURE_ERROR_MESSAGE)
      }
    })

  return { busyAction, saveToGallery, copyToClipboard, shareImage }
}
