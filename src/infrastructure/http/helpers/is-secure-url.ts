export const isSecureUrl = (url: string) =>
  url.startsWith("https://") || (__DEV__ && url.startsWith("http://"))
