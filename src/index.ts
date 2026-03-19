#!/usr/bin/env node

import { Command } from 'commander';
import ora from 'ora';
import chalk from 'chalk';
import { fetchApod, fetchIssPosition, fetchWeather, fetchNews } from './api/index.js';
import { renderDashboard } from './ui/renderer.js';
import type { DashboardData } from './types.js';

const program = new Command();

program
  .name('cosmoterm')
  .description('Beautiful terminal dashboard showing real-time space and earth data')
  .version('1.0.0')
  .option('-l, --location <city>', 'Weather location (default: auto-detect)')
  .option('-n, --news-count <number>', 'Number of news items to show', '5')
  .option('--no-apod', 'Skip NASA APOD')
  .option('--no-iss', 'Skip ISS tracker')
  .option('--no-weather', 'Skip weather')
  .option('--no-news', 'Skip news')
  .action(async (options) => {
    const spinner = ora({
      text: chalk.cyan('Fetching cosmic data...'),
      spinner: 'earth',
    }).start();

    const data: DashboardData = {
      apod: null,
      iss: null,
      weather: null,
      news: [],
      errors: [],
    };

    const tasks: Promise<void>[] = [];

    if (options.apod !== false) {
      tasks.push(
        fetchApod()
          .then(result => { data.apod = result; })
          .catch(err => { data.errors.push(`NASA APOD: ${err.message}`); }),
      );
    }

    if (options.iss !== false) {
      tasks.push(
        fetchIssPosition()
          .then(result => { data.iss = result; })
          .catch(err => { data.errors.push(`ISS Tracker: ${err.message}`); }),
      );
    }

    if (options.weather !== false) {
      tasks.push(
        fetchWeather(options.location)
          .then(result => { data.weather = result; })
          .catch(err => { data.errors.push(`Weather: ${err.message}`); }),
      );
    }

    if (options.news !== false) {
      tasks.push(
        fetchNews(parseInt(options.newsCount, 10))
          .then(result => { data.news = result; })
          .catch(err => { data.errors.push(`News: ${err.message}`); }),
      );
    }

    await Promise.all(tasks);

    spinner.stop();
    console.clear();
    console.log(renderDashboard(data));
  });

program
  .command('apod')
  .description('Show only NASA Astronomy Picture of the Day')
  .action(async () => {
    const spinner = ora('Fetching NASA APOD...').start();
    try {
      const apod = await fetchApod();
      spinner.stop();
      const data: DashboardData = { apod, iss: null, weather: null, news: [], errors: [] };
      console.log(renderDashboard(data));
    } catch (err) {
      spinner.fail(`Failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  });

program
  .command('iss')
  .description('Show only ISS current position')
  .action(async () => {
    const spinner = ora('Tracking ISS...').start();
    try {
      const iss = await fetchIssPosition();
      spinner.stop();
      const data: DashboardData = { apod: null, iss, weather: null, news: [], errors: [] };
      console.log(renderDashboard(data));
    } catch (err) {
      spinner.fail(`Failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  });

program
  .command('weather [location]')
  .description('Show only weather information')
  .action(async (location?: string) => {
    const spinner = ora('Fetching weather...').start();
    try {
      const weather = await fetchWeather(location);
      spinner.stop();
      const data: DashboardData = { apod: null, iss: null, weather, news: [], errors: [] };
      console.log(renderDashboard(data));
    } catch (err) {
      spinner.fail(`Failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  });

program
  .command('news')
  .description('Show only top news stories')
  .option('-n, --count <number>', 'Number of stories', '5')
  .action(async (options) => {
    const spinner = ora('Fetching news...').start();
    try {
      const news = await fetchNews(parseInt(options.count, 10));
      spinner.stop();
      const data: DashboardData = { apod: null, iss: null, weather: null, news, errors: [] };
      console.log(renderDashboard(data));
    } catch (err) {
      spinner.fail(`Failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  });

program.parse();
