# HSE news + RBC Mstrsk poster

Полноэкранный веб-плеер для трансляции на телевизорах Media Hub.

## Target совместимости

| Платформа | Уровень | Статус (2026-05-10) |
| --- | --- | --- |
| Android Edge WebView | **A** (shell) / **не A** (новостной кадр) | Shell как у temporary-news-page (baseline A). Новостной слой — nested `iframe` на Yandex Cloud screen → на слабых телеках парка **не гарантирован**. |
| LG webOS 1.4 | — | Не target. |

Канон прогона: [android-apk/web-page-compatibility.md](https://github.com/zagoguleolog/media_hub/blob/main/docs/features/android-apk/web-page-compatibility.md) (ссылка также в корневом [README](../README.md)).

## Цикл (90 секунд)

1. Новости (`?mh=1`) — 60 с  
2. Постер `RBC_Mstrsk_poster_2.png` — 30 с  

Затем повтор. Новостной `iframe` один и не пересоздаётся — только скрывается/показывается.

Постер: 222 KB · `image/png` · SHA-256 `652963f57b1d6d055ab898f97357aad805b4d145559410f62592c5d4519df9c0`.

## URL

После публикации на GitHub Pages:

`https://zagoguleolog.github.io/public_pages/hse-news-rbc-mstrsk/`

Синхронизация телевизоров:

`...?startAt=1730833200000`

Отладка фаз:

`...?debug=1`

## Настройки

JSON-конфиг в начале `index.html` (`var CONFIG = { ... }`).
Дубликат — `js/config.js`.

## Назначение через Media Hub

Назначить этот URL как обычный веб-контент на нужные телевизоры. APK и штатные плейлисты не трогать.
