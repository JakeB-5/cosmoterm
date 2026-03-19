import type { IssPosition } from '../types.js';

const ISS_URL = 'https://api.open-notify.org/iss-now.json';

export async function fetchIssPosition(): Promise<IssPosition> {
  const res = await fetch(ISS_URL, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`ISS API error: ${res.status}`);
  const data = await res.json();
  if (!data.iss_position) throw new Error('Invalid ISS API response');
  return {
    latitude: data.iss_position.latitude,
    longitude: data.iss_position.longitude,
    timestamp: data.timestamp,
  };
}
