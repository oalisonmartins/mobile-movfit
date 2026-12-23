import type { ConfigContext, ExpoConfig } from "expo/config"

const GOOGLE_IOS_URL_SCHEME = process.env.GOOGLE_IOS_URL_SCHEME

function getGoogleSignInPlugins(): NonNullable<ExpoConfig["plugins"]> {
  if (!GOOGLE_IOS_URL_SCHEME) {
    return []
  }

  return [
    [
      "@react-native-google-signin/google-signin",
      { iosUrlScheme: GOOGLE_IOS_URL_SCHEME },
    ],
  ]
}

export default function appConfig({ config }: ConfigContext): ExpoConfig {
  return {
    ...config,
    name: config.name ?? "movfit",
    slug: config.slug ?? "movfit",
    plugins: [...(config.plugins ?? []), ...getGoogleSignInPlugins()],
  }
}
