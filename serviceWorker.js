const cacheName = "ZooPWACache";

// The files that will be cached.
const cachedFiles = [
    "./",
    "./animals.json",
    "./js/animals.js",
    "./js/apis/animalApi.js",
    "./js/zoo.js",
    "./index.html",
    "./Styles.css",
    "./images/favicon.svg",
    "./images/elephant.avif",
    "./images/tiger.avif",
    "./images/panda.avif",
    "./images/zebra.avif"
];

// Installs the service worker and caches the app files.
self.addEventListener("install", (event) => {
    console.log("Service Worker installing.");

    event.waitUntil(
        caches.open(cacheName)
        .then((cache) => {
            return cache.addAll(cachedFiles);
        }).then(() => {
            return self.skipWaiting();
        })
        .catch((error) => {
            console.error("Cache installation failed: ", error);
        })
    );
});

// Activates the service worker and removes old cache files.
self.addEventListener("activate", (event) => {
    console.log("Service worker activating.");
    event.waitUntil(
        caches.keys()
        .then((keyList) => {
            return Promise.all(
                keyList.map((key) => {
                    if (key !== cacheName) {
                        console.log("Removing old cache", key);
                        return caches.delete(key);
                    }
                    return null;
                })
            );
        })
    );
    return self.clients.claim();
});

// Intercepts requests and serves the cached files when available.
self.addEventListener("fetch", (event) => {
    console.log("Fetch event", event.request.url);
    event.respondWith(
        caches.match(event.request)
        .then((cachedResponse) => {
            if(cachedResponse) {
                return cachedResponse;
            }
            return fetch(event.request);
        })
        .catch(() => {
            return caches.match("./index.html");
        })
    );
});

function closeNotification(message, event) {
    console.log(message, event.notification.data);
}

// Notification closed event, the notifcation click event is more reliable.
self.addEventListener("notificationclose", (event) => {
    closeNotification("Notification Closed", event);
});

self.addEventListener("notificationclick", (event) => {
    if(event.action !== "close") {
        event.waitUntil(
            // Returns a Promise that resolves to a list of all open tabs/windows
            // currently controlled by this service worker. Used here to find
            // an existing open page to focus instead of opening a new one.
            self.clients.matchAll({type: "window", includeUncontrolled: "true"})
            .then ((allClients) => {
                console.log(allClients);
                let matchingClient = null;
                for (let i = 0; i < allClients.length; i++){
                    //the visibility state allows us to determine whether or not one of 
                    // the clients is visible. If the visibility state property is set 
                    // to visible, then we know we have a match
                    if(allClients[i].visibilityState === "visible"){
                        matchingClient = allClients[i];
                        console.log("Navigating");
                        matchingClient.navigate(event.notification.data.loc);
                        break;
                    }
                }
                // if there's no client open and visible, a new window will be opened,
                //  and the service worker will tell the new window to navigate to 
                // the data stored in the loc property
                if(matchingClient === null){
                    console.log("Open the to location");
                    self.clients.openWindow(event.notification.data.loc);
                }
            })
        );
    }
    closeNotification("Notification Clicked", event);
});

self.addEventListener("push", (event) => {
    console.log("Push Message Recived");
    let loc;
    if (event.data){
        console.log("Data Received");
        console.log(event.data.text()); 
        loc = event.data.text();
    }else{
        loc = "index.html#info";
    }
    const options = {
        body: "See whats new",
        icon: "./images/favicon.svg",
        badge: "./images/favicon-96x96.png",
        tag: "unique-id",
        data: {
        timestamp: Date.now(),
        loc

        },
        actions: [
        { action: "go", title: "Go Now"}
        ]
    };
    event.waitUntil(
        self.registration.showNotification("Zoo PWA", options)
    );
});
