# Мухамедали — разработчик

Сайт-портфолио fullstack-разработчика из Семея. Три языка (қазақша, русский, English), чат в первом экране.

Статический сайт без сборки: `index.html` + `main.js`. Публикуется через GitHub Pages из ветки `main`.

## Локальный запуск

```sh
python3 -m http.server 8000
# открыть http://localhost:8000
```

## Где что менять

- Тексты на всех языках: объект `T` в `main.js` (`ru`, `kk`, `en`).
- Стили: блоки `<style>` в `index.html` рядом с каждой секцией.

## Форма заявки

Форма в разделе «Написать» отправляет JSON `{name, contact, message, lang, page}` на адрес из атрибута `data-endpoint` у `<form id="leadForm">`.

Пока адрес пустой, форма копирует текст заявки и открывает Telegram.

Чтобы заявки приходили в Telegram:

1. Создайте бота у @BotFather и получите токен.
2. Создайте Cloudflare Worker (бесплатно) с кодом из `worker/telegram-form.js`.
3. В настройках Worker добавьте переменные `BOT_TOKEN`, `CHAT_ID`, `ALLOWED_ORIGIN`.
4. Вставьте адрес Worker в `data-endpoint`.

Подойдёт и Formspree: укажите его адрес формы в `data-endpoint`.

## SEO

Адрес сайта `https://iamkokonai.github.io/portfolio/` прописан в `index.html` (canonical, Open Graph, JSON-LD), `robots.txt` и `sitemap.xml`. При переезде на свой домен замените его везде.
