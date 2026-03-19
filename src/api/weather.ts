import type { WeatherData } from '../types.js';

export async function fetchWeather(location = ''): Promise<WeatherData> {
  const url = location
    ? `https://wttr.in/${encodeURIComponent(location)}?format=j1`
    : 'https://wttr.in/?format=j1';

  const res = await fetch(url, {
    headers: { 'User-Agent': 'cosmoterm/1.0' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`);
  const data = await res.json();

  const current = data.current_condition?.[0];
  const area = data.nearest_area?.[0];
  const locationName = area
    ? `${area.areaName?.[0]?.value ?? ''}, ${area.country?.[0]?.value ?? ''}`
    : location || 'Auto-detected';

  return {
    location: locationName,
    current: {
      temp_C: current?.temp_C ?? 'N/A',
      temp_F: current?.temp_F ?? 'N/A',
      humidity: current?.humidity ?? 'N/A',
      weatherDesc: current?.weatherDesc?.[0]?.value ?? 'Unknown',
      windspeedKmph: current?.windspeedKmph ?? 'N/A',
      winddir16Point: current?.winddir16Point ?? '',
      feelsLikeC: current?.FeelsLikeC ?? 'N/A',
      uvIndex: current?.uvIndex ?? 'N/A',
      visibility: current?.visibility ?? 'N/A',
      pressureMB: current?.pressure ?? 'N/A',
    },
  };
}
