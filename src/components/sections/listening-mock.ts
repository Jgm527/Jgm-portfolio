/**
 * Dev-only mock data for the listening section.
 *
 * Used when /api/spotify is not available locally (no serverless function in
 * the Astro dev server, or no Spotify credentials). The section shows a MOCK
 * badge whenever this data is displayed, and none of it ships to production.
 */
import type { NowResponse, TimeRange, TopResponse } from '../../types/spotify';

const track = (name: string, artist: string, album: string) => ({
  id: name.toLowerCase().replace(/\s+/g, '-'),
  name,
  artists: [artist],
  album,
  image: null,
  url: null,
});

const minutesAgo = (minutes: number): string =>
  new Date(Date.now() - minutes * 60_000).toISOString();

const recent = [
  { ...track('Half Light', 'Meridian', 'Northbound'), playedAt: minutesAgo(9) },
  {
    ...track('Paper Harbor', 'Low Season', 'Slow Weather'),
    playedAt: minutesAgo(24),
  },
  {
    ...track('UV', 'Silver Coast', 'Tidal'),
    playedAt: minutesAgo(47),
  },
  {
    ...track('Glass Antenna', 'Vanta', 'Signal Loss'),
    playedAt: minutesAgo(71),
  },
  {
    ...track('Night Ferry', 'Hollow Pines', 'Harbour'),
    playedAt: minutesAgo(96),
  },
  {
    ...track('Static Bloom', 'Paper Harbour', 'Bloom'),
    playedAt: minutesAgo(130),
  },
];

export const mockNow: NowResponse = {
  nowPlaying: {
    ...track('Half Light', 'Meridian', 'Northbound'),
    isPlaying: true,
    progressMs: 62_000,
    durationMs: 214_000,
  },
  recent,
};

const artists = [
  { id: 'meridian', name: 'Meridian', genres: ['post-hardcore', 'emo'] },
  {
    id: 'silver-coast',
    name: 'Silver Coast',
    genres: ['shoegaze', 'dream pop'],
  },
  {
    id: 'low-season',
    name: 'Low Season',
    genres: ['post-hardcore', 'math rock'],
  },
  { id: 'vanta', name: 'Vanta', genres: ['metalcore', 'djent'] },
  { id: 'hollow-pines', name: 'Hollow Pines', genres: ['indie rock', 'emo'] },
  {
    id: 'paper-harbour',
    name: 'Paper Harbour',
    genres: ['indie pop', 'dream pop'],
  },
  { id: 'night-ferry', name: 'Night Ferry', genres: ['shoegaze'] },
  {
    id: 'glass-antenna',
    name: 'Glass Antenna',
    genres: ['math rock', 'post-rock'],
  },
];

const trackNames = [
  'Half Light',
  'Paper Harbor',
  'UV',
  'Glass Antenna',
  'Night Ferry',
  'Static Bloom',
  'Low Tide',
  'Northbound',
  'Signal Loss',
  'Harbour',
];

const albumNames = ['Northbound', 'Slow Weather', 'Tidal'];

export function mockTop(range: TimeRange): TopResponse {
  const depth = range === 'short_term' ? 6 : range === 'medium_term' ? 8 : 10;

  const tracks = trackNames.slice(0, depth).map((name, index) => ({
    ...track(
      name,
      artists[index % artists.length].name,
      albumNames[index % albumNames.length],
    ),
  }));

  const albumCounts = new Map<string, { artists: string[]; count: number }>();
  for (const item of tracks) {
    const existing = albumCounts.get(item.album);
    if (existing) existing.count += 1;
    else albumCounts.set(item.album, { artists: item.artists, count: 1 });
  }
  const albums = [...albumCounts.entries()]
    .map(([name, info]) => ({
      id: name,
      name,
      artists: info.artists,
      image: null,
      url: null,
      count: info.count,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const topArtists = artists.slice(0, depth).map((artist) => ({
    ...artist,
    image: null,
    url: null,
  }));

  const genreCounts = new Map<string, number>();
  for (const artist of topArtists) {
    for (const genre of artist.genres) {
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
    }
  }
  const genres = [...genreCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return { range, tracks, artists: topArtists, albums, genres };
}
