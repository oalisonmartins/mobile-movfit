import type { ExportUserDataInput } from "@/shared/contracts/inputs/user"
import type { User } from "@/shared/types/user"

export interface UserRepository {
  deleteAccount(): Promise<void>
  exportUserData(input: ExportUserDataInput): Promise<void>
  getMe(): Promise<User>
  getMeWithToken(accessToken: string): Promise<User>
}
