import { parseYoutubeResponse } from '@/lib/youtube'

describe('parseYoutubeResponse', () => {
  it('maps API items to YoutubeVideo shape', () => {
    const raw = {
      items: [{
        id: { videoId: 'abc123' },
        snippet: {
          title: 'Baby in Yellow - Episode 1',
          publishedAt: '2024-10-01T18:00:00Z',
          thumbnails: { high: { url: 'https://i.ytimg.com/vi/abc123/hqdefault.jpg' } },
        },
      }],
    }
    const result = parseYoutubeResponse(raw)
    expect(result).toHaveLength(1)
    expect(result[0]).toEqual({
      id: 'abc123',
      title: 'Baby in Yellow - Episode 1',
      thumbnailUrl: 'https://i.ytimg.com/vi/abc123/hqdefault.jpg',
      publishedAt: '2024-10-01T18:00:00Z',
      url: 'https://www.youtube.com/watch?v=abc123',
    })
  })

  it('returns empty array when items missing', () => {
    expect(parseYoutubeResponse({ items: [] })).toEqual([])
  })
})
