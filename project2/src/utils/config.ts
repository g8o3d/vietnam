import dotenv from 'dotenv';
import { BotConfig } from '../types';

dotenv.config();

export function getConfig(): BotConfig {
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const channelId = process.env.TELEGRAM_CHANNEL_ID;
  const newsApiKey = process.env.NEWS_API_KEY || '';

  if (!telegramToken) {
    throw new Error('TELEGRAM_BOT_TOKEN не указан в .env файле');
  }

  if (!channelId) {
    throw new Error('TELEGRAM_CHANNEL_ID не указан в .env файле');
  }

  return {
    telegramToken,
    channelId,
    newsApiKey,
    postInterval: process.env.POST_INTERVAL || '0 9,15,21 * * *',
    newsCategory: process.env.NEWS_CATEGORY || 'general',
    newsCount: parseInt(process.env.NEWS_COUNT || '5', 10),
  };
}
