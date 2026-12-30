export const assetUrl = (assetPath) => {
  if (!assetPath) return assetPath
  if (/^(https?:)?\/\//.test(assetPath) || assetPath.startsWith('data:')) {
    return assetPath
  }

  const baseUrl = import.meta.env.BASE_URL
  const normalizedPath = assetPath.replace(/^\/+/, '')
  return `${baseUrl}${normalizedPath}`
}

// Light versions made by scripts/make-previews.mjs, for everything on the home
// page: "/img/Name.png" -> "/img/thumbs/Name.webp", "/vid/Name.mp4" -> "/vid/clips/Name.mp4"
const preview = (assetPath, pattern, replacement) =>
  assetUrl(assetPath?.startsWith('/') ? assetPath.replace(pattern, replacement) : assetPath)

export const thumbUrl = (assetPath) => preview(assetPath, /\/([^/]+)\.(png|jpe?g)$/i, '/thumbs/$1.webp')
export const clipUrl = (assetPath) => preview(assetPath, /\/([^/]+\.mp4)$/i, '/clips/$1')

// For @error on an <img> or <video>: no preview yet, so show the original.
export const useOriginal = (event, assetPath) => {
  const el = event.currentTarget
  if (el.dataset.original) return
  el.dataset.original = 'true'
  el.src = assetUrl(assetPath)
}
