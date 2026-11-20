import * as Clipboard from "expo-clipboard"
import { Asset, usePermissions } from "expo-media-library"
import * as Sharing from "expo-sharing"
import { type ComponentRef, type RefObject, useState } from "react"
import type { View } from "react-native"
import { captureRef } from "react-native-view-shot"
import { toast } from "sonner-native"

type ShareAction = "save" | "copy" | "share"

const CAPTURE_ERROR_MESSAGE =
  "Não foi possível gerar a imagem. Tente de novo em instantes."

export const useShareImage = (
  target: RefObject<ComponentRef<typeof View> | null>,
) => {
  const [busyAction, setBusyAction] = useState<ShareAction | null>(null)
  const [permission, requestPermission] = usePermissions({
    writeOnly: true,
    granularPermissions: ["photo"],
  })

  const capture = (result: "tmpfile" | "base64") =>
    captureRef(target, { format: "png", quality: 1, result })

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
        const uri = await capture("tmpfile")
        await Asset.create(uri)
        toast.success("Imagem salva na galeria")
      } catch {
        toast.error(CAPTURE_ERROR_MESSAGE)
      }
    })

  const copyToClipboard = () =>
    run("copy", async () => {
      try {
        const base64 = await capture("base64")
        await Clipboard.setImageAsync(base64)
        toast.success("Imagem copiada")
      } catch {
        toast.error(
          "Não foi possível copiar a imagem. Tente salvar na galeria ou usar Mais.",
        )
      }
    })

  const shareImage = () =>
    run("share", async () => {
      const isAvailable = await Sharing.isAvailableAsync()

      if (!isAvailable) {
        toast.error(
          "O compartilhamento não está disponível neste aparelho. Salve a imagem na galeria.",
        )
        return
      }

      try {
        const uri = await capture("tmpfile")
        await Sharing.shareAsync(uri, {
          mimeType: "image/png",
          UTI: "public.png",
          dialogTitle: "Compartilhar treino",
        })
      } catch {
        toast.error(CAPTURE_ERROR_MESSAGE)
      }
    })

  return { busyAction, saveToGallery, copyToClipboard, shareImage }
}
