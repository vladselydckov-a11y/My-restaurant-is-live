# Telegram Resto Mini App Starter v3

Мини-приложение ресторана внутри Telegram: дашборд, live-симулятор заказов, AI-чат, уведомления, роли и база под iiko/CSV/Supabase.

## Что нового в v3

- Вкладка `Заказы`.
- Кнопки `Старт`, `Пауза`, `+ Заказ`, `Сброс`.
- Живая лента тестовых заказов.
- Автоматический рост демо-выручки, заказов и среднего чека.
- Статусы заказов: новый, готовится, выдан.
- Это можно показать клиенту без подключения iiko.

## Деплой на Vercel

1. Создай новый GitHub-репозиторий.
2. Распакуй ZIP.
3. Открой папку проекта.
4. Загрузи в GitHub содержимое папки: `app`, `lib`, `scripts`, `docs`, `package.json`, `README.md`.
5. В Vercel нажми Add New Project.
6. Выбери репозиторий.
7. Application Preset должен быть `Next.js`.
8. Root Directory должен быть `./`.
9. В Environment Variables добавь `BOT_TOKEN`.
10. Нажми Deploy.

## Telegram

После деплоя скопируй ссылку Vercel и поставь её как Web App / Menu Button в Telegram-боте.

## AI

Без OpenAI ключа чат работает в demo-режиме. Для настоящего AI добавь в Vercel:

- `OPENAI_API_KEY`
- `OPENAI_MODEL=gpt-4.1-mini`

## iiko

На первом показе клиенту iiko не нужна. Вкладка `Заказы` имитирует поток заказов.

Потом подключение делается так:

```text
iiko / CSV / API
  ↓
n8n или backend
  ↓
Supabase / PostgreSQL
  ↓
Telegram Mini App
```

Никогда не вставляй логины и ключи iiko во frontend.
