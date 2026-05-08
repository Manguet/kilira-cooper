import type { YoutubeVideo } from './types'

export function parseYoutubeResponse(raw: { items: Record<string, unknown>[] }): YoutubeVideo[] {
  if (!raw.items) return []
  return raw.items.map((item) => {
    const id = (item.id as Record<string, string>).videoId
    const snippet = item.snippet as Record<string, unknown>
    const thumbnails = snippet.thumbnails as Record<string, { url: string }>
    return {
      id,
      title: snippet.title as string,
      thumbnailUrl: thumbnails.high?.url ?? thumbnails.default?.url ?? '',
      publishedAt: snippet.publishedAt as string,
      url: `https://www.youtube.com/watch?v=${id}`,
    }
  })
}
