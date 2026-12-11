#!/usr/bin/env node
// Recadre la photo Pexels du tisserand (src/assets/photos/source/tisserand-kente.jpg, 1600 × 2400)
// en plusieurs versions. Le visage du tisserand est laissé hors champ.
// Usage : node scripts/prepare-photos.mjs   (à relancer seulement après un nouveau téléchargement)
import sharp from 'sharp';

const src = 'src/assets/photos/source/tisserand-kente.jpg';
const out = 'src/assets/photos/';
const crops = [
  // Héros sur ordinateur : lisses, fils et mains, en bande large.
  { file: 'heros-large.jpg', left: 0, top: 820, width: 1600, height: 820 },
  // Héros sur téléphone : portrait, du métier jusqu'aux genoux.
  { file: 'heros-haut.jpg', left: 0, top: 700, width: 1150, height: 1700 },
  // Pastille tissée : gros plan des fils blancs et verts.
  { file: 'pastille-fils.jpg', left: 120, top: 1240, width: 720, height: 300, resize: 360 },
  // Carte de contact finale : fils, navette et main.
  { file: 'contact-fils.jpg', left: 0, top: 1150, width: 1600, height: 760 },
];

for (const c of crops) {
  let img = sharp(src).extract({ left: c.left, top: c.top, width: c.width, height: c.height });
  if (c.resize) img = img.resize({ width: c.resize });
  await img.jpeg({ quality: 82, mozjpeg: true }).toFile(out + c.file);
  console.log('✓', c.file);
}
