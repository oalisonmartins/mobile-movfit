import { protectedApi } from "@/application/lib/protected-api"
import { UploadImageUseCase } from "@/application/usecases/image-upload/upload-image-use-case"
import { HttpImageUploadRepository } from "@/infrastructure/http/repositories/image-upload-repository"
import type { UploadImageInput } from "@/shared/contracts/inputs/image-upload"

export class ImageUploadController {
  constructor(
    private readonly uploadImageUseCase: Pick<UploadImageUseCase, "execute">,
  ) {}

  uploadImage(input: UploadImageInput): Promise<string> {
    return this.uploadImageUseCase.execute(input)
  }
}

const imageUploadRepository = new HttpImageUploadRepository(protectedApi)
export const imageUploadController = new ImageUploadController(
  new UploadImageUseCase(imageUploadRepository),
)
