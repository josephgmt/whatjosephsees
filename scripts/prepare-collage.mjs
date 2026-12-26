// Crée des copies légères des images de « Images collage/ » dans src/assets/collage/.
// À relancer après avoir ajouté une image : node scripts/prepare-collage.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const from = 'Images collage';
const to = 'src/assets/collage';
fs.mkdirSync(to, { recursive: true });

// Pochettes carrées livrées avec des bandes noires : on ne garde que le carré central.
const squareCrop = ['music-happy-soup-baxter-dury', 'music-labyrinthe-feu-chatterton'];

const files = fs.readdirSync(from).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));
await Promise.all(files.map(async (file) => {
  const slug = path.parse(file).name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const size = squareCrop.includes(slug)
    ? { width: 630, height: 630, fit: 'cover' }
    : { width: 800, height: 1000, fit: 'inside', withoutEnlargement: true };
  const info = await sharp(path.join(from, file)).rotate().resize(size)
    .webp({ quality: 78 }).toFile(path.join(to, `${slug}.webp`));
  console.log(slug, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} Ko`);
}));
