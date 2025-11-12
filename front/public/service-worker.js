/*
const OFFLINE_VERSION = 1;
const CACHE_NAME = "RPCache";

const OFFLINE_URL = ["/"];
const offlineExclude = ["/api/"];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      await caches
        .open(CACHE_NAME)
        .then(function (cache) {
          return cache.addAll(OFFLINE_URL);
        })
        .then(function () {
          console.log("install completed");
        });
      // // Setting {cache: 'reload'} in the new request will ensure that the response
      // // isn't fulfilled from the HTTP cache; i.e., it will be from the network.
      // await cache.add(new Request(OFFLINE_URL, { cache: "reload" }));
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Enable navigation preload if it's supported.
      // See https://developers.google.com/web/updates/2017/02/navigation-preload
      if ("navigationPreload" in self.registration) {
        await self.registration.navigationPreload.enable();
      }
    })()
  );

  // Tell the active service worker to take control of the page immediately.
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  //Check a request is a navigation request
  console.log("fetch event", event.request);
  if (event.request.url.includes("api")) {
    console.log("api request");
    return;
  } else {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        return fetch(event.request.url)
          .then((fetchedResponse) => {
            cache.put(event.request, fetchedResponse.clone());
            return fetchedResponse;
          })
          .catch(() => {
            return caches.match(event.request.url);
          });

        return cache.match(event.request).then((cachedResponse) => {
          const fetchedResponse = fetch(event.request).then(
            (networkResponse) => {
              console.log(event.request);
              if (event.request.url.includes("api")) {
                console.log("api request");
              } else {
                console.log("not api request");
              }
              if (event.request.method !== "GET") {
                console.log(
                  "WORKER: fetch event ignored.",
                  event.request.method,
                  event.request.url
                );
                return false;
              }
              for (let i = 0; i < offlineExclude.length; i++) {
                if (event.request.url.indexOf(offlineExclude[i]) !== -1) {
                  console.log(
                    "WORKER: fetch event ignored. URL in exclude list.",
                    event.request.url
                  );
                  return false;
                }
              }

              return networkResponse;
            }
          );

          return cachedResponse || fetchedResponse;
        });
      })
    );
  }
});
*/
