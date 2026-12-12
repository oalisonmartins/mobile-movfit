export interface ImageUpload {
  method: "PUT"
  uploadUrl: string
  headers: Record<string, string>
  publicUrl: string
  expiresAt: string
}

export interface ImageUploadResponse {
  imageUpload: ImageUpload
}

export interface UploadImageInput {
  uri: string
  contentType: string
}

export interface CreateImageUploadUrlInput {
  contentType: string
  sizeInBytes: number
}
