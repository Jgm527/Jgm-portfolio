import type {
  AlbumSummary,
  GenreCount,
  NowPlaying,
  NowResponse,
  RecentTrack,
  SpotifyArtist,
  SpotifyTrack,
  TimeRange,
  TopResponse,
} from '../types/spotify';

/**
 * Server-side Spotify access for the listening section.
 *
 * Runs in a serverless function (or in the Astro dev server): it holds the
 * refresh token, trades it for an access token and shapes the responses the
 * page consumes. Nothing here ever reaches the browser.
 */
export interface SpotifyEnv {
  SPOTIFY_CLIENT_ID?: string;
  SPOTIFY_CLIENT_SECRET?: string;
  SPOTIFY_REFRESH_TOKEN?: string;
}

export class SpotifyNotConfiguredError extends Error {
  constructor() {
    super('Spotify environment variables are missing');
    this.name = 'SpotifyNotConfiguredError';
  }
}

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const API_URL = 'https://api.spotify.com/v1';

/** Access token cache: survives between requests in the same function instance. */
let tokenCache: { value: string; expiresAt: number } | null = null;

async function getAccessToken(env: SpotifyEnv): Promise<string> {
  const clientId = env.SPOTIFY_CLIENT_ID;
  const clientSecret = env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = env.SPOTIFY_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) {
    throw new SpotifyNotConfiguredError();
  }

  if (tokenCache && Date.now() < tokenCache.expiresAt - 30_000) {
    return tokenCache.value;
  }

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  if (!response.ok) {
    throw new Error(`Spotify token request failed (${response.status})`);
  }

  const data = (await response.json()) as {
    access_token: string;
    expires_in: number;
  };
  tokenCache = {
    value: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  return tokenCache.value;
}

async function spotifyGet<T>(
  env: SpotifyEnv,
  path: string,
  tolerate: readonly number[] = [],
): Promise<T | null> {
  const token = await getAccessToken(env);
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  // 204: the endpoint has nothing to say (for example, nothing playing).
  // Tolerated statuses behave the same way (see the currently-playing call).
  if (response.status === 204 || tolerate.includes(response.status)) {
    return null;
  }
  if (response.status === 401) {
    tokenCache = null;
    throw new Error('Spotify rejected the access token');
  }
  if (!response.ok) {
    throw new Error(`Spotify API request failed (${response.status})`);
  }
  return (await response.json()) as T;
}

interface RawImage {
  url: string;
  width: number | null;
  height: number | null;
}

interface RawTrack {
  id: string;
  name: string;
  duration_ms: number;
  artists: { name: string }[];
  album: {
    id?: string;
    name: string;
    images: RawImage[];
    external_urls?: { spotify?: string };
  };
  external_urls?: { spotify?: string };
}

interface RawCurrentlyPlaying {
  is_playing: boolean;
  progress_ms: number | null;
  item: RawTrack | null;
}

interface RawRecentlyPlayed {
  items: { track: RawTrack; played_at: string }[];
}

interface RawArtist {
  id: string;
  name: string;
  images: RawImage[];
  genres?: string[];
  external_urls?: { spotify?: string };
}

interface RawPaging<T> {
  items: T[];
}

/** Spotify returns images widest first; pick one that suits the slot. */
function pickImage(
  images: RawImage[] | undefined,
  size: 'small' | 'medium',
): string | null {
  if (!images || images.length === 0) return null;
  const index =
    size === 'small' ? images.length - 1 : Math.min(1, images.length - 1);
  return images[index]?.url ?? null;
}

function mapTrack(track: RawTrack): SpotifyTrack {
  return {
    id: track.id,
    name: track.name,
    artists: track.artists.map((artist) => artist.name),
    album: track.album.name,
    image: pickImage(track.album.images, 'small'),
    url: track.external_urls?.spotify ?? null,
  };
}

function countGenres(artists: SpotifyArtist[]): GenreCount[] {
  const counts = new Map<string, number>();
  for (const artist of artists) {
    for (const genre of artist.genres) {
      counts.set(genre, (counts.get(genre) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 8);
}

/** Groups the top tracks by album: how many of your top tracks share each one. */
function topAlbums(tracks: RawTrack[]): AlbumSummary[] {
  const albums = new Map<string, AlbumSummary>();
  for (const track of tracks) {
    const key = track.album.id ?? track.album.name;
    const existing = albums.get(key);
    if (existing) {
      existing.count += 1;
      continue;
    }
    albums.set(key, {
      id: key,
      name: track.album.name,
      artists: track.artists.map((artist) => artist.name),
      image: pickImage(track.album.images, 'small'),
      url: track.album.external_urls?.spotify ?? null,
      count: 1,
    });
  }
  return [...albums.values()]
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, 8);
}

export async function getNow(env: SpotifyEnv): Promise<NowResponse> {
  const [current, recent] = await Promise.all([
    // Spotify answers 503 here when there is no active device: that is
    // "nothing playing", not a failure.
    spotifyGet<RawCurrentlyPlaying>(env, '/me/player/currently-playing', [503]),
    spotifyGet<RawRecentlyPlayed>(env, '/me/player/recently-played?limit=8'),
  ]);

  const nowPlaying: NowPlaying | null = current?.item
    ? {
        ...mapTrack(current.item),
        // The now playing art is the largest image on the page: use 300px.
        image: pickImage(current.item.album.images, 'medium'),
        isPlaying: current.is_playing,
        progressMs: current.progress_ms ?? 0,
        durationMs: current.item.duration_ms,
      }
    : null;

  const recentTracks: RecentTrack[] = (recent?.items ?? []).map((entry) => ({
    ...mapTrack(entry.track),
    playedAt: entry.played_at,
  }));

  return { nowPlaying, recent: recentTracks };
}

export async function getTop(
  env: SpotifyEnv,
  range: TimeRange,
): Promise<TopResponse> {
  const [tracks, artists] = await Promise.all([
    spotifyGet<RawPaging<RawTrack>>(
      env,
      `/me/top/tracks?time_range=${range}&limit=10`,
    ),
    spotifyGet<RawPaging<RawArtist>>(
      env,
      `/me/top/artists?time_range=${range}&limit=10`,
    ),
  ]);

  const topArtists: SpotifyArtist[] = (artists?.items ?? []).map((artist) => ({
    id: artist.id,
    name: artist.name,
    image: pickImage(artist.images, 'small'),
    // Some artists come back without a genres field.
    genres: artist.genres ?? [],
    url: artist.external_urls?.spotify ?? null,
  }));

  const rawTracks = tracks?.items ?? [];

  return {
    range,
    tracks: rawTracks.map(mapTrack),
    artists: topArtists,
    albums: topAlbums(rawTracks),
    genres: countGenres(topArtists),
  };
}

const TIME_RANGES: readonly TimeRange[] = [
  'short_term',
  'medium_term',
  'long_term',
];

function isTimeRange(value: string | null): value is TimeRange {
  return value !== null && (TIME_RANGES as readonly string[]).includes(value);
}

function json(
  data: unknown,
  status = 200,
  cacheControl = 'no-store',
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });
}

/**
 * HTTP entry point shared by the serverless wrappers:
 *   GET /api/spotify?view=now
 *   GET /api/spotify?view=top&range=short_term|medium_term|long_term
 */
export async function handleSpotifyRequest(
  request: Request,
  env: SpotifyEnv,
): Promise<Response> {
  if (request.method !== 'GET') {
    return json({ error: 'method_not_allowed' }, 405);
  }

  const url = new URL(request.url);
  const view = url.searchParams.get('view') ?? 'now';

  try {
    if (view === 'top') {
      const rangeParam = url.searchParams.get('range');
      const range = isTimeRange(rangeParam) ? rangeParam : 'short_term';
      return json(
        await getTop(env, range),
        200,
        'public, s-maxage=300, stale-while-revalidate=60',
      );
    }
    if (view !== 'now') {
      return json({ error: 'unknown_view' }, 400);
    }
    return json(
      await getNow(env),
      200,
      'public, s-maxage=45, stale-while-revalidate=30',
    );
  } catch (error) {
    if (error instanceof SpotifyNotConfiguredError) {
      return json({ error: 'not_configured' }, 503);
    }
    console.error('[spotify]', error);
    return json({ error: 'upstream_error' }, 502);
  }
}
