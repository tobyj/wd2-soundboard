
const CACHE_NAME = 'wd2-soundboard-v1';
const ASSETS_TO_CACHE = [
  '/',
  'index.html',
  'manifest.json',
  'loader.png',
  'watch-dogs-2.svg',
//   'WD2_Boot_Up.mp3',
//   'WD2_DedSec_Announcement.mp3',
//   'WD2_Gained_Followers.mp3',
//   'WD2_Mission_Complete.mp3',
//   'WD2_Start_Mission.mp3',
//   'WD2_Warning.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
