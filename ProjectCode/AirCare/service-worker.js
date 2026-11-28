// =====================================================
// airCare SERVICE WORKER
// =====================================================

const CACHE_NAME = "aircare-cache-v1";


// =====================================================
// FILES TO CACHE
// =====================================================

const urlsToCache = [

    "/",


    // HTML

    "/pages/home.html",
    "/pages/dashboard.html",
    "/pages/map.html",
    "/pages/profile.html",
    "/pages/login.html",
    "/pages/register.html",
    "/pages/community-feed.html",
    "/pages/state-comparison.html",
    "/pages/air-quality.html",
    "/pages/nearby.html",


    // CSS

    "/css/style.css",


    // JS

    "/js/api.js",
    "/js/home.js",
    "/js/dashboard.js",
    "/js/map.js",
    "/js/comparison.js",


    // DATA

    "/data/data-gov-air-pollution.json",
    "/data/stations.json",


    // ICONS

    "/images/icon-192.png",
    "/images/icon-512.png"

];


// =====================================================
// INSTALL
// =====================================================

self.addEventListener(

    "install",

    event => {

        event.waitUntil(

            caches.open(CACHE_NAME)

            .then(cache => {

                return cache.addAll(
                    urlsToCache
                );

            })

        );

    }

);


// =====================================================
// FETCH
// =====================================================

self.addEventListener(

    "fetch",

    event => {

        event.respondWith(

            caches.match(
                event.request
            )

            .then(response => {

                // RETURN CACHE

                if(response){

                    return response;

                }

                // FETCH NETWORK

                return fetch(
                    event.request
                );

            })

        );

    }

);


// =====================================================
// ACTIVATE
// =====================================================

self.addEventListener(

    "activate",

    event => {

        event.waitUntil(

            caches.keys()

            .then(cacheNames => {

                return Promise.all(

                    cacheNames.map(cache => {

                        if(

                            cache !== CACHE_NAME

                        ){

                            return caches.delete(
                                cache
                            );

                        }

                    })

                );

            })

        );

    }

);