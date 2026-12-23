import type { UploadImageInput } from "@/shared/contracts/inputs/image-upload"

export interface ImageUploadRepository {
  uploadImage(input: UploadImageInput): Promise<string>
}
