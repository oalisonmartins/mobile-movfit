import { useMutation } from "@tanstack/react-query"
import { imageUploadService } from "@/services/image-upload-service"

export const useUploadImage = () =>
  useMutation({
    mutationFn: imageUploadService.upload,
  })
