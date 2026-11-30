const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..');
const HISTORY_PATH = path.join(OUT_DIR, 'dwh_real_history.json');
const CSV_PATH = path.join(OUT_DIR, 'prendas_catalogo.csv');
const CONV_PATH = path.join(OUT_DIR, 'datos_conversaciones.csv');

const TARGET = 500;
const QUOTAS = {
  'Prenda Superior': 170,
  'Prenda Inferior': 110,
  'Cuerpo Completo': 60,
  'Abrigo / Exterior': 60,
  'Accesorios': 100
};
const GENDER_SHARE = { femenino: 0.45, masculino: 0.35, unisex: 0.20 };

const history = JSON.parse(fs.readFileSync(HISTORY_PATH, 'utf8'));
const allItems = [...(history.catalogo || [])];

// Ordenar por unidades vendidas (descendente)
allItems.sort((a, b) => (Number(b.unidades_vendidas_dwh) || 0) - (Number(a.unidades_vendidas_dwh) || 0));

const featuredCodes = new Set([
  '0108775015', '0189626001', '0445358009', '0176209023',
  '0189955076', '0118458003', '0393993002', '0382468007',
  '0203595034', '0150959011', '0241590001', '0241436001'
]);

Object.values(history.clientes || {}).forEach((cdata) => {
  if (cdata.id_articulo_actual) {
    featuredCodes.add(String(cdata.id_articulo_actual).padStart(10, '0'));
  }
  (cdata.historial_hechos_ventas || []).forEach((tx) => {
    if (tx.id_articulo) {
      featuredCodes.add(String(tx.id_articulo).padStart(10, '0'));
    }
  });
});

const selected = new Map();
const counts = {};
const incCount = (tp, gen) => {
  const k = `${tp}|${gen}`;
  counts[k] = (counts[k] || 0) + 1;
};
const getCount = (tp, gen) => counts[`${tp}|${gen}`] || 0;

// 1) Incluir todas las prendas compradas por los 15 clientes reales + artículos destacados
for (const item of allItems) {
  const code = String(item.id_articulo).padStart(10, '0');
  if (featuredCodes.has(code) && selected.size < TARGET) {
    selected.set(code, item);
    incCount(item.tipo_prenda, item.genero);
  }
}

// 2) Llenar cuotas balanceadas por tipo de prenda y género con los más vendidos
const leftovers = [];
for (const item of allItems) {
  if (selected.size >= TARGET) break;
  const code = String(item.id_articulo).padStart(10, '0');
  if (selected.has(code)) continue;
  const tp = item.tipo_prenda || 'Prenda Superior';
  const gen = item.genero || 'unisex';
  const quota = Math.floor((QUOTAS[tp] || 100) * (GENDER_SHARE[gen] || 0.25));
  if (getCount(tp, gen) >= quota) {
    leftovers.push(item);
    continue;
  }
  selected.set(code, item);
  incCount(tp, gen);
}

// 3) Completar exactamente a 500 con los más vendidos restantes
for (const item of leftovers) {
  if (selected.size >= TARGET) break;
  const code = String(item.id_articulo).padStart(10, '0');
  if (!selected.has(code)) {
    selected.set(code, item);
    incCount(item.tipo_prenda, item.genero);
  }
}

const catalogList = Array.from(selected.values()).slice(0, TARGET);
console.log(`Catálogo reducido exitosamente a ${catalogList.length} artículos reales con foto.`);

const byType = {};
const byGender = {};
catalogList.forEach((it) => {
  byType[it.tipo_prenda] = (byType[it.tipo_prenda] || 0) + 1;
  byGender[it.genero] = (byGender[it.genero] || 0) + 1;
});
console.log('Por tipo de prenda:', byType);
console.log('Por género:', byGender);

// Guardar prendas_catalogo.csv (500 registros)
const cols = [
  'id_articulo', 'nombre', 'categoria_dwh', 'tipo_prenda',
  'urbano', 'llamativo', 'oscuro', 'comodo', 'precio_mxn',
  'imagen', 'genero_dwh', 'color_dwh', 'apariencia_dwh',
  'tipo_producto_dwh', 'seccion_dwh', 'unidades_vendidas_dwh'
];

const escapeCsv = (val) => {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
};

const csvLines = [cols.join(',')];
for (const it of catalogList) {
  csvLines.push(cols.map((c) => escapeCsv(it[c])).join(','));
}
fs.writeFileSync(CSV_PATH, csvLines.join('\n') + '\n', 'utf8');

// Actualizar dwh_real_history.json con las 500 prendas
history.catalogo = catalogList;
fs.writeFileSync(HISTORY_PATH, JSON.stringify(history, null, 1), 'utf8');
console.log('Archivos prendas_catalogo.csv y dwh_real_history.json actualizados con 500 artículos.');
