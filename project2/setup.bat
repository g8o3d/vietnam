@echo off
chcp 65001 >nul
echo ========================================
echo 🚀 Установка Telegram Trends Bot
echo ========================================
echo.

echo Шаг 1: Проверка Node.js...
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js не установлен!
    echo.
    echo Пожалуйста, установите Node.js:
    echo 1. Откройте https://nodejs.org/
    echo 2. Скачайте и установите LTS версию
    echo 3. Перезапустите этот скрипт
    echo.
    pause
    exit /b 1
)

node --version
echo ✅ Node.js установлен!
echo.

echo Шаг 2: Проверка npm...
npm --version
echo ✅ npm готов к работе!
echo.

echo Шаг 3: Установка зависимостей...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Ошибка при установке зависимостей
    pause
    exit /b 1
)
echo ✅ Зависимости установлены!
echo.

echo Шаг 4: Проверка файла .env...
if not exist .env (
    echo ⚠️  Файл .env не найден. Создаю из шаблона...
    copy .env.example .env >nul
    echo ✅ Файл .env создан!
    echo.
    echo ⚠️  ВАЖНО: Отредактируйте файл .env и укажите:
    echo    - TELEGRAM_BOT_TOKEN (получите у @BotFather)
    echo    - TELEGRAM_CHANNEL_ID (ваш chat ID или @channel)
    echo.
    echo Откройте .env в текстовом редакторе и заполните данные.
    echo.
    notepad .env
) else (
    echo ✅ Файл .env уже существует!
    echo.
)

echo ========================================
echo ✅ Установка завершена!
echo ========================================
echo.
echo Следующие шаги:
echo 1. Убедитесь, что .env файл заполнен правильно
echo 2. Запустите бота командой: npm run dev
echo.
echo Для запуска прямо сейчас нажмите любую клавишу...
pause >nul

echo.
echo 🤖 Запуск бота...
call npm run dev
