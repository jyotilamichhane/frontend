// Post/course/video images can either be a full external URL (e.g. seeded
// sample content from picsum.photos) or a relative path returned by our own
// upload endpoint (e.g. "/uploads/xyz.jpg"). This resolves either correctly.
export function resolveImageUrl(url) {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `http://localhost:5000${url}`
}
