// Služba pro samostatnou webovou aplikaci. Seznam souborů doplní vite.config.ts při sestavení.
// Postup hráče je v localStorage, tahle mezipaměť se ho nikdy nedotkne.
const shell = ["assets/index-C2DWZKwf.js","assets/baloo-2-latin-ext-wght-normal-DXwNjimK.woff2","assets/baloo-2-latin-wght-normal-BLAU-FGs.woff2","assets/blocked-B-68BLjH.wav","assets/booster-scenes-CQOc-FwB.webp","assets/depart-VTRKgTuO.wav","assets/give-7RxJJjMs.wav","assets/index-M4o7sc1Q.css","assets/paper-b-BUZuKqkd.wav","assets/reveal-CZCazJ_5.wav","assets/stamp-CYSYSBtH.wav","assets/store-04qCuXCr.wav","assets/welcome-DuiFMa5F.webp","assets/win-DpieGMWE.wav","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png"]
const later = ["assets/00-DGMY9p6d.webp","assets/01-5y5InuLa.webp","assets/02-BFKD4Ihz.webp","assets/03-CEMRY-Iy.webp","assets/04-Biywmvhh.webp","assets/05-F63g-0Fq.webp","assets/06-BfUmPRd0.webp","assets/07-CT7gVxUa.webp","assets/08-Dz2G-FWk.webp","assets/09-KmeHRdp4.webp","assets/10-CJYnsQin.webp","assets/11-KhK3Tf1g.webp","assets/12-DUBdlZgD.webp","assets/13-CJocStJb.webp","assets/14-sQWDMhrK.webp","assets/15-vxWZsyfQ.webp","assets/16-BEcHjQKZ.webp","assets/17-GgWw3lhV.webp","assets/18-DTBPhsl3.webp","assets/19-DC8dOfIA.webp","assets/20-DaKYgWyV.webp","assets/21-DSiD8B4E.webp","assets/22-Ctf5stFa.webp","assets/23-BxyQfkBc.webp","assets/24-DaVPeROK.webp","assets/25-_HOb6mFm.webp","assets/26-Cgi0GxRO.webp","assets/27-Dk053d72.webp","assets/28-BwbxFVok.webp","assets/29-DMLEfqge.webp","assets/30-vBdTzxX2.webp","assets/31-ywYfHHxJ.webp","assets/32-K71euXaK.webp","assets/33-DDtwTefJ.webp","assets/34-lcqNOjw6.webp","assets/35-CpEgOAoo.webp","assets/36-BW1GDi60.webp","assets/37-CHI4MUiZ.webp","assets/38-_61tzn2j.webp","assets/39-BEwMSWjq.webp","assets/40-Cak4VmM1.webp","assets/41-mnAcnxGb.webp","assets/42-Cr8P263g.webp","assets/43-CAxJViaQ.webp","assets/52-C3-BR1lU.webp","assets/53-CeEjBAav.webp","assets/54-2l3QXuSF.webp","assets/55-c5tjnxca.webp","assets/56-DgwkhuqB.webp","assets/57-DBoJPFuW.webp","assets/58-DVc99j6D.webp","assets/59-tttdP5Rs.webp","assets/af-01-CTKt24R1.webp","assets/af-02-BsZDr-Jn.webp","assets/af-03-CNecWOm2.webp","assets/af-04-B6K_Zgzo.webp","assets/af-05-BmsIbXe2.webp","assets/af-06-DqvT3yyv.webp","assets/af-07-vjMjtdG_.webp","assets/af-08-BgRzIzf2.webp","assets/af-09-d0FMhUy2.webp","assets/af-10-BIhnRSs_.webp","assets/af-11-ykFK1aii.webp","assets/af-12-BKWMEGAN.webp","assets/af-13-BDbAG7VY.webp","assets/af-14-BTOKRFOv.webp","assets/af-15-Df7M_ezF.webp","assets/af-16-BUiDUead.webp","assets/af-17-Dw9t3dvb.webp","assets/af-18-D2kLGmWr.webp","assets/af-19-BAZV7KZi.webp","assets/af-20-BwxwKery.webp","assets/af-21-0eAYCbar.webp","assets/af-22-CHhV8IzU.webp","assets/af-23-CSI56Tcy.webp","assets/af-24-D-VTJT3x.webp","assets/af-25-MrFI2q0V.webp","assets/af-26-CYvGhGm5.webp","assets/af-27-u1x2LMqi.webp","assets/af-28-zj1_Std6.webp","assets/af-29-CgyDQOX4.webp","assets/af-30-CHR8ExSw.webp","assets/af-31-msLMV3-a.webp","assets/af-32-bUbiMQL3.webp","assets/af-34-PbCFdR1X.webp","assets/af-35-CfvySylC.webp","assets/af-36-ByWvwJX4.webp","assets/af-37-CIch23hd.webp","assets/af-38-1EGRFQhS.webp","assets/af-39-CAHQowge.webp","assets/af-40-BrvDuEwt.webp","assets/af-41-Co-GY7ss.webp","assets/af-42-Bix-IdFx.webp","assets/af-43-CKWLU6bD.webp","assets/af-44-CQ7UOlHU.webp","assets/af-45-bfQP612f.webp","assets/af-46-BmKZMG3C.webp","assets/af-47-CGt6SyRk.webp","assets/af-48-8kZyJ0ye.webp","assets/es-fan-BtXPdDr6.webp","assets/es-guitar-CLT9Bsio.webp","assets/es-orange-B9utT0O9.webp","assets/es-paella-BwL1nACD.webp","assets/fr-baguette-BsEYGPZK.webp","assets/fr-beret-DqT9Jhwl.webp","assets/fr-croissant-muIgQvM5.webp","assets/fr-eiffel-y3FC8PWT.webp","assets/fr-lavender-Bi986dkI.webp","assets/fr-louvre-CwP9I5CO.webp","assets/fr-macaron-BfiK3Pgh.webp","assets/fr-orsay-clock-Bvw54dt6.webp","assets/gb-bigben-CdYXuxy1.webp","assets/gb-bridge-D82UZVEq.webp","assets/gb-bus-uEcq-4Ka.webp","assets/gb-phone-CJBQTunZ.webp","assets/gb-tea-DqmoF6s_.webp","assets/gb-umbrella-D21Jg7_g.webp","assets/gl-01-DNMi_NxZ.webp","assets/gl-02-8-ztp9FW.webp","assets/gl-03--Aac0qlZ.webp","assets/gl-04-DjGszej9.webp","assets/gl-05-DK-1OR7I.webp","assets/gl-06-BZQtVNoe.webp","assets/gl-07-DuD8mrkw.webp","assets/gl-08-BAtq2bDU.webp","assets/gl-09-BsAn0Uo6.webp","assets/gl-10-BVCI9-ik.webp","assets/gl-11-Bau-KgNc.webp","assets/gl-12-BSdY6n_E.webp","assets/gl-13-gMQFS9w-.webp","assets/gl-14-DeRPp6vG.webp","assets/gl-15-Dpf-PfJK.webp","assets/gl-16-BfSFIxrs.webp","assets/gl-17-DSdUbINf.webp","assets/gl-18-DlBdL_y3.webp","assets/gl-19-OGdzmtKX.webp","assets/gl-20-B2sIk7rk.webp","assets/gl-21-C3KhHIh9.webp","assets/gl-22-DxIjdsVM.webp","assets/gl-23-DT7ivVcd.webp","assets/gl-24-B4T8T1ho.webp","assets/in-peacock-o64aT-IE.webp","assets/in-sitar-DEiTB5n8.webp","assets/in-spices-Dv80Pmjk.webp","assets/in-taj-KpZPw7aj.webp","assets/it-colosseum-CH39Wsa5.webp","assets/it-gondola-5ZkSNfHB.webp","assets/it-lasagna-DBBUYlUd.webp","assets/it-mouth-C6RUfVLd.webp","assets/it-pizza-DN4VcN0V.webp","assets/it-racer-C9gW6kUq.webp","assets/it-scooter-f4L3l8bt.webp","assets/it-trevi-BCqk-IFJ.webp","assets/jp-cat-DEJm-ukS.webp","assets/jp-fuji-xIR7vbeE.webp","assets/jp-sushi-DIuf_a07.webp","assets/jp-torii-CRwVtyvZ.webp","assets/mv-01-Bs9WIU_v.webp","assets/mv-02-ANK-hW1N.webp","assets/mv-03-ChznL4J2.webp","assets/mv-04-DpHxjf_4.webp","assets/mv-05-6vfwbi58.webp","assets/mv-06-LKCmt4PB.webp","assets/mv-07-S9VHcJEq.webp","assets/mv-08-BePXBAz2.webp","assets/mv-09-BUwd1Z28.webp","assets/mv-10-DFpRFod_.webp","assets/mv-11-CIetGMBn.webp","assets/mv-12-D38eT7ps.webp","assets/mv-13-p2e1Jt_M.webp","assets/mv-14-Q5fz2qwz.webp","assets/mv-15-DGyzvf6O.webp","assets/mv-16-BwOkv1ug.webp","assets/mv-17-DhKq7m_D.webp","assets/mv-18-CIs8YmpJ.webp","assets/mv-19-DGhfDjWA.webp","assets/mv-20-DJuBliPo.webp","assets/mv-21-BdpSFMuh.webp","assets/mv-23-33jYGJ2p.webp","assets/mv-24-Binun-Ht.webp","assets/nl-bike-DGzYOFq8.webp","assets/nl-clog-w_JA8Wex.webp","assets/nl-mill-B9hCETNk.webp","assets/nl-tulip-BnOFyrlx.webp","assets/office-af-marrakech-BVQd0k5J.webp","assets/office-af-nile-DlODRQaO.webp","assets/office-af-savanna-CNMqBENE.webp","assets/office-coast-BvBDUZm7.webp","assets/office-gl-1-CccoW3F0.webp","assets/office-gl-2-CUoq_5fe.webp","assets/office-gl-3-C7bQbfiA.webp","assets/office-london-DBrbzClu.webp","assets/office-mv-1-gluh6T6p.webp","assets/office-mv-2-ByPidGpM.webp","assets/office-mv-3-BpwzhBbV.webp","assets/office-paris-DQtpOc2i.webp","assets/office-rome-9xkWccrS.webp","assets/office-sunset-DeGkZX00.webp","assets/office-tokyo-DAc82aCU.webp","assets/office-us-manhattan-6g-Dty0Y.webp","assets/office-us-mesa-ZW6AkH9E.webp","assets/office-us-pier-CJmRQXRi.webp","assets/sky-af-egypt-B3HFV8LI.webp","assets/sky-af-fes-4fXYQxJ4.webp","assets/sky-af-kenya-knNoBqmr.webp","assets/sky-af-lamu-DK4Q0eBC.webp","assets/sky-af-morocco-C4SozH4c.webp","assets/sky-af-nile-BNRQhf6u.webp","assets/sky-france-QF9nla5Z.webp","assets/sky-gl-1-D6EdTI8y.webp","assets/sky-gl-2-DHY4tlUu.webp","assets/sky-gl-3-BLLC9g82.webp","assets/sky-gl-4-ikhf8s7P.webp","assets/sky-gl-5-CrPFlGXb.webp","assets/sky-gl-6-DlHkJK6r.webp","assets/sky-india-CDgFodD5.webp","assets/sky-italy-DoJfDjXn.webp","assets/sky-japan-B7ubcJLI.webp","assets/sky-london-D-LsKuGR.webp","assets/sky-mv-1-CZqCY275.webp","assets/sky-mv-2-Ca62yHsr.webp","assets/sky-mv-3-D5McrgfT.webp","assets/sky-mv-4-CbUdNIHi.webp","assets/sky-mv-5-DL1OPIex.webp","assets/sky-mv-6-D-fHJp32.webp","assets/sky-netherlands-7p4_NFL9.webp","assets/sky-rome-TsCHDjCz.webp","assets/sky-spain-Bdxa1aUi.webp","assets/sky-thailand-DsMD43y5.webp","assets/sky-us-california-BZ-ANeZx.webp","assets/sky-us-canyon-CDzAyX_q.webp","assets/sky-us-la-BW0vm22t.webp","assets/sky-us-ny-Bse0wmmU.webp","assets/sky-us-sf-CY_yJ_tD.webp","assets/sky-us-southwest-DXgUrRm3.webp","assets/sky-us-usa-BN8qAzuP.webp","assets/th-boat-DIKI2nSI.webp","assets/th-elephant-DAyiDMTO.webp","assets/th-mango-C3eESImi.webp","assets/th-tuktuk-Cln-MDYI.webp","assets/us-apple-DXE9CMIR.webp","assets/us-bagel-CUhgulKO.webp","assets/us-boot-CHCWzgel.webp","assets/us-brooklyn-BMf3CC57.webp","assets/us-burger-DhCEdlU8.webp","assets/us-butte-Bhpiw3tn.webp","assets/us-cable-car-B8YtBszw.webp","assets/us-clapper-BtxLvbSF.webp","assets/us-coffee-BxEQHTTW.webp","assets/us-eagle-CtJkxeN3.webp","assets/us-empire-BS98lENo.webp","assets/us-glove-BeZ8Vs1i.webp","assets/us-golden-gate-Dmfekppf.webp","assets/us-guitar-CbUiispu.webp","assets/us-hat-B0g6-wrT.webp","assets/us-highway-DUHwCjZD.webp","assets/us-horseshoe-3dbveMQV.webp","assets/us-liberty-B97bhs9O.webp","assets/us-lifeguard-DmomsT5N.webp","assets/us-masks--urVDYgL.webp","assets/us-pie-K_QopL_y.webp","assets/us-popcorn-DQU2KFU_.webp","assets/us-pretzel-Cve6jajv.webp","assets/us-roadrunner-Ff9n-WL8.webp","assets/us-rv-DixqJ9sS.webp","assets/us-saguaro-D8C-XV2-.webp","assets/us-sequoia-BMgso6wb.webp","assets/us-surfboard-DOx7C_NT.webp","assets/us-taxi-CwEQdbt5.webp","assets/us-victorian-Cnk86O2m.webp"]
const songs = ["assets/lucerny-B_MihTH7.mp3","assets/markyza-gw3IJTLW.mp3","assets/more-gMyewJsy.mp3","assets/pacifik-CniSTDSz.mp3","assets/ranni-COig5fiQ.mp3","assets/reka-G7NZQupo.mp3","assets/taxi-DDX2GmOz.mp3","assets/zahrada-Brx7_XhC.mp3"]
const store = 'trip-please'
const page = './'
const absolute = name => new URL(name, registration.scope).href

// Základ hry se stáhne celý, než nová verze převezme stránku bez připojení.
addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(store)
  await Promise.all(shell.map(async name => { if (!await cache.match(name)) await cache.add(name) }))
  await cache.put(page, await fresh(page))
})()))

async function fresh(name) {
  const response = await fetch(name, { cache: 'no-cache' })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response
}

// Spustí se, až skončí všechny stránky staré verze. Názvy souborů nesou otisk obsahu, staré lze zahodit.
addEventListener('activate', event => event.waitUntil((async () => {
  const cache = await caches.open(store)
  const known = new Set([page, ...shell, ...later, ...songs].map(absolute))
  for (const request of await cache.keys()) if (!known.has(request.url)) await cache.delete(request)
  await clients.claim()
})()))

addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(registration.scope)) return
  if (request.mode === 'navigate') event.respondWith(open(request))
  else if (request.url.startsWith(absolute('assets/'))) event.respondWith(asset(event, request.url))
})

/** Nejnovější stránka, na pomalém nebo žádném připojení uložená. */
async function open(request) {
  if (new URL(request.url).pathname !== new URL(registration.scope).pathname && !request.url.includes('index.html')) return fetch(request)
  const saved = await caches.match(page, { cacheName: store })
  if (!saved) return fetch(request)
  const online = fresh(page)
  online.catch(() => {})
  return Promise.race([online, new Promise(resolve => setTimeout(() => resolve(saved), 2500))]).catch(() => saved)
}

async function asset(event, address) {
  const cache = await caches.open(store)
  const saved = await cache.match(address)
  if (saved) return saved
  // Celý soubor bez hlavičky Range, aby se dal uložit.
  const response = await fetch(address)
  if (response.status === 200) event.waitUntil(cache.put(address, response.clone()).catch(() => {}))
  return response
}

// Po otevření hry se obrázky dalších cest stahují po jednom. Skladby se uloží, až když poprvé zahrají.
let filling = false
addEventListener('message', event => {
  if (event.data !== 'fill' || filling) return
  filling = true
  event.waitUntil((async () => {
    const cache = await caches.open(store)
    for (const name of later) if (!await cache.match(name)) await cache.add(name)
  })().catch(() => {}).then(() => { filling = false }))
})
