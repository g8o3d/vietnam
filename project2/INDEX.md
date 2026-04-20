# 📚 Telegram Trends Bot - Навигация по документации

## 🎯 С чего начать?

### Первый раз здесь?
👉 **[START_HERE.md](./START_HERE.md)** - Начните с этого файла! Пошаговый чек-лист для запуска бота.

### Нужна быстрая справка?
👉 **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Все команды и настройки в одной таблице.

---

## 📖 Полная документация

### 1. Установка и запуск

| Документ | Описание | Когда использовать |
|----------|----------|-------------------|
| **[START_HERE.md](./START_HERE.md)** | Пошаговый чек-лист запуска | Первый запуск бота |
| **[INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)** | Подробная инструкция по установке | Проблемы с установкой |
| **[QUICKSTART.md](./QUICKSTART.md)** | Краткое руководство | Быстрый старт для опытных |

### 2. Настройка Telegram

| Документ | Описание | Когда использовать |
|----------|----------|-------------------|
| **[TELEGRAM_SETUP.md](./TELEGRAM_SETUP.md)** | Создание бота, получение токенов и ID | Настройка Telegram части |

### 3. Общая информация

| Документ | Описание | Когда использовать |
|----------|----------|-------------------|
| **[README.md](./README.md)** | Полное описание проекта | Детальная информация |
| **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** | Быстрая справка | Поиск команды или параметра |

---

## 🛠️ Быстрые действия

### Автоматическая установка (Windows)
Дважды кликните по файлу:
- **`setup.bat`** - Автоматическая проверка и установка

### Ручная установка
```bash
cd "e:\Projects Claude\project2"
npm install
copy .env.example .env
# Отредактируйте .env
npm run dev
```

---

## 📋 Структура проекта

```
project2/
│
├── 📚 Документация
│   ├── START_HERE.md          ← Начните отсюда!
│   ├── QUICK_REFERENCE.md     ← Быстрая справка
│   ├── INSTALLATION_GUIDE.md  ← Подробная установка
│   ├── TELEGRAM_SETUP.md      ← Настройка Telegram
│   ├── QUICKSTART.md          ← Быстрый старт
│   ├── README.md              ← Полное описание
│   └── INDEX.md               ← Этот файл
│
├── 🛠️ Утилиты
│   └── setup.bat              ← Автоматическая установка
│
├── ⚙️ Конфигурация
│   ├── .env.example           ← Шаблон настроек
│   ├── .gitignore             ← Git ignore
│   ├── package.json           ← Зависимости
│   └── tsconfig.json          ← TypeScript config
│
└── 💻 Исходный код
    └── src/
        ├── index.ts                    ← Главный файл бота
        ├── types/
        │   └── index.ts                ← TypeScript типы
        ├── services/
        │   ├── trendsService.ts        ← Получение трендов
        │   └── explanationService.ts   ← Генерация пояснений
        └── utils/
            └── config.ts               ← Конфигурация
```

---

## 🎯 Частые задачи

### Первый запуск
1. Откройте **[START_HERE.md](./START_HERE.md)**
2. Следуйте чек-листу пошагово
3. Запустите бота: `npm run dev`

### Настройка Telegram
1. Откройте **[TELEGRAM_SETUP.md](./TELEGRAM_SETUP.md)**
2. Создайте бота через @BotFather
3. Получите токен и Chat ID
4. Заполните `.env` файл

### Изменить расписание публикаций
1. Откройте **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)**
2. Найдите раздел "Расписание публикаций"
3. Выберите нужный формат
4. Измените `POST_INTERVAL` в `.env`

### Добавить новый регион
1. Откройте `.env`
2. Измените `TRENDS_REGION` на нужный код
3. Перезапустите бота

### Решить проблему
1. Проверьте раздел "Проблемы?" в **[START_HERE.md](./START_HERE.md)**
2. Смотрите "Возможные проблемы" в **[INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)**
3. Используйте таблицу решений в **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)**

---

## 🔍 Поиск информации

| Что ищете | Где найти |
|-----------|-----------|
| Как запустить бота | [START_HERE.md](./START_HERE.md) |
| Команды бота | [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) |
| Как получить токен | [TELEGRAM_SETUP.md](./TELEGRAM_SETUP.md) |
| Настройка расписания | [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) |
| Коды регионов | [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) |
| Решение проблем | [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md) |
| Архитектура проекта | [README.md](./README.md) |
| Кастомизация | [README.md](./README.md) |

---

## 💡 Рекомендованный порядок чтения

### Для новичков:
1. **[START_HERE.md](./START_HERE.md)** - выполните все шаги
2. **[TELEGRAM_SETUP.md](./TELEGRAM_SETUP.md)** - настройте Telegram
3. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - держите под рукой

### Для опытных пользователей:
1. **[QUICKSTART.md](./QUICKSTART.md)** - быстрый старт
2. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - справка
3. **[README.md](./README.md)** - при необходимости

### Для разработчиков:
1. **[README.md](./README.md)** - полное описание
2. Изучите код в `src/`
3. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - команды разработки

---

## 📞 Поддержка

Если что-то не работает:

1. ✅ Проверьте раздел "Проблемы?" в нужном документе
2. ✅ Убедитесь, что выполнили все шаги по порядку
3. ✅ Проверьте логи бота в терминале
4. ✅ Попробуйте перезапустить бота

---

## 🚀 Быстрый старт (самый короткий путь)

Если у вас уже установлен Node.js и вы знакомы с Telegram ботами:

```bash
# Установка
npm install

# Настройка
copy .env.example .env
# Отредактируйте .env (токен + ID)

# Запуск
npm run dev
```

Готово! 🎉

---

**Вернуться:** [README.md](./README.md) | **Начать:** [START_HERE.md](./START_HERE.md) | **Справка:** [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
