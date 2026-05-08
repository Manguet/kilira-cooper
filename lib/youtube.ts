import type { YoutubeVideo } from './types'

export function parseYoutubeResponse(raw: { items?: Record<string, unknown>[] }): YoutubeVideo[] {
  if (!raw.items) return []
  const results: YoutubeVideo[] = []
  for (const item of raw.items) {
    const idObj = item.id as Record<string, string> | string
    const id = typeof idObj === 'object' ? idObj.videoId : idObj
    if (!id) continue
    const snippet = item.snippet as Record<string, unknown>
    const thumbnails = snippet.thumbnails as Record<string, { url: string }>
    results.push({
      id,
      title: snippet.title as string,
      thumbnailUrl: thumbnails.high?.url ?? thumbnails.default?.url ?? null,
      publishedAt: snippet.publishedAt as string,
      url: `https://www.youtube.com/watch?v=${id}`,
    })
  }
  return results
}
