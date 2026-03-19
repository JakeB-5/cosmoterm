export interface NasaApod {
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  date: string;
  media_type: string;
  copyright?: string;
}

export interface IssPosition {
  latitude: string;
  longitude: string;
  timestamp: number;
}

export interface WeatherCurrent {
  temp_C: string;
  temp_F: string;
  humidity: string;
  weatherDesc: string;
  windspeedKmph: string;
  winddir16Point: string;
  feelsLikeC: string;
  uvIndex: string;
  visibility: string;
  pressureMB: string;
}

export interface WeatherData {
  location: string;
  current: WeatherCurrent;
}

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  pubDate?: string;
}

export interface DashboardData {
  apod: NasaApod | null;
  iss: IssPosition | null;
  weather: WeatherData | null;
  news: NewsItem[];
  errors: string[];
}
