export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  source: string;
  content?: string;
}

export interface TranslatedNews extends NewsArticle {
  titleRu: string;
  descriptionRu: string;
  contentRu?: string;
}

export interface BotConfig {
  telegramToken: string;
  channelId: string;
  postInterval: string;
  newsApiKey: string;
  newsCategory: string;
  newsCount: number;
}
