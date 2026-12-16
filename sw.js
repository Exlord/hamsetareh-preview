/* global self, caches, CONFIG */
const CONFIG = {"base":"/hamsetareh-preview/","revision":"99674be7c2aabe67d551","urls":["/hamsetareh-preview/_expo/static/js/web/__common-0fa77402e58f8a292d80560b0b7397e1.js","/hamsetareh-preview/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/hamsetareh-preview/_expo/static/js/web/_layout-5869f046eb72ce6137a3d49ca25d730c.js","/hamsetareh-preview/_expo/static/js/web/chart-6877ccaa5dfc89e4ee63d837289a2630.js","/hamsetareh-preview/_expo/static/js/web/entry-62192360ff0d91021dc4fdb8df43c618.js","/hamsetareh-preview/_expo/static/js/web/index-87cd29c9ee89ae5eb7efce48a6bc5944.js","/hamsetareh-preview/_expo/static/js/web/match-5f8b2d07403681132ff5cd7a6bbd70ef.js","/hamsetareh-preview/_expo/static/js/web/profiles-586a1be8e5129194f6759750523f9eb9.js","/hamsetareh-preview/_expo/static/js/web/settings-6d5071a759c46f4ee994e20de1d1face.js","/hamsetareh-preview/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","/hamsetareh-preview/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","/hamsetareh-preview/favicon.ico","/hamsetareh-preview/index.html","/hamsetareh-preview/manifest.webmanifest","/hamsetareh-preview/pwa-192.png","/hamsetareh-preview/pwa-512.png","/hamsetareh-preview/pwa-register.js"],"routes":["","index.html","chart","match","profiles","settings"]};
const prefix = 'hamsetareh-pwa:' + CONFIG.base + ':';
const cacheName = prefix + CONFIG.revision;
const index = CONFIG.base + 'index.html';
const assets = new Set(CONFIG.urls);
const routes = new Set(CONFIG.routes.map(route => CONFIG.base + route));

self.addEventListener('install', event => {
  // All chunks must be available before activation; no partial offline build.
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(
    CONFIG.urls.map(url => new Request(url, { cache: 'reload' }))
  )));
  // No skipWaiting: keep an existing tab on a consistent generation until closed.
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(CONFIG.base)) return;
  if (request.mode === 'navigate') {
    const path = url.pathname.endsWith('/') && url.pathname !== CONFIG.base ? url.pathname.slice(0, -1) : url.pathname;
    if (!routes.has(path)) return;
    event.respondWith(caches.open(cacheName).then(cache => cache.match(index)).then(response => response || fetch(request)));
  } else if (assets.has(url.pathname) && !url.search) {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(url.pathname)).then(response => response || fetch(request)));
  }
  // Do not cache user requests, outside-scope paths, or third-party resources.
});
