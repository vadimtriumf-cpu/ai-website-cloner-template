import https from "https";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const BASE = "https://ziggurat.club";

const assets = [
  // Hero video
  { url: "/upload/site_vids/vitrina_4.mp4", dest: "videos/hero.mp4" },
  { url: "/upload/iblock/480/50qo2kwnrde3ifgzzfc1c0brtwmh0ax7.jpg", dest: "images/hero-poster.jpg" },

  // Relax background
  { url: "/static/img/home/relax.webp", dest: "images/relax-bg.webp" },

  // Genplan
  { url: "/static/img/home/genplan1.jpg", dest: "images/genplan.jpg" },

  // Location SVG map
  { url: "/static/img/home/location.svg", dest: "images/location-map.svg" },

  // Terms purchase image
  { url: "/upload/resize_cache/iblock/597/1305_900_1/165bpphy8ykuc61y6tlc7lqpebgv16xw.jpg", dest: "images/terms-purchase.jpg" },

  // Life slider images
  { url: "/upload/iblock/d14/zq5u3r3nok8nift8xzz427q7cchaj3gi.JPG", dest: "images/life-live.jpg" },
  { url: "/upload/iblock/146/xo28r2fl232tymtou9k2pn6rngh8tkm3.jpg", dest: "images/life-breathe.jpg" },
  { url: "/upload/iblock/40a/gphgv8dgo12r4p8wgli6re518xyyxqw5.jpg", dest: "images/life-enjoy.jpg" },
  { url: "/upload/iblock/a78/dh57pftfnrlwefotjqk0kb6y4qnkucgx.jpg", dest: "images/life-contemplate.jpg" },

  // Premium slider images
  { url: "/upload/iblock/92b/k60weohf18db0bi4n1gxjja90e0a3sqn.jpg", dest: "images/premium-bath.jpg" },
  { url: "/upload/iblock/ec4/xhwr7xfbp6sgkrgvkk8e46qczrr3as16.jpg", dest: "images/premium-hotels.jpg" },
  { url: "/upload/iblock/f46/o3u1a58slo8q5ti5c4pods15hda7pixg.jpg", dest: "images/premium-spa.jpg" },
  { url: "/upload/iblock/90f/oesx9b9nwnkan8dctar3yf1n4kgsluic.jpg", dest: "images/premium-restaurants.jpg" },
  { url: "/upload/iblock/9a8/aezrv3myoyh02hte3rp9me4ptwek3q1a.jpg", dest: "images/premium-beach.jpg" },
  { url: "/upload/iblock/23d/m17j1dsav06cecxzpf0e4j8qjxb8nhdp.jpg", dest: "images/premium-yacht.jpg" },
  { url: "/upload/iblock/600/a20fwze98wq1rm13oioynpup23y2oi3o.jpg", dest: "images/premium-equestrian.jpg" },
  { url: "/upload/iblock/dee/knzxr378bn7hnrhe2yqs4jmy3pebjpkg.jpg", dest: "images/premium-ski.jpg" },
  { url: "/upload/iblock/d5f/oql6r8cd011m3ebd8ova43uliufdnn3p.jpg", dest: "images/premium-sports.jpg" },
  { url: "/upload/iblock/aaf/fvkz1cwep0qxmgadlxpidlekubtw1kt3.jpg", dest: "images/premium-kids.jpg" },

  // Architecture slider
  { url: "/upload/resize_cache/iblock/43f/1920_1080_1/r2767j51096tgl3e2l59uwrmrd804rh3.jpg", dest: "images/arch-chalet.jpg" },
  { url: "/upload/resize_cache/iblock/365/1920_1080_1/yeakob5t6e5nn5i4f7ndphqafucgeil0.jpg", dest: "images/arch-wright.jpg" },
  { url: "/upload/resize_cache/iblock/397/1920_1080_1/tjnbzj6bsk3fompl789zc1h7tebaj3pe.jpg", dest: "images/arch-hightech.jpg" },

  // News images (first 4)
  { url: "/upload/resize_cache/iblock/e11/1920_1080_1/0kws9jju138dexgyfym7ccbaalx607ps.JPG", dest: "images/news-1.jpg" },
  { url: "/upload/iblock/7f8/co30p46gen0x39jy4y73t71pt8e4ldob.jpg", dest: "images/news-2.jpg" },
  { url: "/upload/iblock/c42/ppebg69c8jw46virwyt0rm3qiiuhybr5.png", dest: "images/news-3.png" },
  { url: "/upload/iblock/da0/a47qhoy6ejamf7m8k988fcovzdfn95mt.png", dest: "images/news-4.png" },

  // Bottom video
  { url: "/static/video/video3.mp4", dest: "videos/bottom.mp4" },
];

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    const fullUrl = url.startsWith("http") ? url : BASE + url;
    const fullDest = path.join(publicDir, destPath);
    const dir = path.dirname(fullDest);

    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (fs.existsSync(fullDest)) { console.log(`SKIP ${destPath}`); resolve(); return; }

    const client = fullUrl.startsWith("https") ? https : http;
    console.log(`GET  ${destPath}`);

    client.get(fullUrl, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        console.log(`FAIL ${destPath} (${res.statusCode})`);
        resolve();
        return;
      }
      const stream = fs.createWriteStream(fullDest);
      res.pipe(stream);
      stream.on("finish", () => { stream.close(); console.log(`OK   ${destPath}`); resolve(); });
    }).on("error", (e) => { console.log(`ERR  ${destPath}: ${e.message}`); resolve(); });
  });
}

async function main() {
  console.log(`Downloading ${assets.length} assets...`);
  const batch = 4;
  for (let i = 0; i < assets.length; i += batch) {
    await Promise.all(assets.slice(i, i + batch).map(a => download(a.url, a.dest)));
  }
  console.log("Done!");
}

main();
