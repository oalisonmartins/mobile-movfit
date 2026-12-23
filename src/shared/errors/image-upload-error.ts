export type ImageUploadErrorReason = "TOO_LARGE" | "FAILED"

export class ImageUploadError extends Error {
  constructor(public readonly reason: ImageUploadErrorReason) {
    super(`Image upload ${reason.toLowerCase()}`)
  }
}
