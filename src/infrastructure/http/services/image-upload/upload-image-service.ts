import { MAX_IMAGE_SIZE_IN_BYTES } from "@/constants/image-upload"
import { ImageUploadError } from "@/infrastructure/http/errors/image-upload-error"
import { isSecureUrl } from "@/infrastructure/http/helpers/is-secure-url"
import type {
  CreateImageUploadUrlInput,
  ImageUpload,
  ImageUploadResponse,
  UploadImageInput,
} from "@/infrastructure/http/types/image-upload"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UploadImageService {
  async execute({ uri, contentType }: UploadImageInput): Promise<string> {
    const file = await this.readFile(uri)

    if (file.size > MAX_IMAGE_SIZE_IN_BYTES) {
      throw new ImageUploadError("TOO_LARGE")
    }

    const imageUpload = await this.createUploadUrl({
      contentType,
      sizeInBytes: file.size,
    })

    if (
      !isSecureUrl(imageUpload.uploadUrl) ||
      !isSecureUrl(imageUpload.publicUrl)
    ) {
      throw new ImageUploadError("FAILED")
    }

    const response = await fetch(imageUpload.uploadUrl, {
      method: imageUpload.method,
      headers: imageUpload.headers,
      body: file,
    })

    if (!response.ok) {
      throw new ImageUploadError("FAILED")
    }

    return imageUpload.publicUrl
  }

  private async readFile(uri: string): Promise<Blob> {
    const response = await fetch(uri)

    return response.blob()
  }

  private async createUploadUrl(
    input: CreateImageUploadUrlInput,
  ): Promise<ImageUpload> {
    try {
      const { data } = await protectedApi.post<ImageUploadResponse>(
        "/uploads/images",
        input,
      )

      return data.imageUpload
    } catch (error) {
      throw toApiError(error)
    }
  }
}
