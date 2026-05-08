import { NextResponse } from 'next/server'
import { parseYoutubeResponse } from '@/lib/youtube'

export async function GET() {
  try {
    const channelId = process.env.KILIRA_YOUTUBE_CHANNEL_ID
    const apiKey = process.env.YOUTUBE_API_KEY
    if (!channelId || !apiKey) {
      if (process.env.NODE_ENV !== 'production') {
        console.error('[/api/youtube] Missing env vars: KILIRA_YOUTUBE_CHANNEL_ID or YOUTUBE_API_KEY')
      }
      return NextResponse.json([], { status: 503 })
    }
    const url = new URL('https://www.googleapis.com/youtube/v3/search')
    url.searchParams.set('channelId', channelId)
    url.searchParams.set('order', 'date')
    url.searchParams.set('maxResults', '6')
    url.searchParams.set('part', 'snippet')
    url.searchParams.set('type', 'video')
    url.searchParams.set('key', apiKey)
    const res = await fetch(url.toString())
    if (!res.ok) throw new Error(`YouTube API error: ${res.status}`)
    const raw = await res.json()
    const videos = parseYoutubeResponse(raw)
    return NextResponse.json(videos, {
      headers: { 'Cache-Control': 's-maxage=300, stale-while-revalidate=60' },
    })
  } catch (err) {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[/api/youtube] Error:', err)
    }
    return NextResponse.json([], { status: 200 })
  }
}
