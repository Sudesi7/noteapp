const CACHE_NAME = 'smart-notes-shell-v1'
const ASSETS = [
  '/',
  '/index.html',
  '/src/main.jsx',
  '/src/index.css'
]

// install
self.addEventListener('install', (ev) => {
  ev.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  )
  self.skipWaiting()
})

// activate
self.addEventListener('activate', () => {
  clients.claim()
})

// fetch
self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET') return
  ev.respondWith(
    caches.match(ev.request).then(cached => {
      if (cached) return cached
      return fetch(ev.request).then(resp => {
        // optionally cache new requests
        return resp
      }).catch(() => cached)
    })
  )
})
