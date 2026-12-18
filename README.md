# TENDENCY DANCE — сайт школы танцев

Тёмный редакционный лендинг студии танцев: видео-фон, крупная типографика,
интерактивные направления, расписание, тренеры, цены и форма записи.

## Стек

- React 19 + Vite + TypeScript
- Tailwind CSS 4
- Framer Motion — анимации
- Lucide — иконки

## Локальный запуск

```bash
npm install
npm run dev
```

## Деплой на GitHub Pages

Сайт автоматически деплоится на GitHub Pages при каждом пуше в ветку `main`
(см. `.github/workflows/deploy.yml`).

Чтобы включить хостинг в репозитории:

1. **Settings → Pages → Source: GitHub Actions**
2. Запушить код в `main` — сайт появится по адресу
   `https://<username>.github.io/<repo-name>/`
