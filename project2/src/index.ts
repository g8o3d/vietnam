import TelegramBot from 'node-telegram-bot-api';
import cron from 'node-cron';
import { getConfig } from './utils/config';
import { NewsService } from './services/newsService';
import { TranslationService } from './services/translationService';

const config = getConfig();
const bot = new TelegramBot(config.telegramToken, { polling: true });
const newsService = new NewsService(config.newsApiKey, config.newsCategory);
const translationService = new TranslationService();

let isPosting = false;

async function postNews() {
  if (isPosting) {
    console.log('Публикация уже в процессе, пропускаем...');
    return;
  }

  isPosting = true;

  try {
    console.log('Получение новостей...');
    const news = await newsService.getTopHeadlines(config.newsCount);

    if (news.length === 0) {
      console.log('Не удалось получить новости');
      return;
    }

    console.log(`Получено ${news.length} новостей`);

    const translatedNews = await translationService.translateBatch(news);

    console.log('Публикация новостей...');

    // Отправляем все новости с минимальной задержкой (100мс между сообщениями)
    for (let i = 0; i < translatedNews.length; i++) {
      const newsItem = translatedNews[i];

      // Минимальная задержка только для предотвращения rate limit Telegram
      if (i > 0) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      const message = formatNewsMessage(newsItem, i + 1);

      try {
        if (newsItem.imageUrl) {
          await bot.sendPhoto(config.channelId, newsItem.imageUrl, {
            caption: message,
            parse_mode: 'HTML',
          });
        } else {
          await bot.sendMessage(config.channelId, message, {
            parse_mode: 'HTML',
            disable_web_page_preview: false,
          });
        }

        console.log(`Новость ${i + 1}/${translatedNews.length} опубликована`);
      } catch (error) {
        console.error(`Ошибка при публикации новости ${i + 1}:`, error);
      }
    }

    console.log('Все новости успешно опубликованы!');
  } catch (error) {
    console.error('Ошибка при публикации новостей:', error);
  } finally {
    isPosting = false;
  }
}

function formatNewsMessage(news: any, index: number): string {
  const date = new Date(news.publishedAt);
  const formattedDate = date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  let message = `<b>📰 Новость #${index}</b>\n\n`;

  // Оригинальный заголовок
  message += `<b>🌍 Оригинал:</b>\n`;
  message += `<b>${news.title}</b>\n\n`;

  if (news.description && news.description.trim() !== '') {
    message += `${news.description}\n\n`;
  }

  // Перевод на русский
  message += `<b>🇷🇺 Перевод:</b>\n`;
  message += `<b>${news.titleRu}</b>\n\n`;

  if (news.descriptionRu && news.descriptionRu.trim() !== '') {
    message += `${news.descriptionRu}\n\n`;
  }

  message += `━━━━━━━━━━━━━━━━\n`;
  message += `<i>📰 Источник: ${news.source}</i>\n`;
  message += `<i>🕐 Опубликовано: ${formattedDate}</i>\n\n`;
  message += `🌐 <a href="${news.url}">Читать полностью</a>`;

  return message;
}

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const welcomeMessage = `
Привет! 👋

Я бот для публикации мировых новостей с переводом на русский язык.

<b>Доступные команды:</b>
/news - Получить последние новости прямо сейчас
/status - Показать статус и настройки бота
/help - Справка по командам

Бот автоматически публикует новости по расписанию.
  `;

  bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'HTML' });
});

bot.onText(/\/news/, async (msg) => {
  const chatId = msg.chat.id;

  try {
    console.log('Команда /news получена от пользователя:', chatId);
    await bot.sendMessage(chatId, '⏳ Получаю актуальные новости...');

    console.log('Запрос новостей...');
    const news = await newsService.getTopHeadlines(config.newsCount);
    console.log(`Получено новостей: ${news.length}`);

    if (news.length === 0) {
      await bot.sendMessage(chatId, '❌ Не удалось получить новости. Попробуйте позже.');
      return;
    }

    console.log('Перевод новостей...');
    const translatedNews = await translationService.translateBatch(news);
    console.log(`Переведено новостей: ${translatedNews.length}`);

    await bot.sendMessage(chatId, `✅ Найдено ${translatedNews.length} новостей!\n\nОтправляю...`);

    // Быстрая отправка с минимальной задержкой
    for (let i = 0; i < translatedNews.length; i++) {
      const newsItem = translatedNews[i];
      console.log(`Отправка новости ${i + 1}/${translatedNews.length}...`);

      // Минимальная задержка 100мс вместо 2000мс
      if (i > 0) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      const message = formatNewsMessage(newsItem, i + 1);
      console.log(`Сообщение для новости ${i + 1}:`, message.substring(0, 100) + '...');

      try {
        if (newsItem.imageUrl) {
          console.log(`Отправка фото для новости ${i + 1}: ${newsItem.imageUrl}`);
          await bot.sendPhoto(chatId, newsItem.imageUrl, {
            caption: message,
            parse_mode: 'HTML',
          });
        } else {
          console.log(`Отправка текста для новости ${i + 1}`);
          await bot.sendMessage(chatId, message, {
            parse_mode: 'HTML',
            disable_web_page_preview: false,
          });
        }
        console.log(`Новость ${i + 1} успешно отправлена`);
      } catch (error) {
        console.error(`Ошибка при отправке новости ${i + 1}:`, error);
        // Пытаемся отправить без фото, если была ошибка
        if (newsItem.imageUrl) {
          try {
            console.log(`Повторная попытка отправки новости ${i + 1} без фото`);
            await bot.sendMessage(chatId, message, {
              parse_mode: 'HTML',
              disable_web_page_preview: false,
            });
            console.log(`Новость ${i + 1} отправлена без фото`);
          } catch (retryError) {
            console.error(`Ошибка при повторной отправке новости ${i + 1}:`, retryError);
          }
        }
      }
    }
    console.log('Все новости обработаны');
  } catch (error) {
    console.error('Ошибка при получении новостей:', error);
    await bot.sendMessage(chatId, '❌ Не удалось получить новости. Попробуйте позже.');
  }
});

bot.onText(/\/status/, (msg) => {
  const chatId = msg.chat.id;
  const statusMessage = `
<b>📊 Статус бота</b>

<b>Конфигурация:</b>
📢 ID канала: ${config.channelId}
📰 Категория новостей: ${config.newsCategory}
🔢 Количество новостей: ${config.newsCount}
⏰ Расписание публикации: ${config.postInterval}
🔑 API ключ: ${config.newsApiKey ? '✅ Настроен' : '❌ Не настроен'}

<b>Статус:</b>
✅ Бот работает
${isPosting ? '🔄 Публикация в процессе' : '💤 Ожидание'}
  `;

  bot.sendMessage(chatId, statusMessage, { parse_mode: 'HTML' });
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  const helpMessage = `
<b>📖 Справка по командам</b>

<b>/start</b> - Начало работы с ботом
<b>/news</b> - Получить актуальные новости прямо сейчас
<b>/status</b> - Показать текущий статус и настройки
<b>/help</b> - Показать эту справку

<b>О боте:</b>
Этот бот автоматически получает мировые новости и переводит их на русский язык.

Новости публикуются автоматически по расписанию: ${config.postInterval}

Каждая новость включает:
📸 Фотографию (если доступна)
📰 Заголовок и описание
🌐 Ссылку на полный текст
🇷🇺 Перевод на русский язык
  `;

  bot.sendMessage(chatId, helpMessage, { parse_mode: 'HTML' });
});

console.log('🤖 Новостной бот запущен!');
console.log(`📰 Категория новостей: ${config.newsCategory}`);
console.log(`🔢 Количество новостей: ${config.newsCount}`);
console.log(`⏰ Расписание публикации: ${config.postInterval}`);
console.log(`📢 ID канала: ${config.channelId}`);
console.log(`🔑 API ключ: ${config.newsApiKey ? 'настроен' : 'не настроен (будут использоваться тестовые данные)'}`);

if (config.postInterval && cron.validate(config.postInterval)) {
  cron.schedule(config.postInterval, () => {
    console.log('Запуск автоматической публикации новостей...');
    postNews();
  });
  console.log('✅ Планировщик настроен');
} else {
  console.log('⚠️  Расписание публикации не настроено или неверно указано');
}

bot.on('polling_error', (error) => {
  console.error('Ошибка Telegram polling:', error);
});
