// Earlier versions kept the first build in the browser forever.
// This one deletes that copy and removes itself.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
    event.waitUntil((async () => {
        for (const name of await caches.keys())
            if (name.includes("RESIDENT-EVIL-Recreation")) await caches.delete(name);
        const pages = await self.clients.matchAll();
        await self.registration.unregister();
        for (const page of pages) page.navigate(page.url);
    })());
});
