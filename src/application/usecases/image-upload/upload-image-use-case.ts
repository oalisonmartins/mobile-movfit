import type { UploadImageInput } from "@/shared/contracts/inputs/image-upload"
import type { ImageUploadRepository } from "@/shared/contracts/repositories/image-upload-repository"

export class UploadImageUseCase {
  constructor(
    private readonly imageUploadRepository: Pick<
      ImageUploadRepository,
      "uploadImage"
    >,
  ) {}

  execute(input: UploadImageInput): Promise<string> {
    return this.imageUploadRepository.uploadImage(input)
  }
}
