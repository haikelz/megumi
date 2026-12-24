const CACHE = "megumi-__VERSION__";
const SEARCH_FILES = __SEARCH_FILES__;

async function install() {
  const cache = await caches.open(CACHE);

  await cache.addAll(
    SEARCH_FILES.map((path) => new Request(path, { cache: "reload" })),
  );
  await self.skipWaiting();
}

async function activate() {
  const names = await caches.keys();

  await Promise.all(
    names.filter((name) => name !== CACHE).map((name) => caches.delete(name)),
  );
  await self.clients.claim();
}

async function fromCache(path, request) {
  return (await caches.match(path)) ?? fetch(request);
}

async function fromNetwork(event) {
  try {
    const response = await fetch(event.request);

    if (response.status === 200) {
      const copy = response.clone();
      event.waitUntil(
        caches.open(CACHE).then((cache) => cache.put(event.request, copy)),
      );
    }

    return response;
  } catch (error) {
    const saved = await caches.match(event.request);
    if (saved) return saved;
    throw error;
  }
}

function respond(event) {
  const { request } = event;
  const { origin, pathname } = new URL(request.url);
  if (request.method !== "GET" || origin !== self.location.origin) return;
  if (request.headers.has("range")) return;

  const path = pathname === "/search" ? "/search/" : pathname;
  event.respondWith(
    SEARCH_FILES.includes(path) ? fromCache(path, request) : fromNetwork(event),
  );
}

self.addEventListener("install", (event) => event.waitUntil(install()));
self.addEventListener("activate", (event) => event.waitUntil(activate()));
self.addEventListener("fetch", respond);
