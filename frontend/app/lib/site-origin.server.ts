export function getSiteOrigin(requestUrl: string): string {
  const url = new URL(requestUrl);
  return url.origin;
}
