/** Shared shapes for the Spotify endpoint and the listening section. */

export type TimeRange = 'short_term' | 'medium_term' | 'long_term';

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: string[];
  album: string;
  image: string | null;
  url: string | null;
}

export interface NowPlaying extends SpotifyTrack {
  isPlaying: boolean;
  progressMs: number;
  durationMs: number;
}

export interface RecentTrack extends SpotifyTrack {
  playedAt: string;
}

export interface SpotifyArtist {
  id: string;
  name: string;
  image: string | null;
  genres: string[];
  url: string | null;
}

export interface GenreCount {
  name: string;
  count: number;
}

export interface AlbumSummary {
  id: string;
  name: string;
  artists: string[];
  image: string | null;
  url: string | null;
  count: number;
}

export interface NowResponse {
  nowPlaying: NowPlaying | null;
  recent: RecentTrack[];
}

export interface TopResponse {
  range: TimeRange;
  tracks: SpotifyTrack[];
  artists: SpotifyArtist[];
  albums: AlbumSummary[];
  /** Empty while Spotify does not expose artist genres; kept for other sources. */
  genres: GenreCount[];
}

export interface ApiError {
  error:
    'method_not_allowed' | 'unknown_view' | 'not_configured' | 'upstream_error';
}
