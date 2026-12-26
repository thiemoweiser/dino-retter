const CACHE_NAME = "dino-retter-v1";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./audio/m-klo-prompt.mp3",
  "./audio/m-klo-alert.mp3",
  "./audio/m-klo-done.mp3",
  "./audio/m-umziehen-prompt.mp3",
  "./audio/m-umziehen-alert.mp3",
  "./audio/m-umziehen-done.mp3",
  "./audio/m-fruehstueck-prompt.mp3",
  "./audio/m-fruehstueck-alert.mp3",
  "./audio/m-fruehstueck-done.mp3",
  "./audio/m-zaehne-prompt.mp3",
  "./audio/m-zaehne-alert.mp3",
  "./audio/m-zaehne-done.mp3",
  "./audio/m-haare-prompt.mp3",
  "./audio/m-haare-alert.mp3",
  "./audio/m-haare-done.mp3",
  "./audio/m-kita-prompt.mp3",
  "./audio/m-kita-alert.mp3",
  "./audio/m-kita-done.mp3",
  "./audio/e-klo-prompt.mp3",
  "./audio/e-klo-alert.mp3",
  "./audio/e-klo-done.mp3",
  "./audio/e-schlafanzug-prompt.mp3",
  "./audio/e-schlafanzug-alert.mp3",
  "./audio/e-schlafanzug-done.mp3",
  "./audio/e-zaehne-prompt.mp3",
  "./audio/e-zaehne-alert.mp3",
  "./audio/e-zaehne-done.mp3",
  "./audio/brush-start.mp3",
  "./audio/brush-half.mp3",
  "./audio/morning-finale.mp3",
  "./audio/evening-finale.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      });
    })
  );
});
