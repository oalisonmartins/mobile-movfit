import { ImageManipulator, SaveFormat } from "expo-image-manipulator"
import * as ImagePicker from "expo-image-picker"
import {
  COVER_IMAGE_ASPECT,
  COVER_IMAGE_COMPRESSION,
  COVER_IMAGE_CONTENT_TYPE,
  COVER_IMAGE_WIDTH,
} from "@/constants/image-upload"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"
import { useUploadImage } from "@/hooks/mutations/upload/use-upload-image"
import { toast } from "@/lib/toast"

const prepareCover = async (uri: string) => {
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

export const useCoverImagePicker = (onUploaded: (url: string) => void) => {
  const uploadImage = useUploadImage()

  const pickCover = async () => {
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

    try {
      const uri = await prepareCover(asset.uri)
      const publicUrl = await uploadImage.mutateAsync({
        uri,
        contentType: COVER_IMAGE_CONTENT_TYPE,
      })

      onUploaded(publicUrl)
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : RECIPE_EDITOR_COPY.coverUpload.failed,
      )
    }
  }

  return {
    pickCover,
    isUploading: uploadImage.isPending,
  }
}
