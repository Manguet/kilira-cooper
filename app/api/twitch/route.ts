import { NextResponse } from 'next/server'
import { parseTwitchResponse } from '@/lib/twitch'

// Module-level token cache (safe within a warm serverless instance)
let cachedToken: { value: string; expiresAt: number } | null = null

async function getTwitchToken(): Promise<string> {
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
  // Cache for 50 days (tokens are valid ~60 days)
  cachedToken = { value: data.access_token, expiresAt: Date.now() + 50 * 24 * 60 * 60 * 1000 }
  return cachedToken.value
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
