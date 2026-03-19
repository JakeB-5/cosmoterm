import chalk from 'chalk';
import boxen from 'boxen';
import Table from 'cli-table3';
import type { DashboardData } from '../types.js';

const DIVIDER = chalk.gray('─'.repeat(60));

function renderApod(data: DashboardData['apod']): string {
  if (!data) return boxen(chalk.red('Failed to load NASA APOD'), { title: '🔭 NASA APOD', padding: 1, borderColor: 'red' });

  const lines = [
    chalk.bold.cyan(data.title),
    chalk.gray(`Date: ${data.date}`),
    data.copyright ? chalk.gray(`© ${data.copyright}`) : '',
    '',
    chalk.white(data.explanation.length > 200 ? data.explanation.slice(0, 200) + '...' : data.explanation),
    '',
    chalk.blue.underline(data.url),
  ].filter(Boolean);

  return boxen(lines.join('\n'), {
    title: '🔭 NASA Astronomy Picture of the Day',
    padding: 1,
    borderColor: 'cyan',
    borderStyle: 'round',
    width: 70,
  });
}

function renderIss(data: DashboardData['iss']): string {
  if (!data) return boxen(chalk.red('Failed to load ISS position'), { title: '🛸 ISS Tracker', padding: 1, borderColor: 'red' });

  const time = new Date(data.timestamp * 1000).toLocaleTimeString();
  const lines = [
    `${chalk.bold('Latitude:')}  ${chalk.green(data.latitude)}°`,
    `${chalk.bold('Longitude:')} ${chalk.green(data.longitude)}°`,
    `${chalk.bold('Updated:')}   ${chalk.gray(time)}`,
    '',
    chalk.dim(`Track live: https://spotthestation.nasa.gov/`),
  ];

  return boxen(lines.join('\n'), {
    title: '🛸 International Space Station',
    padding: 1,
    borderColor: 'green',
    borderStyle: 'round',
    width: 40,
  });
}

function renderWeather(data: DashboardData['weather']): string {
  if (!data) return boxen(chalk.red('Failed to load weather'), { title: '🌤 Weather', padding: 1, borderColor: 'red' });

  const c = data.current;
  const table = new Table({ style: { head: [], border: [] }, chars: { mid: '', 'left-mid': '', 'mid-mid': '', 'right-mid': '' } });
  table.push(
    [chalk.bold('Location'), chalk.yellow(data.location)],
    [chalk.bold('Condition'), c.weatherDesc],
    [chalk.bold('Temp'), `${chalk.bold.white(c.temp_C)}°C / ${c.temp_F}°F (feels ${c.feelsLikeC}°C)`],
    [chalk.bold('Humidity'), `${c.humidity}%`],
    [chalk.bold('Wind'), `${c.windspeedKmph} km/h ${c.winddir16Point}`],
    [chalk.bold('UV Index'), c.uvIndex],
    [chalk.bold('Visibility'), `${c.visibility} km`],
    [chalk.bold('Pressure'), `${c.pressureMB} hPa`],
  );

  return boxen(table.toString(), {
    title: '🌤 Current Weather',
    padding: 1,
    borderColor: 'yellow',
    borderStyle: 'round',
  });
}

function renderNews(items: DashboardData['news']): string {
  if (items.length === 0) return boxen(chalk.red('Failed to load news'), { title: '📰 News', padding: 1, borderColor: 'red' });

  const lines = items.map((item, i) =>
    `${chalk.bold.white(`${i + 1}.`)} ${chalk.white(item.title)}\n   ${chalk.blue.underline(item.link)}`
  );

  return boxen(lines.join('\n\n'), {
    title: '📰 Top Hacker News Stories',
    padding: 1,
    borderColor: 'magenta',
    borderStyle: 'round',
    width: 70,
  });
}

function renderErrors(errors: string[]): string {
  if (errors.length === 0) return '';
  return boxen(
    errors.map(e => chalk.red(`• ${e}`)).join('\n'),
    { title: '⚠️ Warnings', padding: 1, borderColor: 'red', borderStyle: 'round' },
  );
}

export function renderDashboard(data: DashboardData): string {
  const header = chalk.bold.hex('#FF6B6B')(`
   ██████╗ ██████╗ ███████╗███╗   ███╗ ██████╗ ████████╗███████╗██████╗ ███╗   ███╗
  ██╔════╝██╔═══██╗██╔════╝████╗ ████║██╔═══██╗╚══██╔══╝██╔════╝██╔══██╗████╗ ████║
  ██║     ██║   ██║███████╗██╔████╔██║██║   ██║   ██║   █████╗  ██████╔╝██╔████╔██║
  ██║     ██║   ██║╚════██║██║╚██╔╝██║██║   ██║   ██║   ██╔══╝  ██╔══██╗██║╚██╔╝██║
  ╚██████╗╚██████╔╝███████║██║ ╚═╝ ██║╚██████╔╝   ██║   ███████╗██║  ██║██║ ╚═╝ ██║
   ╚═════╝ ╚═════╝ ╚══════╝╚═╝     ╚═╝ ╚═════╝    ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝
  `);

  const subtitle = chalk.gray.italic('  Real-time space & earth data in your terminal\n');

  const sections: string[] = [header, subtitle, DIVIDER];

  if (data.apod) sections.push(renderApod(data.apod), '');
  if (data.iss) sections.push(renderIss(data.iss), '');
  if (data.weather) sections.push(renderWeather(data.weather), '');
  if (data.news.length > 0) sections.push(renderNews(data.news), '');
  if (data.errors.length > 0) sections.push(renderErrors(data.errors));

  sections.push(DIVIDER, chalk.gray(`  cosmoterm v1.0.0 • ${new Date().toLocaleString()}`));

  return sections.join('\n');
}
