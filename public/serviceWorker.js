const CACHE_NAME = "my-cache-v1";

async function cacheFirst(req) {
  try {
    let cache = await caches.open(CACHE_NAME); // Abrir la caché
    let response = await cache.match(req); // Buscar en la caché

    // Si la respuesta existe en caché, devolverla
    if (response) return response;

    // Si no existe en caché, buscar en la red
    let respuestaNetwork = await fetch(req);

    if (respuestaNetwork.ok) {
      cache.put(req, respuestaNetwork.clone());
    }

    return respuestaNetwork;
  } catch (error) {
    console.log(`Error cache: ${error} url: ${req.url}`);
    return new Response("Error cache first: " + req.url, {
      status: 500,
    });
  }
}

self.addEventListener("fetch", async (event) => {
  console.log("Fetch event for ", event.request.url);
  event.respondWith(cacheFirst(event.request));
});
