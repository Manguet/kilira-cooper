import { NextResponse } from 'next/server'
import { parseTwitchResponse, getTwitchToken } from '@/lib/twitch'

export async function GET() {
  try {
    const token = await getTwitchToken()
    const channelLogin = process.env.TWITCH_CHANNEL_LOGIN ?? 'KiliraTV'
    const res = await fetch(
      `https://api.twitch.tv/helix/streams?user_login=${channelLogin}`,
      {
        headers: {
          'Client-ID': process.env.TWITCH_CLIENT_ID!,
          Authorization: `Bearer ${token}`,
        },
      }
    )
    if (!res.ok) throw new Error(`Twitch Helix error: ${res.status}`)
    const raw = await res.json()
    const status = parseTwitchResponse(raw)
    return NextResponse.json(status, {
      headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=30' },
    })
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[/api/twitch] Error:', err)
    }
    return NextResponse.json(
      { isLive: false, title: null, gameName: null, thumbnailUrl: null, viewerCount: null },
      { status: 200 }
    )
  }
}
