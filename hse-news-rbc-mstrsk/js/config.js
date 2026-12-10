/**
 * Дубликат настроек для удобства правки отдельно от HTML.
 * Приоритет у CONFIG из index.html (если уже объявлен).
 */
if (typeof CONFIG === "undefined") {
  var CONFIG = {
    "newsUrl": "https://hse-xforum-screen-b1g4f2ovc3kv97j09831.website.yandexcloud.net/index.html?mh=1",
    "newsDuration": 60,
    "photoDuration": 30,
    "photos": [
      "./assets/RBC_Mstrsk_poster_2.png"
    ],
    "repeat": true,
    "tickMs": 250,
    "pageReloadHours": 12,
    "photoRetryMs": 5000,
    "startAt": null
  };
}
