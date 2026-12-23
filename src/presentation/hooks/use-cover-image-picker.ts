import { ImageManipulator, SaveFormat } from "expo-image-manipulator"
import * as ImagePicker from "expo-image-picker"
import { useState } from "react"
import { imageUploadController } from "@/application/controllers/image-upload-controller"
import {
  COVER_IMAGE_ASPECT,
  COVER_IMAGE_COMPRESSION,
  COVER_IMAGE_CONTENT_TYPE,
  COVER_IMAGE_WIDTH,
} from "@/presentation/constants/image-upload"
import { RECIPE_EDITOR_COPY } from "@/presentation/copies/screens/recipe-editor"
import { ImageUploadError } from "@/shared/errors/image-upload-error"
import { toast } from "@/shared/lib/toast"

async function prepareCover(uri: string) {
  const context = ImageManipulator.manipulate(uri)

  context.resize({
    width: COVER_IMAGE_WIDTH,
    height: COVER_IMAGE_WIDTH,
  })

  const image = await context.renderAsync()
  const result = await image.saveAsync({
    format: SaveFormat.JPEG,
    compress: COVER_IMAGE_COMPRESSION,
  })

  return result.uri
}

function resolveUploadErrorMessage(error: unknown) {
  if (error instanceof ImageUploadError) {
    return error.reason === "TOO_LARGE"
      ? RECIPE_EDITOR_COPY.coverUpload.tooLarge
      : RECIPE_EDITOR_COPY.coverUpload.failed
  }

  return error instanceof Error
    ? error.message
    : RECIPE_EDITOR_COPY.coverUpload.failed
}

export function useCoverImagePicker(onUploaded: (url: string) => void) {
  const [isUploading, setIsUploading] = useState(false)

  async function pickCover() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: COVER_IMAGE_ASPECT,
      quality: 1,
    })

    const asset = result.canceled ? null : result.assets[0]

    if (!asset) {
      return
    }

    setIsUploading(true)

    try {
      const uri = await prepareCover(asset.uri)
      const publicUrl = await imageUploadController.uploadImage({
        uri,
        contentType: COVER_IMAGE_CONTENT_TYPE,
      })

      onUploaded(publicUrl)
    } catch (error) {
      toast.error(resolveUploadErrorMessage(error))
    } finally {
      setIsUploading(false)
    }
  }

  return {
    pickCover,
    isUploading,
  }
}
