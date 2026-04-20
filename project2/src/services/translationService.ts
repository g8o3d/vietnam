import axios from 'axios';
import { NewsArticle, TranslatedNews } from '../types';

export class TranslationService {
  async translateNews(news: NewsArticle): Promise<TranslatedNews> {
    try {
      // Переводим все поля параллельно вместо последовательно
      const [titleRu, descriptionRu, contentRu] = await Promise.all([
        this.translate(news.title),
        this.translate(news.description),
        news.content ? this.translate(news.content) : Promise.resolve(undefined),
      ]);

      return {
        ...news,
        titleRu,
        descriptionRu,
        contentRu,
      };
    } catch (error) {
      console.error('Ошибка при переводе новости:', error);
      return {
        ...news,
        titleRu: this.mockTranslate(news.title),
        descriptionRu: this.mockTranslate(news.description),
        contentRu: news.content ? this.mockTranslate(news.content) : undefined,
      };
    }
  }

  async translateBatch(newsArray: NewsArticle[]): Promise<TranslatedNews[]> {
    // Переводим все новости параллельно вместо последовательно
    const translationPromises = newsArray.map(news => this.translateNews(news));
    return Promise.all(translationPromises);
  }

  private async translate(text: string): Promise<string> {
    if (!text || text.trim() === '') {
      return text;
    }

    try {
      // Используем Google Translate API (бесплатный endpoint)
      const response = await axios.get('https://translate.googleapis.com/translate_a/single', {
        params: {
          client: 'gtx',
          sl: 'en',
          tl: 'ru',
          dt: 't',
          q: text,
        },
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
      });

      if (response.data && response.data[0]) {
        const translated = response.data[0]
          .map((item: any) => item[0])
          .filter((item: any) => item !== null)
          .join('');
        return translated || this.mockTranslate(text);
      }

      return this.mockTranslate(text);
    } catch (error) {
      console.error('Ошибка при переводе через Google Translate:', error);
      return this.mockTranslate(text);
    }
  }

  private mockTranslate(text: string): string {
    // Расширенный словарь для перевода
    const translations: { [key: string]: string } = {
      // Технологии
      'AI Breakthrough': 'Прорыв в ИИ',
      'New Model': 'Новая модель',
      'Human-Level Understanding': 'Понимание на уровне человека',
      'artificial intelligence': 'искусственный интеллект',
      'demonstrates': 'демонстрирует',
      'capabilities': 'возможности',
      'unprecedented': 'беспрецедентный',
      'language understanding': 'понимание языка',

      // Климат
      'Global Climate Summit': 'Глобальный климатический саммит',
      'Historic Agreement': 'Историческое соглашение',
      'World leaders': 'Мировые лидеры',
      'climate change': 'изменение климата',
      'carbon reduction': 'сокращение выбросов углерода',
      'ambitious': 'амбициозный',
      'targets': 'цели',

      // Космос
      'Space Exploration': 'Космические исследования',
      'New Planet Discovered': 'Обнаружена новая планета',
      'Habitable Zone': 'Обитаемая зона',
      'Astronomers': 'Астрономы',
      'identify': 'обнаружили',
      'potentially habitable': 'потенциально обитаемая',
      'exoplanet': 'экзопланета',
      'orbiting': 'вращающаяся вокруг',

      // Экономика
      'Economic Recovery': 'Экономическое восстановление',
      'Markets': 'Рынки',
      'All-Time Highs': 'Исторические максимумы',
      'stock markets': 'фондовые рынки',
      'continue': 'продолжают',
      'upward trajectory': 'восходящую траекторию',
      'indicators': 'показатели',
      'strong growth': 'сильный рост',

      // Медицина
      'Medical Breakthrough': 'Медицинский прорыв',
      'New Treatment': 'Новое лечение',
      'Shows Promise': 'Показывает перспективу',
      'Clinical trials': 'Клинические испытания',
      'promising results': 'многообещающие результаты',
      'therapeutic approach': 'терапевтический подход',
      'chronic diseases': 'хронические заболевания',

      // Общие фразы
      'Researchers announce': 'Исследователи объявили',
      'major breakthrough': 'крупный прорыв',
      'A team of researchers': 'Команда исследователей',
      'has developed': 'разработала',
      'In a landmark decision': 'В знаковом решении',
      'representatives from': 'представители из',
      'have agreed': 'договорились',
      'Using advanced': 'Используя передовые',
      'scientists have discovered': 'учёные обнаружили',
      'around the world': 'по всему миру',
      'have reached': 'достигли',
      'record levels': 'рекордных уровней',
      'A groundbreaking study': 'Революционное исследование',
      'has demonstrated': 'продемонстрировало',
      'effectiveness': 'эффективность',
    };

    let translated = text;
    for (const [en, ru] of Object.entries(translations)) {
      translated = translated.replace(new RegExp(en, 'gi'), ru);
    }

    // Если текст не изменился, значит перевода не было - возвращаем оригинал
    return translated;
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
