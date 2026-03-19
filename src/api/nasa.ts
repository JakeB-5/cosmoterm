import type { NasaApod } from '../types.js';

const API_KEY = process.env.NASA_API_KEY ?? 'DEMO_KEY';
const APOD_URL = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

export async function fetchApod(): Promise<NasaApod> {
  const res = await fetch(APOD_URL, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`NASA APOD API error: ${res.status}`);
  const data = await res.json();
  if (!data.title) throw new Error('Invalid NASA APOD response');
  return {
    title: data.title,
    explanation: data.explanation,
    url: data.url,
    hdurl: data.hdurl,
    date: data.date,
    media_type: data.media_type,
    copyright: data.copyright,
  };
}
