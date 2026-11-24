import { MAX_IMAGE_SIZE_IN_BYTES } from "@/constants/image-upload"
import { RECIPE_EDITOR_COPY } from "@/copies/screens/recipe-editor"
import { protectedApi } from "@/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

interface ImageUpload {
  method: "PUT"
  uploadUrl: string
  headers: Record<string, string>
  publicUrl: string
  expiresAt: string
}

interface ImageUploadResponse {
  imageUpload: ImageUpload
}

interface UploadImageInput {
  uri: string
  contentType: string
}

const isSecureUrl = (url: string) =>
  url.startsWith("https://") || (__DEV__ && url.startsWith("http://"))

const readFile = async (uri: string) => {
  const response = await fetch(uri)

  return response.blob()
}

const createUploadUrl = async (contentType: string, sizeInBytes: number) => {
  try {
    const { data } = await protectedApi.post<ImageUploadResponse>(
      "/uploads/images",
      { contentType, sizeInBytes },
    )

    return data.imageUpload
  } catch (error) {
    throw toApiError(error)
  }
}

export const imageUploadService = {
  upload: async ({ uri, contentType }: UploadImageInput) => {
    const file = await readFile(uri)

    if (file.size > MAX_IMAGE_SIZE_IN_BYTES) {
      throw new Error(RECIPE_EDITOR_COPY.coverUpload.tooLarge)
    }

    const imageUpload = await createUploadUrl(contentType, file.size)

    if (
      !isSecureUrl(imageUpload.uploadUrl) ||
      !isSecureUrl(imageUpload.publicUrl)
    )
      throw new Error(RECIPE_EDITOR_COPY.coverUpload.failed)

    const response = await fetch(imageUpload.uploadUrl, {
      method: imageUpload.method,
      headers: imageUpload.headers,
      body: file,
    })

    if (!response.ok) {
      throw new Error(RECIPE_EDITOR_COPY.coverUpload.failed)
    }

    return imageUpload.publicUrl
  },
}
