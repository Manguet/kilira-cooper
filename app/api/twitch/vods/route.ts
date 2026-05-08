import { NextResponse } from 'next/server'
import { getTwitchToken, parseVodsResponse } from '@/lib/twitch'

// Cache de l'user_id pour éviter de le refetcher à chaque requête
let cachedUserId: string | null = null

async function getKiliraUserId(token: string): Promise<string> {
  if (cachedUserId) return cachedUserId
  const channelLogin = process.env.TWITCH_CHANNEL_LOGIN ?? 'KiliraTV'
  const res = await fetch(
    `https://api.twitch.tv/helix/users?login=${channelLogin}`,
    {
      headers: {
        'Client-ID': process.env.TWITCH_CLIENT_ID!,
        Authorization: `Bearer ${token}`,
      },
    }
  )
  if (!res.ok) throw new Error(`Twitch users error: ${res.status}`)
  const data = await res.json()
  const userId = data.data?.[0]?.id as string
  if (!userId) throw new Error('Twitch user not found')
  cachedUserId = userId
  return userId
}

export async function GET() {
  try {
    const token = await getTwitchToken()
    const userId = await getKiliraUserId(token)
    const res = await fetch(
      `https://api.twitch.tv/helix/videos?user_id=${userId}&type=archive&first=6`,
      {
        headers: {
          'Client-ID': process.env.TWITCH_CLIENT_ID!,
          Authorization: `Bearer ${token}`,
        },
      }
    )
    if (!res.ok) throw new Error(`Twitch videos error: ${res.status}`)
    const raw = await res.json()
    const vods = parseVodsResponse(raw)
    return NextResponse.json(vods, {
      headers: { 'Cache-Control': 's-maxage=300, stale-while-revalidate=60' },
    })
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[/api/twitch/vods] Error:', err)
    }
    return NextResponse.json([], { status: 200 })
  }
}
