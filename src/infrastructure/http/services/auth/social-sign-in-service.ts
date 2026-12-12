import { SocialProvider } from "@/domain/types/social-sign-in"
import { StartSessionService } from "@/infrastructure/http/services/session/start-session-service"
import type { Tokens } from "@/infrastructure/http/types/auth"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import { useSession } from "@/presentation/stores/session"
import { toApiError } from "@/utils/api/to-api-error"
import { GetSocialCredentialService } from "./get-social-credential-service"

export class SocialSignInService {
  async execute(provider: SocialProvider): Promise<void> {
    const getSocialCredentialService = new GetSocialCredentialService(provider)
    const credential = await getSocialCredentialService.execute()

    if (!credential) {
      return
    }

    try {
      const { data: tokens } = await publicApi.post<Tokens>("/auth/social", {
        name: credential.name,
        provider: credential.provider,
        identityToken: credential.identityToken,
      })
      await new StartSessionService().execute(tokens)
    } catch (error) {
      useSession.getState().actions.clearSession()
      throw toApiError(error)
    }
  }
}
