import { StartSessionService } from "@/infrastructure/http/services/session/start-session-service"
import type { Tokens } from "@/infrastructure/http/types/auth"
import { SignUpInput } from "@/infrastructure/http/types/auth"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import { useSession } from "@/presentation/stores/session"
import { toApiError } from "@/utils/api/to-api-error"

export class SignUpService {
  async execute({ name, email, password }: SignUpInput): Promise<void> {
    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/signup", {
        name,
        email,
        password,
      })
      await new StartSessionService().execute(tokens)
    } catch (err) {
      useSession.getState().actions.clearSession()
      throw toApiError(err)
    }
  }
}
