const SHELL_CACHE = "product-store-shell-v1";
const API_CACHE = "product-store-api-v1";
const IMAGE_CACHE = "product-store-images-v1";

const CURRENT_CACHES = [SHELL_CACHE, API_CACHE, IMAGE_CACHE];

self.addEventListener("install", (event) => {
  console.log("Product Store Service Worker installing...");

  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => {
      return cache.addAll(["/", "/offline.html"]);
    }),
  );
});

self.addEventListener("activate", (event) => {
  console.log("Product Store Service Worker activated...");

  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      for (const cacheName of cacheNames) {
        if (
          cacheName.startsWith("product-store-") &&
          !CURRENT_CACHES.includes(cacheName)
        ) {
          await caches.delete(cacheName);
        }
      }
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") return;

  if (
    url.origin === "https://dummyjson.com" &&
    url.pathname.startsWith("/products")
  ) {
    event.respondWith(networkFirst(request, API_CACHE));
    return;
  }

  if (url.hostname === "cdn.dummyjson.com") {
    event.respondWith(networkFirst(request, IMAGE_CACHE));
    return;
  }

  if (url.hostname === "images.unsplash.com") {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  if (request.destination === "image") {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }

  if (url.origin === self.location.origin) {
    if (request.mode === "navigate") {
      event.respondWith(networkFirst(request, SHELL_CACHE));
      return;
    }

    if (["script", "style", "font"].includes(request.destination)) {
      event.respondWith(cacheFirst(request, SHELL_CACHE));
    }
  }
});

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);

  try {
    const response = await fetch(request);

    if (response.ok) {
      await cache.put(request, response.clone());
    }

    return response;
  } catch (error) {
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    if (request.mode === "navigate") {
      return cache.match("/offline.html");
    }

    return new Response("Offline", { status: 503 });
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);

  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const response = await fetch(request);

    if (response.ok || response.type === "opaque") {
      await cache.put(request, response.clone());
    }

    return response;
  } catch (error) {
    return new Response("", {
      status: 503,
      statusText: "Resource unavailable offline",
    });
  }
}
