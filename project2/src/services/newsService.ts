import NewsAPI from 'newsapi';
import { NewsArticle } from '../types';

export class NewsService {
  private newsapi: any;
  private category: string;
  private apiKey: string;

  constructor(apiKey: string, category: string = 'general') {
    this.apiKey = apiKey;
    this.category = category;
    if (apiKey && apiKey.trim() !== '') {
      this.newsapi = new NewsAPI(apiKey);
    }
  }

  async getTopHeadlines(count: number = 5): Promise<NewsArticle[]> {
    if (!this.apiKey || this.apiKey.trim() === '') {
      console.log('⚠️ News API ключ не настроен, использую тестовые новости');
      console.log('💡 Получите бесплатный ключ на https://newsapi.org/register');
      return this.getMockNews(count);
    }

    try {
      console.log('📡 Запрос топовых новостей из News API...');
      const response = await this.newsapi.v2.topHeadlines({
        language: 'en',
        pageSize: count,
        sortBy: 'popularity', // Сортировка по популярности
      });

      if (response.status === 'ok' && response.articles) {
        console.log(`✅ Получено ${response.articles.length} новостей из API`);
        const articles = response.articles
          .filter((article: any) => article.title && article.description) // Фильтруем статьи без заголовка или описания
          .map((article: any) => ({
            title: article.title,
            description: article.description || '',
            url: article.url,
            imageUrl: article.urlToImage || undefined, // Используем картинку из новости
            publishedAt: article.publishedAt,
            source: article.source?.name || 'Unknown',
            content: article.content,
          }));

        console.log(`📸 Новостей с изображениями: ${articles.filter((a: any) => a.imageUrl).length}`);
        return articles;
      }

      console.log('⚠️ Некорректный ответ от API, использую тестовые новости');
      return this.getMockNews(count);
    } catch (error: any) {
      console.error('❌ Ошибка при получении новостей:', error.message);
      if (error.code === 'apiKeyInvalid') {
        console.log('💡 API ключ недействителен. Проверьте ключ на https://newsapi.org/');
      }
      return this.getMockNews(count);
    }
  }

  async getNewsByCategory(category: string, count: number = 5): Promise<NewsArticle[]> {
    if (!this.apiKey || this.apiKey.trim() === '') {
      console.log('News API ключ не настроен, использую тестовые новости');
      return this.getMockNews(count);
    }

    try {
      const response = await this.newsapi.v2.topHeadlines({
        category: category,
        language: 'en',
        pageSize: count,
      });

      if (response.status === 'ok' && response.articles) {
        return response.articles.map((article: any) => ({
          title: article.title,
          description: article.description || '',
          url: article.url,
          imageUrl: article.urlToImage,
          publishedAt: article.publishedAt,
          source: article.source?.name || 'Unknown',
          content: article.content,
        }));
      }

      return this.getMockNews(count);
    } catch (error) {
      console.error('Ошибка при получении новостей по категории:', error);
      return this.getMockNews(count);
    }
  }

  private getMockNews(count: number): NewsArticle[] {
    const now = new Date();
    const mockNews = [
      {
        title: 'President-Elect Trump Announces Cabinet Picks Ahead of January Inauguration',
        description: 'Donald Trump, set to be inaugurated on January 20, 2025, reveals key administration appointments including Secretary of State and Defense positions.',
        url: 'https://www.cnn.com/politics',
        imageUrl: 'https://images.unsplash.com/photo-1579110245959-4e56a3c4d06e?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        source: 'CNN Politics',
        content: 'President-elect Donald Trump announced several key cabinet positions today as he prepares for his return to the White House...',
      },
      {
        title: 'AI Revolution Continues: ChatGPT Reaches 200 Million Weekly Users',
        description: 'OpenAI reports unprecedented growth in AI adoption as businesses and individuals embrace generative AI technology across industries.',
        url: 'https://techcrunch.com/ai',
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
        source: 'TechCrunch',
        content: 'The rapid adoption of AI tools continues to transform industries worldwide, with OpenAI leading the charge...',
      },
      {
        title: 'COP29 Climate Summit: Major Economies Pledge Net-Zero by 2040',
        description: 'World leaders at Dubai climate conference commit to accelerated emissions reductions and renewable energy investments.',
        url: 'https://www.bbc.com/climate',
        imageUrl: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b0?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
        source: 'BBC News',
        content: 'In a historic agreement, representatives from 195 countries have committed to aggressive climate action...',
      },
      {
        title: 'SpaceX Starship Completes First Orbital Refueling Test',
        description: 'NASA and SpaceX achieve critical milestone for Artemis moon missions with successful demonstration of in-orbit fuel transfer technology.',
        url: 'https://www.nasa.gov/news',
        imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 6 * 60 * 60 * 1000).toISOString(),
        source: 'NASA',
        content: 'This breakthrough brings humanity one step closer to establishing a permanent presence on the Moon...',
      },
      {
        title: 'Global Markets Rally as Tech Stocks Drive S&P 500 to New Heights',
        description: 'Strong earnings from tech giants and positive economic indicators push major indices to record levels as investors show renewed confidence.',
        url: 'https://www.bloomberg.com/markets',
        imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString(),
        source: 'Bloomberg',
        content: 'Wall Street celebrated another milestone as the S&P 500 crossed 5,000 points for the first time...',
      },
      {
        title: 'Revolutionary mRNA Cancer Vaccine Shows 95% Success in Phase 3 Trials',
        description: 'Moderna and Merck announce groundbreaking results for personalized melanoma treatment, marking new era in cancer immunotherapy.',
        url: 'https://www.reuters.com/health',
        imageUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 10 * 60 * 60 * 1000).toISOString(),
        source: 'Reuters Health',
        content: 'Medical breakthrough brings hope to millions as personalized cancer vaccines demonstrate unprecedented efficacy...',
      },
      {
        title: 'Meta Launches Advanced AR Glasses with Real-Time Translation',
        description: 'Meta unveils next-generation augmented reality glasses featuring instant language translation and AI-powered visual assistance.',
        url: 'https://www.theverge.com/tech',
        imageUrl: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
        source: 'The Verge',
        content: 'The new AR glasses represent a significant leap forward in wearable technology and human-computer interaction...',
      },
      {
        title: 'Global Inflation Cools to 3-Year Low as Central Banks Signal Rate Cuts',
        description: 'Federal Reserve and European Central Bank indicate potential interest rate reductions as inflation pressures ease worldwide.',
        url: 'https://www.ft.com/economics',
        imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&h=600&fit=crop',
        publishedAt: new Date(now.getTime() - 14 * 60 * 60 * 1000).toISOString(),
        source: 'Financial Times',
        content: 'Economic indicators suggest the aggressive monetary tightening cycle may be coming to an end...',
      },
    ];

    return mockNews.slice(0, count);
  }
}
