export function publicAssetUrl(path: string): string {
  if (/^(data:|https?:\/\/)/.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
