#!/usr/bin/env node
/**
 * One-time Spotify authorization for the About page.
 *
 * Usage:
 *   1. Create an app at https://developer.spotify.com/dashboard
 *   2. Add http://127.0.0.1:8888/callback as a redirect URI in the app
 *   3. Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env
 *   4. npm run spotify:auth
 *
 * It opens the Spotify consent page, catches the callback locally and prints
 * the refresh token to paste into .env (SPOTIFY_REFRESH_TOKEN).
 */
import { createServer } from 'node:http';
import { exec } from 'node:child_process';

const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

if (!clientId || !clientSecret) {
  console.error(
    'Missing SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET.\n' +
      'Add them to .env and run: npm run spotify:auth',
  );
  process.exit(1);
}

const redirectUri = 'http://127.0.0.1:8888/callback';
const scopes = [
  'user-read-currently-playing',
  'user-read-recently-played',
  'user-top-read',
  'user-read-playback-state',
];
const state = crypto.randomUUID();

const authorizeUrl = new URL('https://accounts.spotify.com/authorize');
authorizeUrl.searchParams.set('client_id', clientId);
authorizeUrl.searchParams.set('response_type', 'code');
authorizeUrl.searchParams.set('redirect_uri', redirectUri);
authorizeUrl.searchParams.set('scope', scopes.join(' '));
authorizeUrl.searchParams.set('state', state);

const openBrowser = (url) => {
  const command =
    process.platform === 'win32'
      ? `start "" "${url}"`
      : process.platform === 'darwin'
        ? `open "${url}"`
        : `xdg-open "${url}"`;
  exec(command);
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', `http://127.0.0.1:8888`);
  if (url.pathname !== '/callback') {
    response.writeHead(404).end();
    return;
  }

  const error = url.searchParams.get('error');
  const code = url.searchParams.get('code');
  const returnedState = url.searchParams.get('state');

  if (error || !code || returnedState !== state) {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Authorization failed or state mismatch. Check the terminal.');
    console.error(
      `Authorization failed: ${error ?? 'missing code or bad state'}`,
    );
    server.close();
    process.exitCode = 1;
    return;
  }

  const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });

  if (!tokenResponse.ok) {
    const detail = await tokenResponse.text();
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Token exchange failed. Check the terminal.');
    console.error(`Token exchange failed (${tokenResponse.status}): ${detail}`);
    server.close();
    process.exitCode = 1;
    return;
  }

  const tokens = await tokenResponse.json();
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(
    '<h1>Done</h1><p>The refresh token is in your terminal. You can close this tab.</p>',
  );

  console.log('\nAdd this line to .env:\n');
  console.log(`SPOTIFY_REFRESH_TOKEN=${tokens.refresh_token}\n`);
  server.close();
});

server.listen(8888, '127.0.0.1', () => {
  console.log('Opening Spotify authorization…');
  console.log(`If the browser does not open, visit:\n${authorizeUrl}\n`);
  openBrowser(authorizeUrl.toString());
});
