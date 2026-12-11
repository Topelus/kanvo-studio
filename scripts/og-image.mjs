// Génère public/og-default.jpg (1200 × 630), l'aperçu affiché quand on partage le site sur WhatsApp, Facebook, LinkedIn.
// Même composition que le héros : fond indigo, carte-photo arrondie (tisserand), mot « tissés ».
// Usage : npm run og
import sharp from 'sharp';

const W = 1200, H = 630, M = 18, R = 34;
const photo = await sharp('src/assets/photos/heros-large.jpg')
  .resize(W - 2 * M, H - 2 * M, { fit: 'cover', position: 'centre' })
  .toBuffer();
const mask = Buffer.from(`<svg width="${W - 2 * M}" height="${H - 2 * M}"><rect width="100%" height="100%" rx="${R}" fill="#fff"/></svg>`);
const card = await sharp(photo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();

const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect x="${M}" y="${M}" width="${W - 2 * M}" height="${H - 2 * M}" rx="${R}" fill="#1f2a44" fill-opacity="0.62"/>
  <text x="80" y="110" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#fbf8f3">Kanvo <tspan fill="#d9822b">Studio</tspan></text>
  <text x="80" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="600" fill="#fbf8f3">Des sites web</text>
  <text x="70" y="410" font-family="Segoe UI, Arial, sans-serif" font-size="190" font-weight="800" letter-spacing="-8" fill="#fbf8f3">tissés</text>
  <text x="80" y="480" font-family="Segoe UI, Arial, sans-serif" font-size="32" fill="#fbf8f3">sur mesure pour les écoles, incubateurs et promoteurs du Bénin</text>
  <rect x="80" y="520" width="390" height="62" rx="31" fill="#d9822b"/>
  <text x="275" y="561" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="700" fill="#1f2a44">Audit gratuit · Cotonou</text>
</svg>`);

await sharp({ create: { width: W, height: H, channels: 3, background: '#1f2a44' } })
  .composite([{ input: card, left: M, top: M }, { input: text, left: 0, top: 0 }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/og-default.jpg');
console.log('public/og-default.jpg généré');
