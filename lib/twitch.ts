import type { TwitchStatus } from './types'

export function parseTwitchResponse(raw: { data?: Record<string, unknown>[] }): TwitchStatus {
  if (!raw.data || raw.data.length === 0) {
    return { isLive: false, title: null, gameName: null, thumbnailUrl: null, viewerCount: null }
  }
  const stream = raw.data[0]
  const rawThumb = stream.thumbnail_url as string | null | undefined
  return {
    isLive: true,
    title: (stream.title as string) ?? null,
    gameName: (stream.game_name as string) ?? null,
    thumbnailUrl: rawThumb
      ? rawThumb.replace('{width}', '1280').replace('{height}', '720')
      : null,
    viewerCount: (stream.viewer_count as number) ?? null,
  }
}
