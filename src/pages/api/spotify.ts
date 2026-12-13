import type { APIRoute } from 'astro';
import { handleSpotifyRequest } from '../../lib/spotify';

// Runs on demand as a Vercel function; the rest of the site stays static.
export const prerender = false;

export const GET: APIRoute = ({ request }) =>
  handleSpotifyRequest(request, process.env);
