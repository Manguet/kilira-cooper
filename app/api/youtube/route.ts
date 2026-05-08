import { NextResponse } from 'next/server'
import { parseYoutubeResponse } from '@/lib/youtube'

export async function GET() {
  try {
    const channelId = process.env.KILIRA_YOUTUBE_CHANNEL_ID
    const apiKey = process.env.YOUTUBE_API_KEY
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?channelId=${channelId}&order=date&maxResults=6&part=snippet&type=video&key=${apiKey}`,
      { next: { revalidate: 300 } }
    )
    const raw = await res.json()
    const videos = parseYoutubeResponse(raw)
    return NextResponse.json(videos, {
      headers: { 'Cache-Control': 's-maxage=300, stale-while-revalidate=60' },
    })
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}
