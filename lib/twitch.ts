import type { TwitchStatus, TwitchVod } from './types'

// Token cache partagé entre toutes les routes Twitch
let cachedToken: { value: string; expiresAt: number } | null = null

export async function getTwitchToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.value
  }
  const res = await fetch('https://id.twitch.tv/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.TWITCH_CLIENT_ID!,
      client_secret: process.env.TWITCH_CLIENT_SECRET!,
      grant_type: 'client_credentials',
    }),
  })
  if (!res.ok) throw new Error(`Twitch token error: ${res.status}`)
  const data = await res.json()
  cachedToken = { value: data.access_token, expiresAt: Date.now() + 50 * 24 * 60 * 60 * 1000 }
  return cachedToken.value
}

export function parseVodsResponse(raw: { data?: Record<string, unknown>[] }): TwitchVod[] {
  if (!raw.data) return []
  const vods: TwitchVod[] = []
  for (const v of raw.data) {
    const rawThumb = v.thumbnail_url as string | null | undefined
    vods.push({
      id: v.id as string,
      title: v.title as string,
      url: v.url as string,
      thumbnailUrl: rawThumb
        ? rawThumb.replace('%{width}', '640').replace('%{height}', '360')
        : null,
      duration: v.duration as string,
      publishedAt: v.published_at as string,
      viewCount: (v.view_count as number) ?? 0,
    })
  }
  return vods
}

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
