import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const assets = [
  // Award badges
  { url: "https://static.tildacdn.com/tild3863-3838-4863-b534-343663666531/062f0704-95e9-4d73-9.png", dest: "images/lvc-awards.png" },
  // About section images
  { url: "https://static.tildacdn.com/tild3835-6336-4738-a431-343435383065/2.png", dest: "images/lvc-about1.png" },
  { url: "https://static.tildacdn.com/tild3434-3864-4131-b131-373636636166/photo.svg", dest: "images/lvc-about-badge.svg" },
  // Genplan
  { url: "https://static.tildacdn.com/tild3636-6461-4332-b635-643732653032/_1.jpg", dest: "images/lvc-genplan.jpg" },
  // Architecture slider images
  { url: "https://static.tildacdn.com/tild3433-6664-4235-a339-306164373737/83037e82-11e4-4d53-a.png", dest: "images/lvc-arch1.png" },
  { url: "https://static.tildacdn.com/tild3633-3635-4632-a363-643462383534/d31a0fb1488370fa8a25.png", dest: "images/lvc-arch2.png" },
  { url: "https://static.tildacdn.com/tild3232-3134-4365-a164-383934626462/LVC_1_1_1_21.png", dest: "images/lvc-arch3.png" },
  // Ecology images
  { url: "https://static.tildacdn.com/tild3835-6336-4738-a431-343435383065/2.png", dest: "images/lvc-nature.png" },
  // Maps/location
  { url: "https://static.tildacdn.com/tild6332-3565-4064-b435-333336666664/Group_427322399.svg", dest: "images/lvc-map.svg" },
  // Developer section
  { url: "https://static.tildacdn.com/tild3863-3134-4566-b733-383636336631/poselok_goda_2icons_.png", dest: "images/lvc-poselok-goda.png" },
  // Tree logo icon
  { url: "https://static.tildacdn.com/tild6130-6433-4539-a166-323966346637/photo.svg", dest: "images/lvc-tree-icon.svg" },
  // Main logo with text from озеро-нажицы
  { url: "https://static.tildacdn.com/tild6637-3233-4639-b465-393032623465/logo.svg", dest: "images/logo-nazhitsy.svg" },
  // Hero render (the main cover image)
  { url: "https://static.tildacdn.com/tild3466-6237-4934-a330-633864633261/Frame_2085661652.svg", dest: "images/lvc-hero-bg.svg" },
];

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    const fullDest = path.join(publicDir, destPath);
    const dir = path.dirname(fullDest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (fs.existsSync(fullDest)) { console.log(`SKIP ${destPath}`); resolve(); return; }
    console.log(`GET  ${destPath}`);
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) { console.log(`FAIL ${destPath} (${res.statusCode})`); resolve(); return; }
      const stream = fs.createWriteStream(fullDest);
      res.pipe(stream);
      stream.on("finish", () => { stream.close(); console.log(`OK   ${destPath}`); resolve(); });
    }).on("error", (e) => { console.log(`ERR  ${destPath}: ${e.message}`); resolve(); });
  });
}

async function main() {
  console.log(`Downloading ${assets.length} LVC assets...`);
  for (let i = 0; i < assets.length; i += 4) {
    await Promise.all(assets.slice(i, i + 4).map(a => download(a.url, a.dest)));
  }
  console.log("Done!");
}

main();
