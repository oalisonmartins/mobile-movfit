export function isSecureUrl(url: string) {
  return url.startsWith("https://") || (__DEV__ && url.startsWith("http://"))
}
