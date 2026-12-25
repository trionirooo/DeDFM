# DeDFM Radio

Адаптивный демо-проект онлайн-радио DeDFM на Next.js App Router.

## Запуск
```bash
npm install
npm run dev
```
Откройте http://localhost:3000.

## Что реализовано
- Четыре маршрута: `/`, `/new`, `/podcasts`, `/favorites`.
- Route Handlers API и отдельная база `data/db.json`.
- Порционная загрузка истории эфира и новинок; каналы как фильтр.
- Ленивое получение выпусков подкастов при раскрытии шоу.
- 401 для избранного без demo cookie; вход в демо-режим кнопкой.
- Глобальный плеер, сохраняемая громкость, cookie-баннер.
- Skeleton, retry, empty state, адаптивные брейкпоинты 360/768/1200.

## API
- `GET /api/tracks?page=1&limit=15&channel=all`
- `GET /api/channels`
- `GET /api/new?page=1&limit=12&channel=all`
- `GET /api/podcasts`
- `GET /api/podcasts/:id/episodes`
- `GET /api/favorites` (401 без cookie)
- `POST /api/favorites` и `DELETE /api/favorites/:id`
- `POST|DELETE /api/auth`

## Примечание о плеере
В проекте подключён демонстрационный аудиопоток SoundHelix. Для production замените URL в `components/PlayerContext.tsx` на лицензированный поток DeDFM. Авторизация и изменения избранного — мок-сессия; изменения мок-данных не персистируются на сервере.
