import { parseTwitchResponse } from '@/lib/twitch'

describe('parseTwitchResponse', () => {
  it('returns isLive: true when stream data present', () => {
    const raw = {
      data: [{
        title: 'Poppy Playtime ep3',
        game_name: 'Poppy Playtime',
        thumbnail_url: 'https://example.com/thumb-{width}x{height}.jpg',
        viewer_count: 3200,
      }],
    }
    const result = parseTwitchResponse(raw)
    expect(result.isLive).toBe(true)
    expect(result.title).toBe('Poppy Playtime ep3')
    expect(result.gameName).toBe('Poppy Playtime')
    expect(result.thumbnailUrl).toBe('https://example.com/thumb-1280x720.jpg')
    expect(result.viewerCount).toBe(3200)
  })

  it('returns isLive: false when data array is empty', () => {
    const result = parseTwitchResponse({ data: [] })
    expect(result.isLive).toBe(false)
    expect(result.title).toBeNull()
    expect(result.gameName).toBeNull()
  })

  it('handles missing thumbnail_url gracefully', () => {
    const raw = {
      data: [{
        title: 'Stream en cours',
        game_name: 'Minecraft',
        thumbnail_url: null,
        viewer_count: 100,
      }],
    }
    const result = parseTwitchResponse(raw)
    expect(result.isLive).toBe(true)
    expect(result.thumbnailUrl).toBeNull()
  })
})
