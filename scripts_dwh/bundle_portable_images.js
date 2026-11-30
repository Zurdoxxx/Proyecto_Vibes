const fs = require('fs');
const path = require('path');

const WEB_DIR = path.join(__dirname, '..');
const SRC_IMAGES = path.join(WEB_DIR, '..', 'images');
const DEST_IMAGES = path.join(WEB_DIR, 'public', 'hm_images');
const HISTORY_PATH = path.join(WEB_DIR, 'dwh_real_history.json');

const codes = new Set([
  '0108775015', '0189626001', '0445358009', '0176209023',
  '0189955076', '0118458003', '0393993002', '0382468007',
  '0203595034', '0150959011', '0241590001', '0241436001',
  '0790096001', '0824995001', '0732573008', '0740498001'
]);

const history = JSON.parse(fs.readFileSync(HISTORY_PATH, 'utf8'));
(history.catalogo || []).forEach((it) => {
  if (it.id_articulo) codes.add(String(it.id_articulo).padStart(10, '0'));
});
Object.values(history.clientes || {}).forEach((c) => {
  if (c.id_articulo_actual) codes.add(String(c.id_articulo_actual).padStart(10, '0'));
  (c.historial_hechos_ventas || []).forEach((tx) => {
    if (tx.id_articulo) codes.add(String(tx.id_articulo).padStart(10, '0'));
  });
});

let copied = 0;
let totalBytes = 0;
for (const code of codes) {
  const sub = code.slice(0, 3);
  const src = path.join(SRC_IMAGES, sub, `${code}.jpg`);
  const dstDir = path.join(DEST_IMAGES, sub);
  const dst = path.join(dstDir, `${code}.jpg`);
  if (fs.existsSync(src)) {
    fs.mkdirSync(dstDir, { recursive: true });
    fs.copyFileSync(src, dst);
    totalBytes += fs.statSync(dst).size;
    copied++;
  }
}

console.log(`Copiadas ${copied} imágenes reales dentro de web_dwh_ml/public/hm_images (${(totalBytes / (1024 * 1024)).toFixed(2)} MB)`);
