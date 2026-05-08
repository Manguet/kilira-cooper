export interface TwitchStatus {
  isLive: boolean
  title: string | null
  gameName: string | null
  thumbnailUrl: string | null
  viewerCount: number | null
}

export interface YoutubeVideo {
  id: string
  title: string
  thumbnailUrl: string | null
  publishedAt: string
  url: string
}
