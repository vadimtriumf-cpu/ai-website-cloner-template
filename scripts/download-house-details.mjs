import https from "https";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const slugs = [
  "lvc-1","lvc-2","lvc-3","lvc-3-max","lvc-4","lvc-5","lvc-6","lvc-7","lvc-9",
  "lvc-10","lvc-11","lvc-12","lvc-13","lvc-14","lvc-15","lvc-25",
  "lvc-82","lvc-87","lvc-119","lvc-122","lvc-125","lvc-129","lvc-130","lvc-131","lvc-132"
];

function fetchPage(slug) {
  return new Promise((resolve, reject) => {
    https.get(`https://l-v-c.ru/${slug}`, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const loc = res.headers.location.startsWith("http") ? res.headers.location : `https://l-v-c.ru${res.headers.location}`;
        https.get(loc, { headers: { "User-Agent": "Mozilla/5.0" } }, (res2) => {
          let data = "";
          res2.on("data", chunk => data += chunk);
          res2.on("end", () => resolve(data));
        }).on("error", reject);
        return;
      }
      let data = "";
      res.on("data", chunk => data += chunk);
      res.on("end", () => resolve(data));
    }).on("error", reject);
  });
}

function download(url, destPath) {
  return new Promise((resolve) => {
    const fullDest = path.join(publicDir, destPath);
    if (fs.existsSync(fullDest) && fs.statSync(fullDest).size > 500) {
      console.log(`  SKIP ${destPath}`);
      resolve();
      return;
    }
    const dir = path.dirname(fullDest);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location, destPath).then(resolve);
        return;
      }
      if (res.statusCode !== 200) { console.log(`  FAIL ${destPath} (${res.statusCode})`); resolve(); return; }
      const stream = fs.createWriteStream(fullDest);
      res.pipe(stream);
      stream.on("finish", () => { stream.close(); console.log(`  OK   ${destPath}`); resolve(); });
    }).on("error", () => { console.log(`  ERR  ${destPath}`); resolve(); });
  });
}

async function processHouse(slug) {
  console.log(`\n--- ${slug} ---`);
  try {
    const html = await fetchPage(slug);

    // Find ALL tildacdn image URLs in the page (jpg, png, webp only)
    const allUrls = [...html.matchAll(/https:\/\/static\.tildacdn\.com\/[^\s"'<>]+\.(jpg|png|webp)/g)]
      .map(m => m[0]);
    const unique = [...new Set(allUrls)];

    // Filter out icons, logos, SVGs — keep only house photos and plans
    const houseImgs = unique.filter(u =>
      !u.includes("icon-dark") &&
      !u.includes("poselok_goda") &&
      !u.includes("Frame_") &&
      u.length > 60
    );

    // Separate: plan images typically have "plan" or specific patterns, or are PNG floor plans
    // Gallery images are the first few (typically 3-6 photos)
    // The plan is usually a large PNG with floor layout
    // Heuristic: data-original images come before plan background-images in HTML

    // Find data-original images specifically (gallery photos)
    const galleryUrls = [...html.matchAll(/data-original=\\?"([^"\\]+\.(jpg|png|webp))\\?"/g)]
      .map(m => m[1]);
    const gallery = [...new Set(galleryUrls)];

    // Find background-image plan (usually contains floor plan)
    const planUrls = [...html.matchAll(/background-image:\s*url\((?:&quot;|\\?"|')?([^&"')\\]+\.(png|jpg))(?:&quot;|\\?"|')?\)/g)]
      .map(m => m[1]);
    const plans = [...new Set(planUrls)].filter(u =>
      !u.includes("Frame_") && !u.includes("photo.svg")
    );

    // If no gallery from data-original, try houseImgs minus plans
    const finalGallery = gallery.length > 0 ? gallery : houseImgs.filter(u => !plans.includes(u));
    const finalPlans = plans.length > 0 ? plans : houseImgs.filter(u => u.includes(".png") && !finalGallery.includes(u));

    console.log(`  gallery: ${finalGallery.length}, plans: ${finalPlans.length}, total imgs: ${houseImgs.length}`);

    const downloads = [];

    // Download 2nd gallery image
    if (finalGallery.length > 1) {
      const url = finalGallery[1];
      const ext = url.match(/\.(webp|jpg|png)$/)?.[1] || "jpg";
      downloads.push(download(url, `images/houses/${slug}-2.${ext}`));
    }

    // Download 3rd gallery image
    if (finalGallery.length > 2) {
      const url = finalGallery[2];
      const ext = url.match(/\.(webp|jpg|png)$/)?.[1] || "jpg";
      downloads.push(download(url, `images/houses/${slug}-3.${ext}`));
    }

    // Download first plan
    if (finalPlans.length > 0) {
      const url = finalPlans[0];
      const ext = url.match(/\.(webp|jpg|png)$/)?.[1] || "jpg";
      downloads.push(download(url, `images/houses/${slug}-plan.${ext}`));
    }

    await Promise.all(downloads);

    return {
      slug,
      galleryCount: finalGallery.length,
      planCount: finalPlans.length,
      hasGallery2: finalGallery.length > 1,
      hasGallery3: finalGallery.length > 2,
      hasPlan: finalPlans.length > 0,
      gallery2ext: finalGallery.length > 1 ? (finalGallery[1].match(/\.(webp|jpg|png)$/)?.[1]) : null,
      gallery3ext: finalGallery.length > 2 ? (finalGallery[2].match(/\.(webp|jpg|png)$/)?.[1]) : null,
      planExt: finalPlans.length > 0 ? (finalPlans[0].match(/\.(webp|jpg|png)$/)?.[1]) : null,
    };
  } catch (e) {
    console.log(`  ERROR: ${e.message}`);
    return { slug, error: e.message };
  }
}

async function main() {
  console.log(`Processing ${slugs.length} houses...`);
  const results = [];
  for (let i = 0; i < slugs.length; i += 3) {
    const batch = slugs.slice(i, i + 3);
    const r = await Promise.all(batch.map(processHouse));
    results.push(...r);
  }

  fs.writeFileSync(
    path.join(__dirname, "house-manifest.json"),
    JSON.stringify(results, null, 2)
  );
  console.log(`\nDone! Manifest: scripts/house-manifest.json`);
}

main();
