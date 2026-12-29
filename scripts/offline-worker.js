// The production build prepends the exact files and hashes for this release.
// Only public reading material belongs here. Studies stay in the existing store.
const prefix = 'workshop-reading-';
const nameForBuild = prefix + release;
const paths = Object.keys(files);
let library;

async function prepare(repair = false) {
  const cache = await caches.open(nameForBuild);
  // One atomic batch. A missing asset or a 200 HTML fallback in place of the
  // Bible must reject installation and leave the previous worker usable.
  await cache.addAll(paths.map(path => new Request(path, {
    cache: repair ? 'reload' : 'no-cache', integrity: files[path], redirect: 'error',
  })));
  library = undefined;
}

self.addEventListener('install', event => event.waitUntil(prepare()));

// Let existing tabs finish on their original release. Forcing an update while
// someone writes can leave an old page using a new text layout under its ink.
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const old = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== nameForBuild);
  await Promise.all(old.map(key => caches.delete(key)));
})()));

self.addEventListener('message', event => {
  const port = event.ports[0];
  if (!port || !['check', 'repair'].includes(event.data)) return;
  event.waitUntil((async () => {
    try {
      if (event.data === 'repair') await prepare(true);
      const cache = await caches.open(nameForBuild);
      const present = new Set((await cache.keys()).map(request => new URL(request.url).pathname));
      port.postMessage(paths.every(path => present.has(path)));
    } catch {
      port.postMessage(false);
    }
  })());
});

async function read(request, path) {
  const cache = await caches.open(nameForBuild);
  if (Object.hasOwn(files, path)) {
    const hit = await cache.match(path);
    if (hit) return hit;
  } else {
    // Keep the existing per-book API. A single transfer avoids 199 network
    // round trips at install, even on a phone with a slow connection.
    library ??= cache.match(pack).then(response => response?.json()).catch(() => undefined);
    const text = (await library)?.[path];
    if (text) return new Response(text, { headers: { 'Content-Type': 'application/json' } });
  }
  return fetch(request);
}

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const path = url.pathname === '/index.html' ? '/' : url.pathname;
  if (Object.hasOwn(files, path) || path.startsWith('/text/en/') || path.startsWith('/xref/')) {
    event.respondWith(read(request, path));
  }
});
