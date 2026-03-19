import type { NasaApod } from '../types.js';

const APOD_URL = 'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY';

export async function fetchApod(): Promise<NasaApod> {
  const res = await fetch(APOD_URL);
  if (!res.ok) throw new Error(`NASA APOD API error: ${res.status}`);
  const data = await res.json();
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
