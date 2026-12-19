"use strict";
// Cache only this game's shell. Other Pages projects can share the origin.
importScripts('./destinations.js');
const prefix = 'rosenglimt-shell:' + self.registration.scope + ':';
const version = '2026-12-14-59';
const name = prefix + version;
const url = path => new URL(path, self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const index = await fetch(url('index.html'),{cache:'reload'});
    if (!index.ok) throw new Error('Spillet kunne ikke indlæses');
    const html = await index.clone().text();
    // Both the unbundled local project and the published build use relative scripts.
    const scripts = Array.from(html.matchAll(/<script src="([\w.-]+\.js)"/g), m => m[1]);
    if (!scripts.includes('three.min.js') || scripts.length < 2) throw new Error('Manglende spilfiler');
    const files = new Set([...scripts, 'destinations.js', ...flightBoard.flatMap(d => d.scripts), 'style.css', 'manifest.webmanifest', 'icon.png', 'icon-192.png', 'icon-512.png']);
    const cache = await caches.open(name);
    await cache.addAll([...files].map(file => new Request(url(file), {cache:'reload'})));
    await cache.put(url('index.html'), index);
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== name).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const path = new URL(request.url);
  path.search = '';
  const key = path.href === self.registration.scope ? url('index.html') : path.href;
  event.respondWith(caches.open(name).then(async cache => (await cache.match(key)) || fetch(request)));
});
