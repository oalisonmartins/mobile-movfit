import type { User } from "@/domain/types/user"

export interface UserResponse {
  user: User
}

export interface ExportUserDataInput {
  dialogTitle: string
}
