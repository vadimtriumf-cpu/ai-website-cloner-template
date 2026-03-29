import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const houses = [
  { slug: "lvc-1", img: "https://static.tildacdn.com/tild3137-3138-4231-b436-303234393163/brus-01-1jpg.webp" },
  { slug: "lvc-10", img: "https://static.tildacdn.com/stor6332-3563-4934-b330-633062303835/19860955.jpg" },
  { slug: "lvc-11", img: "https://static.tildacdn.com/stor3964-3462-4965-b866-376635363433/99952014.jpg" },
  { slug: "lvc-119", img: "https://static.tildacdn.com/stor6461-3561-4566-b037-336634336335/11473010.jpg" },
  { slug: "lvc-12", img: "https://static.tildacdn.com/stor6136-6438-4562-a634-616430646637/46557147.jpg" },
  { slug: "lvc-122", img: "https://static.tildacdn.com/stor6430-3033-4135-b865-633634326362/93377127.jpg" },
  { slug: "lvc-125", img: "https://static.tildacdn.com/stor3165-3239-4639-b630-663833363064/28546591.jpg" },
  { slug: "lvc-129", img: "https://static.tildacdn.com/stor3531-6465-4330-b336-363431363864/97651783.jpg" },
  { slug: "lvc-13", img: "https://static.tildacdn.com/stor3433-6364-4261-b439-613961356337/42222116.jpg" },
  { slug: "lvc-130", img: "https://static.tildacdn.com/stor6563-6534-4637-b730-313030376666/56988127.jpg" },
  { slug: "lvc-131", img: "https://static.tildacdn.com/stor6438-3232-4233-b261-663239373533/23539457.jpg" },
  { slug: "lvc-132", img: "https://static.tildacdn.com/stor3237-3836-4239-a462-366230623438/95590637.jpg" },
  { slug: "lvc-14", img: "https://static.tildacdn.com/stor3661-6537-4861-b366-643938396261/27878009.jpg" },
  { slug: "lvc-15", img: "https://static.tildacdn.com/stor3261-6533-4436-b234-626163653065/61574729.jpg" },
  { slug: "lvc-2", img: "https://static.tildacdn.com/tild3961-6637-4035-b862-633263353064/brus-02-1.webp" },
  { slug: "lvc-25", img: "https://static.tildacdn.com/stor3137-3836-4933-b036-316363663564/97082574.jpg" },
  { slug: "lvc-3", img: "https://static.tildacdn.com/tild6534-3337-4766-b330-313265653961/brus-03-1.webp" },
  { slug: "lvc-3-max", img: "https://static.tildacdn.com/stor3164-3134-4963-b466-363339616130/35427937.jpg" },
  { slug: "lvc-4", img: "https://static.tildacdn.com/tild3236-6464-4238-b939-353163383035/brus-04-1.webp" },
  { slug: "lvc-5", img: "https://static.tildacdn.com/stor3562-3432-4061-a238-356131353066/83754773.jpg" },
  { slug: "lvc-6", img: "https://static.tildacdn.com/stor6564-6336-4266-a136-396130363564/97927735.jpg" },
  { slug: "lvc-7", img: "https://static.tildacdn.com/stor6661-3665-4963-b236-303463343563/95044098.jpg" },
  { slug: "lvc-82", img: "https://static.tildacdn.com/stor3834-3263-4635-b365-323362636530/23506461.jpg" },
  { slug: "lvc-87", img: "https://static.tildacdn.com/stor6336-6166-4461-b538-643232333962/91953908.jpg" },
  { slug: "lvc-9", img: "https://static.tildacdn.com/stor6536-3566-4839-b237-373932356266/24660099.jpg" },
];

function download(url, destPath) {
  return new Promise((resolve) => {
    const fullDest = path.join(publicDir, destPath);
    const dir = path.dirname(fullDest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    if (fs.existsSync(fullDest)) { console.log(`SKIP ${destPath}`); resolve(); return; }
    console.log(`GET  ${destPath}`);
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location, destPath).then(resolve);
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
  console.log(`Downloading ${houses.length} house images...`);
  for (let i = 0; i < houses.length; i += 5) {
    await Promise.all(houses.slice(i, i + 5).map(h => {
      const ext = h.img.endsWith('.webp') ? 'webp' : 'jpg';
      return download(h.img, `images/houses/${h.slug}.${ext}`);
    }));
  }
  console.log("Done!");
}

main();
