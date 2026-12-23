import type { AxiosInstance } from "axios"
import { MAX_IMAGE_SIZE_IN_BYTES } from "@/infrastructure/constants/image-upload"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import { isSecureUrl } from "@/infrastructure/http/helpers/is-secure-url"
import type {
  CreateImageUploadUrlInput,
  ImageUpload,
  ImageUploadResponse,
} from "@/infrastructure/http/types/image-upload"
import type { UploadImageInput } from "@/shared/contracts/inputs/image-upload"
import type { ImageUploadRepository } from "@/shared/contracts/repositories/image-upload-repository"
import { ImageUploadError } from "@/shared/errors/image-upload-error"

export class HttpImageUploadRepository implements ImageUploadRepository {
  constructor(private readonly api: AxiosInstance) {}

  async uploadImage({ uri, contentType }: UploadImageInput): Promise<string> {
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
      const { data } = await this.api.post<ImageUploadResponse>(
        "/uploads/images",
        input,
      )

      return data.imageUpload
    } catch (error) {
      throw toApiError(error)
    }
  }
}
