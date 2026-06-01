'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "1395e3b90d4a5f427193d24a81f69015",
"assets/AssetManifest.bin.json": "4d545af065d048ea7c0203c5f8d60951",
"assets/AssetManifest.json": "60a5369ea112a9b75506daa378893bce",
"assets/assets/certification/1.1.jpg": "37dd87ac735f62d1adb9a13973a6415d",
"assets/assets/certification/1.2.jpg": "276081b242e6594839ea12ca89715ca9",
"assets/assets/certification/2.1.jpg": "4ea422c6e5017ad8b962f1946b0b309c",
"assets/assets/certification/2.2.jpg": "768ba0874b56d57b352c293b4dec95ae",
"assets/assets/certification/3.1.jpg": "c408f20968f167a72c9729f4cf7d97f8",
"assets/assets/certification/3.2.jpg": "23bcd75ec789ab421a64a95262e7dfaa",
"assets/assets/certification/3.3.jpg": "821fcc32e72aa56916e32f99fdd0c350",
"assets/assets/certification/4.1.jpg": "05d4a442f19f7e58594621193613f533",
"assets/assets/certification/4.2.jpg": "4689ab5468fa603a19c1025f82a49efc",
"assets/assets/certification/4.3.jpg": "12f7f7370400c20d9a9eb0acb73c4d4c",
"assets/assets/certification/4.4.jpg": "beef237ae1e8be91b59e6032c3acec1f",
"assets/assets/certification/4.5.jpg": "3ca6e42f813674842c964ce7007b0380",
"assets/assets/images/profile.jpeg": "4af188305007b4bfd014a6cc7cacf99d",
"assets/assets/projects/gym%2520(1).jpg": "9a544665bbe2fe3c6b18b4a2e755f654",
"assets/assets/projects/gym%2520(2).jpg": "9b73b99ecf7f48404593456058502d7e",
"assets/assets/projects/gym%2520(3).jpg": "80ffe53e0e58edd225a7d6493d47cf3d",
"assets/assets/projects/gym%2520(4).jpg": "35ef0344ae60284a0295a5422444a438",
"assets/assets/projects/gym%2520(5).jpg": "bf0092bad82fd512006f092afcfdd555",
"assets/assets/projects/gym%2520(6).jpg": "97d654d00a5acec5f55fc5357ea7c364",
"assets/assets/projects/InnHub%2520(1).jpg": "fbbb2fd4fb89a4a7071e2b0739206802",
"assets/assets/projects/InnHub%2520(10).jpg": "2a7b97946afe4770dbedc12e4d46de0c",
"assets/assets/projects/InnHub%2520(2).jpg": "33d1fa0c5bf348addfe36d05c226c15a",
"assets/assets/projects/InnHub%2520(3).jpg": "0276268fc38595e18a53da66d0677890",
"assets/assets/projects/InnHub%2520(4).jpg": "3b77e478f32c62a47b49da1b3a1df040",
"assets/assets/projects/InnHub%2520(5).jpg": "0ed574974f2881de24aa3b3060be7e3c",
"assets/assets/projects/InnHub%2520(6).jpg": "30167a0e8d8bcc09bdf32dc13b698215",
"assets/assets/projects/InnHub%2520(7).jpg": "ccc315fce50dc5ddcf4a032702dd3e78",
"assets/assets/projects/InnHub%2520(8).jpg": "4f485d96bf53f00f43c23f1822830715",
"assets/assets/projects/InnHub%2520(9).jpg": "716cfdb4fa575b9494af07f58b9115af",
"assets/assets/projects/inventory%2520(1).jpg": "03eb0597f3238c93f5e91607820264ff",
"assets/assets/projects/inventory%2520(2).jpg": "dfdc9d5c7c54f1da0c9cabb20ee2024c",
"assets/assets/projects/inventory%2520(3).jpg": "2954c70e38cde746116dcb550381c76b",
"assets/assets/projects/inventory%2520(4).jpg": "82c2f032fb934af35a94ae4a948c14f7",
"assets/assets/projects/inventory%2520(5).jpg": "958a0047494e7beecad76f5f0133dab2",
"assets/assets/projects/inventory%2520(6).jpg": "8ccc28fc112b07bf2e4fb29fb9c8ced1",
"assets/assets/projects/inventory%2520(7).jpg": "884e32f9cbd06a806c4d0e5961618f46",
"assets/assets/projects/inventory%2520(8).jpg": "e9a24f85bae51a202c06289e21eefdc2",
"assets/assets/projects/kanji1.jpg": "5e609e130cbf6534f461aa056f3ea6cf",
"assets/assets/projects/kanji2.jpg": "e5d98a09edcc7a4cdc8fd71e8a842eb3",
"assets/assets/projects/kanji3.jpg": "5238386eef678014fc040292199ee335",
"assets/assets/projects/kanji4.jpg": "0864a65c29a59a5c65a4c1f5a07c449c",
"assets/assets/projects/kanji5.jpg": "2238edba10eb5a3b5dd69a5b64f8e8a1",
"assets/assets/projects/konekkampus%2520(1).jpg": "0e76160367273f45c172241f95e1219f",
"assets/assets/projects/konekkampus%2520(10).jpg": "9022b7840a005f0f9d6acbcbf279eb4a",
"assets/assets/projects/konekkampus%2520(11).jpg": "d92c9ad11bfe4d240d35ca62bfa41cce",
"assets/assets/projects/konekkampus%2520(12).jpg": "02b974dd83bc02f6fb386327456067e6",
"assets/assets/projects/konekkampus%2520(2).jpg": "5219af252b3e169fca307051b2a7567b",
"assets/assets/projects/konekkampus%2520(3).jpg": "9a8c12983ff1b7aee90c1825eb723721",
"assets/assets/projects/konekkampus%2520(4).jpg": "19e27c0caebeb06f17c1164f9f88dd69",
"assets/assets/projects/konekkampus%2520(5).jpg": "4d962fecb622b322d2e06864931e9501",
"assets/assets/projects/konekkampus%2520(6).jpg": "11e16f99a2f63bec76f42c7fc334000d",
"assets/assets/projects/konekkampus%2520(7).jpg": "b7b171d2d4f5e27f579ce22ef9ac2d1b",
"assets/assets/projects/konekkampus%2520(8).jpg": "ec88fb8eab094c1144ac527c96de4ce7",
"assets/assets/projects/konekkampus%2520(9).jpg": "49edda262ddc67dfeedd21cb97cbcfc5",
"assets/assets/projects/moneytracker%2520(1).jpg": "772350f1c6b6d8370965ff78fca2eac0",
"assets/assets/projects/moneytracker%2520(2).jpg": "b1919489e5bf0829597bf9f48d018b87",
"assets/assets/projects/moneytracker%2520(3).jpg": "8aaa3dcec5997d88fbf8c5f18066f84d",
"assets/assets/projects/moneytracker%2520(4).jpg": "dc57bec370f2b1fb1386ac9f3b7a27fd",
"assets/assets/projects/moneytracker%2520(5).jpg": "47d1f4bae3796a986cade36248ac595e",
"assets/assets/projects/moneytracker%2520(6).jpg": "b7029696549eb9d2322caa76784a3ccf",
"assets/assets/projects/moneytracker%2520(7).jpg": "8c9c1400a45bfa940b5db6a300615a89",
"assets/assets/projects/moneytracker%2520(8).jpg": "280b7db6d53652d7a8a6708f314f8777",
"assets/assets/projects/moneytracker%2520(9).jpg": "5a8514bce6f9916d9a0c84e07f9f04f8",
"assets/assets/projects/nyembuhin%2520(1).jpg": "b5f0b8cdf34cd708dc00744e9be57ad2",
"assets/assets/projects/nyembuhin%2520(10).jpg": "eebf7570dbeb35ac8b26c57600904e68",
"assets/assets/projects/nyembuhin%2520(11).jpg": "c5802e6f37876b31c18fe90fa67bbe4a",
"assets/assets/projects/nyembuhin%2520(12).jpg": "3a2119272b2b82d8b094d810c4750f95",
"assets/assets/projects/nyembuhin%2520(13).jpg": "95b869f342ef0521b7afdb136452005b",
"assets/assets/projects/nyembuhin%2520(14).jpg": "cda295eaab9ca70c8a687fae7213c444",
"assets/assets/projects/nyembuhin%2520(15).jpg": "e8f28956a3215def49f10a88ba04dd72",
"assets/assets/projects/nyembuhin%2520(16).jpg": "af9cd06819337df19fab4cc867f65273",
"assets/assets/projects/nyembuhin%2520(17).jpg": "b7f3be804289abe02b115411396d429f",
"assets/assets/projects/nyembuhin%2520(2).jpg": "90b1cb4147f43abb834d4bccaa008c42",
"assets/assets/projects/nyembuhin%2520(3).jpg": "d44c4014e3d9463bf60e0f09177c411d",
"assets/assets/projects/nyembuhin%2520(4).jpg": "493c7f419fd10ae5fccce99c4e913830",
"assets/assets/projects/nyembuhin%2520(5).jpg": "079965909cf944786c217c4ead8969d9",
"assets/assets/projects/nyembuhin%2520(6).jpg": "e3b55cc078ce16c6289eb9c8bdacabbe",
"assets/assets/projects/nyembuhin%2520(7).jpg": "4cb1d602a546f5d6846beb1481d26ede",
"assets/assets/projects/nyembuhin%2520(8).jpg": "c50e646ef9bef053156a9b3bd5fb946f",
"assets/assets/projects/nyembuhin%2520(9).jpg": "18dc88c09b99aa6a2c33e246e1e24602",
"assets/assets/projects/ParentEase%2520(1).jpg": "585107480c91af56879f5b053322255e",
"assets/assets/projects/ParentEase%2520(2).jpg": "8c6dc4740deb683d3a7b879db219b4b7",
"assets/assets/projects/ParentEase%2520(3).jpg": "021ea3b81d2599e093bf55693851452a",
"assets/assets/projects/ParentEase%2520(4).jpg": "fd8a91fcaa2523ec54eeee5a28aa522e",
"assets/assets/projects/ParentEase%2520(5).jpg": "fc8be68afbc59d35f31cc7db9fd87244",
"assets/assets/projects/ParentEase%2520(6).jpg": "058d119dc5378502231850b818247a17",
"assets/assets/projects/ParentEase%2520(7).jpg": "943ef84222fa5d01ded17c4e8b3c62b5",
"assets/assets/projects/ParentEase%2520(8).jpg": "5ad598d10418f12a5a82f33bd54de8fe",
"assets/assets/projects/semhas%2520(1).jpg": "2b259a3917d4c3ac6c2ca4e73a880977",
"assets/assets/projects/semhas%2520(10).jpg": "61b3197c54d9103140600860620091fe",
"assets/assets/projects/semhas%2520(11).jpg": "39c7caaea1d3fc9393b19ac388994a29",
"assets/assets/projects/semhas%2520(12).jpg": "f018962c69c9a8354e96e8fa1e49e8ad",
"assets/assets/projects/semhas%2520(13).jpg": "ee66e73d99462506d4d6205f97207e87",
"assets/assets/projects/semhas%2520(14).jpg": "db54050b139070d666b0a1e61ce25365",
"assets/assets/projects/semhas%2520(15).jpg": "fd939f0a13afaac2e26adeeacfa0ed9d",
"assets/assets/projects/semhas%2520(16).jpg": "a968a8a200e5018345616619794a998e",
"assets/assets/projects/semhas%2520(17).jpg": "c1aa5ba37c9881cbe3f91cde632390cd",
"assets/assets/projects/semhas%2520(18).jpg": "51b5e0e105d3266fe836475225b0b182",
"assets/assets/projects/semhas%2520(2).jpg": "2cc3715bf059939371c85bd1da355cdc",
"assets/assets/projects/semhas%2520(3).jpg": "2e1097076fe5cfd5917234a27f87007d",
"assets/assets/projects/semhas%2520(4).jpg": "4cb6ce182a7cd1263cc05d50ce00dd7e",
"assets/assets/projects/semhas%2520(5).jpg": "d7b566aed344eb55e12662f44b80fcef",
"assets/assets/projects/semhas%2520(6).jpg": "ff80ec5df4ba72dbf416adc52315d20b",
"assets/assets/projects/semhas%2520(7).jpg": "e2fa3fa458f41178f577502b5d6c1db0",
"assets/assets/projects/semhas%2520(8).jpg": "209a025a62adc73d74f808d1147573ee",
"assets/assets/projects/semhas%2520(9).jpg": "50b5e81c586a3a02b72d216a676a92e5",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "7b25663498aed07191c59b31b9fd32fa",
"assets/NOTICES": "b4821f14d781e8bad1becb265c341f9b",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "e986ebe42ef785b27164c36a9abc7818",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "66177750aff65a66cb07bb44b8c6422b",
"canvaskit/canvaskit.js.symbols": "48c83a2ce573d9692e8d970e288d75f7",
"canvaskit/canvaskit.wasm": "1f237a213d7370cf95f443d896176460",
"canvaskit/chromium/canvaskit.js": "671c6b4f8fcc199dcc551c7bb125f239",
"canvaskit/chromium/canvaskit.js.symbols": "a012ed99ccba193cf96bb2643003f6fc",
"canvaskit/chromium/canvaskit.wasm": "b1ac05b29c127d86df4bcfbf50dd902a",
"canvaskit/skwasm.js": "694fda5704053957c2594de355805228",
"canvaskit/skwasm.js.symbols": "262f4827a1317abb59d71d6c587a93e2",
"canvaskit/skwasm.wasm": "9f0c0c02b82a910d12ce0543ec130e60",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "f393d3c16b631f36852323de8e583132",
"flutter_bootstrap.js": "0050afc9a824e8681f7777feb2b70fc0",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "4a5aba5f2abb79803d2d460ccb56de9b",
"/": "4a5aba5f2abb79803d2d460ccb56de9b",
"main.dart.js": "052116d8d866e3582ace4ac54dde3e3e",
"manifest.json": "b3d7daf05aff66078f3de0346ffbb8d7",
"version.json": "96c9348b61919781c3c7a3fcc34cb3e9"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
