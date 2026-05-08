import { NextResponse } from 'next/server'
import { parseTwitchResponse } from '@/lib/twitch'

async function getTwitchToken(): Promise<string> {
  const res = await fetch('https://id.twitch.tv/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.TWITCH_CLIENT_ID!,
      client_secret: process.env.TWITCH_CLIENT_SECRET!,
      grant_type: 'client_credentials',
    }),
  })
  const data = await res.json()
  return data.access_token as string
}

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
        next: { revalidate: 60 },
      }
    )
    const raw = await res.json()
    const status = parseTwitchResponse(raw)
    return NextResponse.json(status, {
      headers: { 'Cache-Control': 's-maxage=60, stale-while-revalidate=30' },
    })
  } catch {
    return NextResponse.json(
      { isLive: false, title: null, gameName: null, thumbnailUrl: null, viewerCount: null },
      { status: 200 }
    )
  }
}
