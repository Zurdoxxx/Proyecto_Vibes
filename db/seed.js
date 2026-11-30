/**
 * =========================================================
 * db/seed.js - Generador e Inicializador del Dataset H&M
 * =========================================================
 * Incluye las columnas en español solicitadas:
 *   - nombre_tipo_producto (antes product_type_name)
 *   - nombre_grupo_prenda  (antes product_group_name)
 * además del resto de columnas del esquema H&M de Kaggle
 * con valores traducidos al español para una lectura clara.
 */

const fs = require('fs');
const path = require('path');

function createRng(seed = 20261129) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateSyntheticDataset() {
  const rand = createRng(4202026);

  // Catálogo base en español inspirado en articles.csv de H&M
  const categoryTemplates = [
    { type: 'Pantalón', group: 'Prendas inferiores', garment: 'Pantalones', section: 'Colección Diaria Dama', index: 'Moda Dama', basePrice: 0.036, weight: 14, growthBias: 1.18, skuCount: 14 },
    { type: 'Vestido', group: 'Prenda completa', garment: 'Vestidos Dama', section: 'Colección Diaria Dama', index: 'Moda Dama', basePrice: 0.044, weight: 13, growthBias: 1.10, skuCount: 16 },
    { type: 'Suéter', group: 'Prendas superiores', garment: 'Tejido de punto', section: 'Casual Dama', index: 'Moda Dama', basePrice: 0.034, weight: 12, growthBias: 1.24, skuCount: 12 },
    { type: 'Playera', group: 'Prendas superiores', garment: 'Básicos algodón', section: 'Básicos Juvenil', index: 'Juvenil', basePrice: 0.017, weight: 15, growthBias: 1.28, skuCount: 11 },
    { type: 'Falda', group: 'Prendas inferiores', garment: 'Faldas', section: 'Tendencia Dama', index: 'Moda Dama', basePrice: 0.032, weight: 9, growthBias: 1.15, skuCount: 10 },
    { type: 'Jeans', group: 'Prendas inferiores', garment: 'Mezclilla', section: 'Mezclilla Juvenil', index: 'Juvenil', basePrice: 0.046, weight: 10, growthBias: 1.05, skuCount: 11 },
    { type: 'Blusa', group: 'Prendas superiores', garment: 'Blusas', section: 'Sastrería Dama', index: 'Moda Dama', basePrice: 0.033, weight: 8, growthBias: 0.78, skuCount: 13 },
    { type: 'Chamarra', group: 'Prendas superiores', garment: 'Abrigos y chamarras', section: 'Abrigos y Exteriores', index: 'Moda Caballero', basePrice: 0.068, weight: 6, growthBias: 0.85, skuCount: 9 },
    { type: 'Camisa', group: 'Prendas superiores', garment: 'Camisas', section: 'Casual Caballero', index: 'Moda Caballero', basePrice: 0.034, weight: 7, growthBias: 0.92, skuCount: 9 },
    { type: 'Sudadera', group: 'Prendas superiores', garment: 'Deportivo', section: 'Deportivo Dama', index: 'Deportivo', basePrice: 0.038, weight: 7, growthBias: 1.42, skuCount: 7 },
    { type: 'Leggings', group: 'Prendas inferiores', garment: 'Deportivo', section: 'Deportivo Dama', index: 'Deportivo', basePrice: 0.027, weight: 6, growthBias: 1.38, skuCount: 6 },
    { type: 'Cárdigan', group: 'Prendas superiores', garment: 'Tejido de punto', section: 'Casual Dama', index: 'Moda Dama', basePrice: 0.039, weight: 5, growthBias: 1.08, skuCount: 7 },
    { type: 'Short', group: 'Prendas inferiores', garment: 'Shorts', section: 'Básicos Juvenil', index: 'Juvenil', basePrice: 0.024, weight: 5, growthBias: 1.12, skuCount: 6 },
    { type: 'Blazer', group: 'Prendas superiores', garment: 'Sastrería formal', section: 'Formal Caballero', index: 'Moda Caballero', basePrice: 0.072, weight: 2.2, growthBias: 0.62, skuCount: 12 },
    { type: 'Body', group: 'Prenda completa', garment: 'Básicos bebé', section: 'Básicos Bebé', index: 'Infantil y Bebé', basePrice: 0.019, weight: 4.5, growthBias: 1.22, skuCount: 8 },
    { type: 'Bolso', group: 'Accesorios', garment: 'Accesorios y bolsos', section: 'Bolsos y Accesorios', index: 'Moda Dama', basePrice: 0.029, weight: 2.5, growthBias: 0.72, skuCount: 14 }
  ];

  const colours = [
    { name: 'Negro', weight: 28 },
    { name: 'Blanco', weight: 16 },
    { name: 'Azul marino', weight: 14 },
    { name: 'Beige', weight: 11 },
    { name: 'Gris', weight: 10 },
    { name: 'Rosa claro', weight: 8 },
    { name: 'Verde', weight: 7 },
    { name: 'Rojo', weight: 6 }
  ];

  const graphics = [
    { name: 'Liso', weight: 62 },
    { name: 'Estampado', weight: 14 },
    { name: 'Jaspeado', weight: 10 },
    { name: 'Rayas', weight: 8 },
    { name: 'Mezclilla', weight: 6 }
  ];

  function pickWeighted(items) {
    const total = items.reduce((s, it) => s + it.weight, 0);
    let r = rand() * total;
    for (const it of items) {
      r -= it.weight;
      if (r <= 0) return it;
    }
    return items[items.length - 1];
  }

  const indexGroupMap = {
    'Moda Dama': { code: 'A', no: 1 },
    'Infantil y Bebé': { code: 'G', no: 4 },
    'Juvenil': { code: 'D', no: 2 },
    'Moda Caballero': { code: 'F', no: 3 },
    'Deportivo': { code: 'S', no: 26 }
  };

  // 1. Generar artículos
  const articles = [];
  let artSeq = 100001;
  categoryTemplates.forEach((tpl, tplIdx) => {
    for (let i = 0; i < tpl.skuCount; i++) {
      const col = i === 0 ? colours[0] : pickWeighted(colours);
      const gfx = tpl.type === 'Jeans' ? { name: 'Mezclilla' } : pickWeighted(graphics);
      const idxMeta = indexGroupMap[tpl.index] || { code: 'A', no: 1 };
      const articleId = String(700000000 + artSeq++);
      articles.push({
        article_id: articleId,
        product_code: articleId.slice(0, 6),
        prod_name: `${tpl.type} ${col.name} #${i + 1}`,
        product_type_no: 250 + tplIdx,
        nombre_tipo_producto: tpl.type,
        nombre_grupo_prenda: tpl.group,
        graphical_appearance_no: 1010001,
        graphical_appearance_name: gfx.name,
        colour_group_code: 9,
        colour_group_name: col.name,
        department_no: 1600 + tplIdx,
        department_name: `Depto. ${tpl.garment}`,
        index_code: idxMeta.code,
        index_name: tpl.index,
        index_group_no: idxMeta.no,
        index_group_name: tpl.index,
        section_no: 10 + (tplIdx % 8),
        section_name: tpl.section,
        garment_group_no: 1000 + tplIdx,
        garment_group_name: tpl.garment,
        _basePrice: tpl.basePrice,
        _weight: tpl.weight / tpl.skuCount,
        _growthBias: tpl.growthBias
      });
    }
  });

  // 2. Generar clientes
  const customers = [];
  const ageBuckets = [
    { min: 18, max: 24, weight: 22, spendMul: 0.88 },
    { min: 25, max: 34, weight: 30, spendMul: 1.04 },
    { min: 35, max: 44, weight: 21, spendMul: 1.14 },
    { min: 45, max: 54, weight: 16, spendMul: 1.18 },
    { min: 55, max: 70, weight: 11, spendMul: 1.06 }
  ];

  for (let i = 0; i < 650; i++) {
    const ab = pickWeighted(ageBuckets);
    const age = Math.floor(ab.min + rand() * (ab.max - ab.min + 1));

    const rClub = rand();
    let clubStatus = 'ACTIVO';
    if (rClub > 0.91) clubStatus = 'ABANDONÓ CLUB';
    else if (rClub > 0.78) clubStatus = 'PRE-REGISTRO';

    let newsFreq = 'Ninguno';
    let fn = 0;
    if (clubStatus === 'ACTIVO') {
      const rNews = rand();
      if (rNews < 0.56) { newsFreq = 'Frecuente'; fn = 1; }
      else if (rNews < 0.72) { newsFreq = 'Mensual'; fn = 1; }
    } else if (clubStatus === 'PRE-REGISTRO' && rand() < 0.22) {
      newsFreq = 'Mensual';
      fn = 1;
    }

    const active = (clubStatus === 'ACTIVO' && rand() < 0.78) || (clubStatus === 'PRE-REGISTRO' && rand() < 0.35) ? 1 : 0;

    let freqWeight = 1;
    if (clubStatus === 'ACTIVO' && newsFreq === 'Frecuente') freqWeight = 4.2;
    else if (clubStatus === 'ACTIVO' && newsFreq === 'Mensual') freqWeight = 3.0;
    else if (clubStatus === 'ACTIVO') freqWeight = 2.2;
    else if (clubStatus === 'PRE-REGISTRO') freqWeight = 1.2;
    else freqWeight = 0.7;

    customers.push({
      customer_id: `cust_${String(i + 1).padStart(6, '0')}`,
      FN: fn,
      Active: active,
      club_member_status: clubStatus,
      fashion_news_frequency: newsFreq,
      age,
      postal_code: `2c${String(1000 + (i % 900))}`,
      _freqWeight: freqWeight,
      _spendMul: ab.spendMul
    });
  }

  // 3. Generar transacciones (2018-09-20 a 2020-09-22)
  const startMs = Date.UTC(2018, 8, 20);
  const endMs = Date.UTC(2020, 8, 22);
  const totalDays = Math.floor((endMs - startMs) / 86400000);
  const midMs = Date.UTC(2019, 8, 21);

  const transactions = [];
  const totalTx = 18000;

  for (let i = 0; i < totalTx; i++) {
    let dayOffset = Math.floor(rand() * (totalDays + 1));
    let dt = new Date(startMs + dayOffset * 86400000);
    const month = dt.getUTCMonth() + 1;
    if ((month === 2 || month === 9) && rand() < 0.25) {
      dayOffset = Math.floor(rand() * (totalDays + 1));
      dt = new Date(startMs + dayOffset * 86400000);
    }

    const isSecondHalf = dt.getTime() >= midMs;
    const t_dat = dt.toISOString().slice(0, 10);
    const dow = dt.getUTCDay();
    const isWeekend = dow === 0 || dow === 5 || dow === 6;

    const weightedArticles = articles.map((a) => ({
      ref: a,
      weight: a._weight * (isSecondHalf ? a._growthBias : 1)
    }));
    const art = pickWeighted(weightedArticles).ref;
    const cust = pickWeighted(customers.map((c) => ({ ref: c, weight: c._freqWeight }))).ref;

    const year = dt.getUTCFullYear();
    let onlineProb = 0.29;
    if (year === 2020 && dt.getUTCMonth() >= 2) onlineProb = 0.56;
    else if (year === 2019) onlineProb = 0.34;
    if (isWeekend) onlineProb -= 0.09;
    if (art.index_group_name === 'Juvenil' || art.index_group_name === 'Deportivo') onlineProb += 0.06;

    const sales_channel_id = rand() < onlineProb ? 2 : 1;

    const channelMul = sales_channel_id === 2 ? 1.07 : 0.97;
    const loyaltyMul = cust.club_member_status === 'ACTIVO' ? 1.05 : 0.95;
    const noise = 0.85 + rand() * 0.30;
    const price = Number((art._basePrice * channelMul * loyaltyMul * cust._spendMul * noise).toFixed(6));

    transactions.push({
      t_dat,
      customer_id: cust.customer_id,
      article_id: art.article_id,
      price,
      sales_channel_id
    });
  }

  return {
    articles: articles.map(({ _basePrice, _weight, _growthBias, ...rest }) => rest),
    customers: customers.map(({ _freqWeight, _spendMul, ...rest }) => rest),
    transactions
  };
}

function runAll(conn, sql) {
  return new Promise((resolve, reject) => {
    conn.run(sql, (err) => (err ? reject(err) : resolve()));
  });
}

function queryAll(conn, sql, params = []) {
  return new Promise((resolve, reject) => {
    conn.all(sql, ...params, (err, rows) => (err ? reject(err) : resolve(rows)));
  });
}

async function loadFromCsvIfPresent(conn, dataDir) {
  const articlesCsv = path.join(dataDir, 'articles.csv');
  const customersCsv = path.join(dataDir, 'customers.csv');
  const txCsv = path.join(dataDir, 'transactions_train.csv');

  if (fs.existsSync(articlesCsv) && fs.existsSync(customersCsv) && fs.existsSync(txCsv)) {
    console.log('* Detectados CSV oficiales de Kaggle en /data. Importando a DuckDB...');
    const esc = (p) => p.replace(/\\/g, '/').replace(/'/g, "''");
    await runAll(conn, `
      CREATE OR REPLACE TABLE articles AS
      SELECT *,
        product_type_name AS nombre_tipo_producto,
        product_group_name AS nombre_grupo_prenda
      FROM read_csv_auto('${esc(articlesCsv)}');
    `);
    await runAll(conn, `CREATE OR REPLACE TABLE customers AS SELECT * FROM read_csv_auto('${esc(customersCsv)}');`);
    await runAll(conn, `CREATE OR REPLACE TABLE transactions_train AS SELECT * FROM read_csv_auto('${esc(txCsv)}');`);
    console.log('* Importación de CSV de Kaggle completada.');
    return true;
  }
  return false;
}

async function ensureDuckDbInitialized(conn, dataDir) {
  const existing = await queryAll(
    conn,
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'main' AND table_name IN ('articles','customers','transactions_train');"
  );
  if (existing.length === 3) {
    const cnt = await queryAll(conn, 'SELECT COUNT(*) AS n FROM transactions_train');
    const cols = await queryAll(conn, 'DESCRIBE articles');
    const hasSpanishCols = cols.some((c) => c.column_name === 'nombre_tipo_producto') &&
      cols.some((c) => c.column_name === 'nombre_grupo_prenda');
    if (Number(cnt[0]?.n || 0) > 0 && hasSpanishCols) return;
  }

  const loadedCsv = await loadFromCsvIfPresent(conn, dataDir);
  if (loadedCsv) return;

  console.log('* Inicializando base DuckDB en español (nombre_tipo_producto, nombre_grupo_prenda)...');
  const data = generateSyntheticDataset();

  await runAll(conn, `
    CREATE OR REPLACE TABLE articles (
      article_id VARCHAR,
      product_code VARCHAR,
      prod_name VARCHAR,
      product_type_no INTEGER,
      nombre_tipo_producto VARCHAR,
      nombre_grupo_prenda VARCHAR,
      graphical_appearance_no INTEGER,
      graphical_appearance_name VARCHAR,
      colour_group_code INTEGER,
      colour_group_name VARCHAR,
      department_no INTEGER,
      department_name VARCHAR,
      index_code VARCHAR,
      index_name VARCHAR,
      index_group_no INTEGER,
      index_group_name VARCHAR,
      section_no INTEGER,
      section_name VARCHAR,
      garment_group_no INTEGER,
      garment_group_name VARCHAR
    );
  `);

  await runAll(conn, `
    CREATE OR REPLACE TABLE customers (
      customer_id VARCHAR,
      FN INTEGER,
      Active INTEGER,
      club_member_status VARCHAR,
      fashion_news_frequency VARCHAR,
      age INTEGER,
      postal_code VARCHAR
    );
  `);

  await runAll(conn, `
    CREATE OR REPLACE TABLE transactions_train (
      t_dat DATE,
      customer_id VARCHAR,
      article_id VARCHAR,
      price DOUBLE,
      sales_channel_id INTEGER
    );
  `);

  const q = (v) => (v === null || v === undefined ? 'NULL' : `'${String(v).replace(/'/g, "''")}'`);

  const artValues = data.articles.map((a) =>
    `(${q(a.article_id)},${q(a.product_code)},${q(a.prod_name)},${a.product_type_no},${q(a.nombre_tipo_producto)},${q(a.nombre_grupo_prenda)},${a.graphical_appearance_no},${q(a.graphical_appearance_name)},${a.colour_group_code},${q(a.colour_group_name)},${a.department_no},${q(a.department_name)},${q(a.index_code)},${q(a.index_name)},${a.index_group_no},${q(a.index_group_name)},${a.section_no},${q(a.section_name)},${a.garment_group_no},${q(a.garment_group_name)})`
  );
  await runAll(conn, `INSERT INTO articles VALUES ${artValues.join(',')};`);

  const custValues = data.customers.map((c) =>
    `(${q(c.customer_id)},${c.FN},${c.Active},${q(c.club_member_status)},${q(c.fashion_news_frequency)},${c.age},${q(c.postal_code)})`
  );
  await runAll(conn, `INSERT INTO customers VALUES ${custValues.join(',')};`);

  const batchSize = 1000;
  for (let i = 0; i < data.transactions.length; i += batchSize) {
    const slice = data.transactions.slice(i, i + batchSize);
    const txValues = slice.map((t) =>
      `(CAST(${q(t.t_dat)} AS DATE),${q(t.customer_id)},${q(t.article_id)},${t.price},${t.sales_channel_id})`
    );
    await runAll(conn, `INSERT INTO transactions_train VALUES ${txValues.join(',')};`);
  }

  console.log(`* Base DuckDB lista (${data.articles.length} artículos, ${data.customers.length} clientes, ${data.transactions.length} transacciones).`);
}

module.exports = {
  generateSyntheticDataset,
  loadFromCsvIfPresent,
  ensureDuckDbInitialized
};
