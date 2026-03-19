import type { IssPosition } from '../types.js';

const ISS_URL = 'http://api.open-notify.org/iss-now.json';

export async function fetchIssPosition(): Promise<IssPosition> {
  const res = await fetch(ISS_URL);
  if (!res.ok) throw new Error(`ISS API error: ${res.status}`);
  const data = await res.json();
  return {
    latitude: data.iss_position.latitude,
    longitude: data.iss_position.longitude,
    timestamp: data.timestamp,
  };
}
