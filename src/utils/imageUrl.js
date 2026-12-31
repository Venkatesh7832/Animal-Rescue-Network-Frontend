const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const BACKEND_ORIGIN = API_BASE_URL
  .replace(/\/api\/?$/, '')
  .replace(/\/+$/, '')

export function resolveImageUrl(imageUrl) {
  if (!imageUrl) return ''

  // Preserve absolute URLs and local preview URLs.
  if (/^(https?:\/\/|data:|blob:)/i.test(imageUrl)) {
    return imageUrl
  }

  // Resolve backend paths such as /uploads/example.jpg.
  return `${BACKEND_ORIGIN}${
    imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`
  }`
}