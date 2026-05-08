import type { YoutubeVideo } from './types'

export function parseYoutubeResponse(raw: { items?: Record<string, unknown>[] }): YoutubeVideo[] {
  if (!raw.items) return []
  return raw.items
    .map((item) => {
      const idObj = item.id as Record<string, string> | string
      const id = typeof idObj === 'object' ? idObj.videoId : idObj
      if (!id) return null
      const snippet = item.snippet as Record<string, unknown>
      const thumbnails = snippet.thumbnails as Record<string, { url: string }>
      return {
        id,
        title: snippet.title as string,
        thumbnailUrl: thumbnails.high?.url ?? thumbnails.default?.url ?? null,
        publishedAt: snippet.publishedAt as string,
        url: `https://www.youtube.com/watch?v=${id}`,
      }
    })
    .filter((v): v is YoutubeVideo => v !== null)
}
