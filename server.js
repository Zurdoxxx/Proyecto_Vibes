const tf = require('@tensorflow/tfjs');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const express = require('express');
const bodyParser = require('body-parser');
const natural = require('natural');
const stopword = require('stopword');
const { PCA } = require('ml-pca');
const skmeans = require('skmeans');
const Recommender = require('./rl_model');
const { createFallbackEngine } = require('./db/fallback');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/hm_images', express.static(path.join(__dirname, 'public', 'hm_images')));
app.use('/hm_images', express.static(path.join(__dirname, '..', 'images')));

// ============================================================================
// 1. MOTOR ANALÍTICO BI (TABLERO DE 9 GRÁFICAS H&M - APARTADOS 1, 2 Y 3)
// ============================================================================
const biEngine = createFallbackEngine();
const motorNombre = 'DuckDB / Motor Analítico H&M en Español';

function computeMidDate(fechaDesde = '2018-09-20', fechaHasta = '2020-09-22') {
  const d1 = Date.parse(`${fechaDesde || '2018-09-20'}T00:00:00Z`);
  const d2 = Date.parse(`${fechaHasta || '2020-09-22'}T00:00:00Z`);
  if (Number.isNaN(d1) || Number.isNaN(d2) || d2 <= d1) return '2019-09-21';
  return new Date(Math.floor((d1 + d2) / 2)).toISOString().slice(0, 10);
}

app.get('/api/estado', (req, res) => res.json({ motor: motorNombre }));
app.get('/api/filtros', (req, res) => res.json(biEngine.getFiltros()));
app.get('/api/kpis-sidebar', (req, res) => res.json(biEngine.getKpisSidebar()));

app.get('/api/apartado1/resumen', (req, res) => res.json(biEngine.getApartado1Resumen(req.query)));
app.get('/api/apartado1/top-prendas', (req, res) => res.json(biEngine.getTopPrendas(req.query)));
app.get('/api/apartado1/segmentos', (req, res) => res.json(biEngine.getSegmentos(req.query)));
app.get('/api/apartado1/colores', (req, res) => res.json(biEngine.getColores(req.query)));

app.get('/api/apartado2/resumen', (req, res) => res.json(biEngine.getApartado2Resumen(req.query)));
app.get('/api/apartado2/evolucion', (req, res) => res.json(biEngine.getEvolucion(req.query)));
app.get('/api/apartado2/canales', (req, res) => res.json(biEngine.getCanales(req.query)));
app.get('/api/apartado2/dias-semana', (req, res) => res.json(biEngine.getDiasSemana(req.query)));

app.get('/api/apartado3/matriz-portafolio', (req, res) => res.json(biEngine.getMatrizPortafolio(req.query)));
app.get('/api/apartado3/crecimiento-secciones', (req, res) => {
  const midDate = computeMidDate(req.query.fechaDesde, req.query.fechaHasta);
  res.json(biEngine.getCrecimientoSecciones(req.query, midDate));
});
app.get('/api/apartado3/retorno-lealtad', (req, res) => res.json(biEngine.getRetornoLealtad(req.query)));
app.get('/api/apartado3/resumen', (req, res) => {
  const midDate = computeMidDate(req.query.fechaDesde, req.query.fechaHasta);
  const secciones = biEngine.getCrecimientoSecciones(req.query, midDate);
  const lealtad = biEngine.getRetornoLealtad(req.query);
  const topGrow = secciones[0];
  const topDrop = secciones[secciones.length - 1];
  res.json({
    mayor_crecimiento: topGrow ? `${topGrow.section_name} (${topGrow.variacion_pct >= 0 ? '+' : ''}${topGrow.variacion_pct}%)` : '--',
    menor_crecimiento: topDrop ? `${topDrop.section_name} (${topDrop.variacion_pct >= 0 ? '+' : ''}${topDrop.variacion_pct}%)` : '--',
    mejor_segmento_lealtad: lealtad[0]?.segmento || '--'
  });
});

// ============================================================================
// 2. MODELO DE MACHINE LEARNING DEL PROFESOR (rl_model.js + recommend.js)
//    100% ENLAZADO A LA BASE DE DATOS REAL DE H&M (Hechos_Ventas, Dim_Cliente, Dim_Articulo)
// ============================================================================
const CLIENTES_CSV = path.join(__dirname, 'clientes_preferencias.csv');
const PRENDAS_CSV = path.join(__dirname, 'prendas_catalogo.csv');
const DWH_HISTORY_JSON = path.join(__dirname, 'dwh_real_history.json');

const stateSpace = 4; // 4 preferencias binarias [0/1]: urbano, llamativo, oscuro, comodo
let actionSpace = 500;
let recommender = null;
let recommenderTrained = false;
let trainingQueue = Promise.resolve();

let clientes = [];
let prendasCatalogo = [];
let dwhRealHistory = { clientes: {}, catalogo: [] };

function cargarHistorialRealDwh() {
  try {
    if (fs.existsSync(DWH_HISTORY_JSON)) {
      dwhRealHistory = JSON.parse(fs.readFileSync(DWH_HISTORY_JSON, 'utf8'));
    }
  } catch (e) {
    console.error('Error leyendo dwh_real_history.json:', e.message);
  }
}

function cargarCatalogoPrendas() {
  return new Promise((resolve) => {
    const list = [];
    let idx = 0;
    fs.createReadStream(PRENDAS_CSV)
      .pipe(csv())
      .on('data', (row) => {
        const idArticulo = String(row.id_articulo || '0108775015').padStart(10, '0');
        const generoRaw = (row.genero_dwh || '').toLowerCase();
        const generoNorm = generoRaw.includes('caballero')
          ? 'masculino'
          : generoRaw.includes('dama')
            ? 'femenino'
            : 'unisex';

        list.push({
          id: idx,
          product_id: idArticulo,
          id_articulo: idArticulo,
          titulo: row.nombre || row.titulo || `Prenda H&M #${idArticulo}`,
          categoria_dwh: row.categoria_dwh || 'Prenda Superior',
          tipo_producto_dwh: row.tipo_producto_dwh || 'Prenda',
          tipo_prenda: row.tipo_prenda || 'Prenda Superior',
          genero_dwh: row.genero_dwh || 'Divided (Juvenil)',
          genero: generoNorm,
          color_dwh: row.color_dwh || 'Negro',
          apariencia_dwh: row.apariencia_dwh || 'Liso / Sólido',
          seccion_dwh: row.seccion_dwh || '',
          unidades_vendidas: Number(row.unidades_vendidas_dwh) || 0,
          precio: Number(row.precio_mxn || row.precio || 399),
          imagen: row.imagen || `/hm_images/${idArticulo.slice(0, 3)}/${idArticulo}.jpg`,
          etiquetas: [row.urbano, row.llamativo, row.oscuro, row.comodo].map((x) => Number(x) || 0)
        });
        idx += 1;
      })
      .on('end', () => {
        prendasCatalogo = list;
        actionSpace = Math.max(12, prendasCatalogo.length);
        recommender = new Recommender(stateSpace, actionSpace);
        console.log(`Catálogo real Dim_Articulo cargado desde prendas_catalogo.csv: ${prendasCatalogo.length} prendas reales con foto H&M`);
        resolve();
      });
  });
}

function cargarClientesPreferencias() {
  return new Promise((resolve) => {
    const list = [];
    fs.createReadStream(CLIENTES_CSV)
      .pipe(csv())
      .on('data', (row) => {
        const cSk = String(row.cliente_sk || row.id || '').trim();
        if (cSk && row.nombre) {
          const histObj = dwhRealHistory.clientes?.[cSk] || null;
          const generoRaw = (row.genero || 'Mujer').toLowerCase();
          const generoNorm = generoRaw.includes('hombre') || generoRaw.includes('masculino') ? 'masculino' : 'femenino';

          // Map real Hechos_Ventas transactions
          const realPurchases = (histObj?.historial_hechos_ventas || []).map((tx, i) => ({
            orderId: `HM-${String(tx.fecha).replace(/-/g, '')}-${i + 1}`,
            date: tx.fecha,
            productId: tx.id_articulo,
            id_articulo: tx.id_articulo,
            articulo_sk: tx.articulo_sk,
            name: `${tx.nombre_producto} (${tx.nombre_tipo_producto})`,
            prod_name: tx.nombre_producto,
            tipo_producto: tx.nombre_tipo_producto,
            grupo_producto: tx.nombre_grupo_producto,
            tipo_prenda: tx.tipo_prenda,
            color: tx.nombre_grupo_color,
            apariencia: tx.nombre_apariencia_grafica,
            division: tx.nombre_grupo_indice,
            seccion: tx.nombre_seccion,
            price: tx.precio_mxn,
            precio_dwh: tx.precio_unitario_dwh,
            qty: tx.cantidad,
            channel: tx.nombre_canal,
            image: tx.imagen,
            flags: tx.flags
          }));

          list.push({
            id: cSk,
            cliente_sk: Number(cSk),
            id_cliente: row.id_cliente || histObj?.id_cliente || '',
            nombre: row.nombre,
            name: row.nombre,
            email: (row.email || '').trim().toLowerCase(),
            password: row.password || '123456',
            genero: generoNorm,
            genero_label: row.genero || (generoNorm === 'masculino' ? 'Hombre' : 'Mujer'),
            age: Number(row.edad) || histObj?.edad_imputada || 25,
            club: row.estado_club || histObj?.estado_miembro_club || 'ACTIVO',
            frecuencia_noticias: histObj?.frecuencia_noticias_moda || 'Regularmente',
            status: 'Activo',
            role: 'cliente',
            preferences: [row.urbano, row.llamativo, row.oscuro, row.comodo].map((x) => Number(x) || 0),
            ratios_reales_dwh: histObj?.preferencias_calculadas_dwh?.ratios_reales || null,
            tipo_prenda: row.tipo_prenda || histObj?.tipo_prenda_frecuente || 'Prenda Superior',
            prenda_actual: row.prenda_actual || histObj?.prenda_actual || '',
            id_articulo_actual: String(row.id_articulo_actual || histObj?.id_articulo_actual || '0108775015').padStart(10, '0'),
            total_compras_dwh: Number(row.total_compras_dwh || histObj?.total_transacciones_dwh || realPurchases.length),
            purchases: realPurchases
          });
        }
      })
      .on('end', () => {
        clientes = list;
        console.log(`Clientes reales Dim_Cliente cargados desde clientes_preferencias.csv: ${clientes.length}`);
        resolve();
      });
  });
}

function guardarClientesEnCsv() {
  const header = 'cliente_sk,id_cliente,nombre,email,genero,edad,urbano,llamativo,oscuro,comodo,tipo_prenda,prenda_actual,id_articulo_actual,estado_club,total_compras_dwh';
  const lines = clientes.map((c) => {
    const safeName = String(c.nombre || c.name).replace(/,/g, '');
    const safePrenda = String(c.prenda_actual || '').replace(/,/g, '');
    return [
      c.cliente_sk || c.id,
      c.id_cliente || 'nuevo_registro_web',
      safeName,
      c.email,
      c.genero_label || (c.genero === 'masculino' ? 'Hombre' : 'Mujer'),
      c.age || 25,
      c.preferences[0] || 0,
      c.preferences[1] || 0,
      c.preferences[2] || 0,
      c.preferences[3] || 0,
      c.tipo_prenda || 'Prenda Superior',
      safePrenda,
      c.id_articulo_actual || '0108775015',
      c.club || 'ACTIVO',
      c.total_compras_dwh || (c.purchases ? c.purchases.length : 0)
    ].join(',');
  });
  fs.writeFileSync(CLIENTES_CSV, [header, ...lines].join('\n') + '\n', 'utf8');
}

function buscarPrendaActualDeCliente(cliente) {
  if (!cliente) return prendasCatalogo[0];
  if (cliente.id_articulo_actual) {
    const byId = prendasCatalogo.find((p) => p.id_articulo === String(cliente.id_articulo_actual).padStart(10, '0'));
    if (byId) return byId;
  }
  if (cliente.prenda_actual) {
    const byName = prendasCatalogo.find((p) => p.titulo.toLowerCase() === cliente.prenda_actual.toLowerCase());
    if (byName) return byName;
  }
  return buscarPrendaPorEtiquetas(cliente.preferences, cliente.genero, cliente.tipo_prenda);
}

function buscarPrendaPorEtiquetas(prefs, genero = 'unisex', tipoPrenda = '') {
  let candidatas = prendasCatalogo.filter((p) => {
    if (genero === 'masculino' && p.genero === 'femenino') return false;
    if (genero === 'femenino' && p.genero === 'masculino') return false;
    if (tipoPrenda && tipoPrenda !== 'todas' && p.tipo_prenda !== tipoPrenda) return false;
    return true;
  });
  if (!candidatas.length) {
    candidatas = prendasCatalogo.filter((p) => !(genero === 'masculino' && p.genero === 'femenino'));
  }
  let mejor = candidatas[0] || prendasCatalogo[0];
  let maxMatch = -1;
  candidatas.forEach((p) => {
    const matches = p.etiquetas.reduce((acc, val, idx) => acc + (val === prefs[idx] ? 1 : 0), 0);
    if (matches > maxMatch) {
      maxMatch = matches;
      mejor = p;
    }
  });
  return mejor;
}

// Endpoint: Catálogo completo de prendas reales extraídas de Dim_Articulo + Hechos_Ventas con fotos reales
app.get('/api/catalogo-real', (req, res) => {
  const limit = Number(req.query.limit) || 0;
  if (!limit) return res.json(prendasCatalogo);
  // Vitrina balanceada: los más vendidos de cada tipo de prenda, intercalados
  const tipos = ['Prenda Superior', 'Prenda Inferior', 'Abrigo / Exterior', 'Cuerpo Completo', 'Accesorios'];
  const porTipo = tipos.map((t) =>
    prendasCatalogo.filter((p) => p.tipo_prenda === t).sort((a, b) => b.unidades_vendidas - a.unidades_vendidas)
  );
  const out = [];
  for (let i = 0; out.length < limit && i < 2000; i++) {
    porTipo.forEach((lista) => {
      if (out.length < limit && lista[i]) out.push(lista[i]);
    });
  }
  res.json(out);
});

app.get('/api/catalogo-resumen', (req, res) => {
  const porTipo = {};
  prendasCatalogo.forEach((p) => {
    porTipo[p.tipo_prenda] = (porTipo[p.tipo_prenda] || 0) + 1;
  });
  res.json({ total: prendasCatalogo.length, porTipo });
});

// Endpoint 1 (Estilo recommend.js del profesor): Consultar cliente por cliente_sk o Email y devolver su historial real de Hechos_Ventas
app.get('/recommend/jugador/:id', (req, res) => {
  const param = (req.params.id || '').trim().toLowerCase();
  const cliente = clientes.find(
    (c) =>
      String(c.id).toLowerCase() === param ||
      String(c.cliente_sk).toLowerCase() === param ||
      c.email.toLowerCase() === param
  );
  if (!cliente) {
    return res.status(404).json({ error: 'Cliente no encontrado en clientes_preferencias.csv' });
  }

  const prendaActual = buscarPrendaActualDeCliente(cliente);
  res.json({
    jugador: cliente,
    juegoActual: prendaActual ? prendaActual.titulo : cliente.prenda_actual,
    prendaActualDetalle: prendaActual,
    historialRealDwh: cliente.purchases || []
  });
});

// Endpoint 2 (Estilo recommend.js del profesor): Entrenar rl_model.js sobre el historial real de Hechos_Ventas + Dim_Articulo
app.post('/recommend/recommend', async (req, res) => {
  try {
    const { id, preferences, tipoPrenda = '', train = true } = req.body;
    if (!Array.isArray(preferences) || preferences.length !== stateSpace) {
      return res.status(400).json({ error: 'Vector de preferencias inválido (se requieren 4 valores 0/1)' });
    }

    const param = String(id || '69').trim().toLowerCase();
    const cliente = clientes.find(
      (c) =>
        String(c.id).toLowerCase() === param ||
        String(c.cliente_sk).toLowerCase() === param ||
        c.email.toLowerCase() === param
    );
    const generoCliente = cliente ? cliente.genero : 'unisex';
    const boughtIds = new Set((cliente?.purchases || []).map((tx) => String(tx.id_articulo).padStart(10, '0')));

    // Solo reentrenamos cuando el usuario oprime explícitamente el botón o en la primera carga si aún no se ha entrenado
    if (train || !recommenderTrained) {
      const states = [];
      const actions = [];

      clientes.forEach((c) => {
        const pMatch = buscarPrendaActualDeCliente(c);
        if (pMatch && pMatch.id < actionSpace) {
          const actionArray = new Array(actionSpace).fill(0);
          actionArray[pMatch.id] = 1;
          states.push(c.preferences);
          actions.push(actionArray);
        }
        (c.purchases || []).forEach((tx) => {
          const artMatch = prendasCatalogo.find((p) => p.id_articulo === tx.id_articulo);
          if (artMatch && artMatch.id < actionSpace && Array.isArray(tx.flags) && tx.flags.length === 4) {
            const actArr = new Array(actionSpace).fill(0);
            actArr[artMatch.id] = 1;
            states.push(tx.flags);
            actions.push(actArr);
          }
        });
      });

      trainingQueue = trainingQueue
        .then(async () => {
          await recommender.trainModel(states, actions, 25, 16);
          recommenderTrained = true;
        })
        .catch(() => {});
    }
    await trainingQueue;

    // Filtrar las prendas reales de Dim_Articulo según el Tipo de Prenda seleccionado y el género del cliente
    const isIntimateOrSwimOrSock = (p) => {
      const cat = (p.categoria_dwh || '').toLowerCase();
      const tp = (p.tipo_producto_dwh || '').toLowerCase();
      const tit = (p.titulo || '').toLowerCase();
      return (
        cat.includes('trajes de baño') ||
        cat.includes('ropa interior') ||
        cat.includes('calcetines') ||
        tp.includes('bikini') ||
        tp.includes('brasier') ||
        tp.includes('sujetador') ||
        tp.includes('ropa interior') ||
        tp.includes('calcetines') ||
        tit.includes('onesie')
      );
    };

    const tipoOk = (p) => !tipoPrenda || tipoPrenda === 'todas' || p.tipo_prenda === tipoPrenda;
    let validProducts = prendasCatalogo.filter((p) => {
      if (isIntimateOrSwimOrSock(p)) return false;
      if (generoCliente === 'masculino' && p.genero === 'femenino') return false;
      if (generoCliente === 'femenino' && p.genero === 'masculino') return false;
      return tipoOk(p);
    });
    if (validProducts.length === 0) {
      validProducts = prendasCatalogo.filter((p) => !isIntimateOrSwimOrSock(p) && tipoOk(p));
    }
    if (validProducts.length === 0) validProducts = prendasCatalogo.filter(tipoOk);
    if (validProducts.length === 0) validProducts = prendasCatalogo;

    // Q-Values de la Red Neuronal para el catálogo de Machine Learning (500 salidas Softmax)
    const qValues = recommender.predict(preferences);
    const maxQ = validProducts.reduce((m, p) => Math.max(m, qValues[p.id] || 0), 1e-9);
    const maxUnits = prendasCatalogo.reduce((m, p) => Math.max(m, p.unidades_vendidas || 0), 1);

    // Perfil real del cliente a partir de su historial en Hechos_Ventas
    const freq = (key) => {
      const map = {};
      (cliente?.purchases || []).forEach((t) => {
        const k = String(t[key] || '').toLowerCase();
        if (k) map[k] = (map[k] || 0) + 1;
      });
      return map;
    };
    const nTx = Math.max(1, (cliente?.purchases || []).length);
    const favColors = freq('color');
    const favTypes = freq('tipo_producto');
    const favSecciones = freq('seccion');
    const favApariencia = freq('apariencia');

    const scoreArticulo = (p) => {
      const bitMatches = p.etiquetas.reduce((acc, val, idx) => acc + (val === preferences[idx] ? 1 : 0), 0);
      const exacto = bitMatches === 4 ? 1.2 : 0;
      const neural = ((qValues[p.id] || 0) / maxQ) * 1.6;
      const afinidad =
        ((favColors[(p.color_dwh || '').toLowerCase()] || 0) / nTx) * 1.4 +
        ((favTypes[(p.tipo_producto_dwh || '').toLowerCase()] || 0) / nTx) * 1.2 +
        ((favSecciones[(p.seccion_dwh || '').toLowerCase()] || 0) / nTx) * 0.9 +
        ((favApariencia[(p.apariencia_dwh || '').toLowerCase()] || 0) / nTx) * 0.6;
      const popularidad = (Math.log1p(p.unidades_vendidas || 0) / Math.log1p(maxUnits)) * 0.8;
      const novedad = boughtIds.has(p.id_articulo) ? -0.6 : 0;
      return bitMatches * 1.5 + exacto + neural + afinidad + popularidad + novedad;
    };

    const ranking = validProducts
      .map((p) => ({ p, score: scoreArticulo(p) }))
      .sort((a, b) => b.score - a.score);
    const bestProduct = ranking[0].p;
    const alternativas = ranking.slice(1, 5).map((r) => r.p);

    // Complementos de outfit: la mejor prenda real de otros tipos que combinan con la recomendada
    const complementosPorTipo = {
      'Prenda Superior': ['Prenda Inferior', 'Accesorios'],
      'Prenda Inferior': ['Prenda Superior', 'Accesorios'],
      'Cuerpo Completo': ['Abrigo / Exterior', 'Accesorios'],
      'Abrigo / Exterior': ['Prenda Superior', 'Prenda Inferior'],
      'Accesorios': ['Prenda Superior', 'Prenda Inferior']
    };
    const complementos = (complementosPorTipo[bestProduct.tipo_prenda] || ['Prenda Inferior', 'Accesorios'])
      .map((tipo) => {
        const cands = prendasCatalogo.filter(
          (p) =>
            !isIntimateOrSwimOrSock(p) &&
            p.tipo_prenda === tipo &&
            !(generoCliente === 'masculino' && p.genero === 'femenino') &&
            !(generoCliente === 'femenino' && p.genero === 'masculino')
        );
        let best = null;
        let bestScore = -Infinity;
        cands.forEach((p) => {
          const s = scoreArticulo(p) + ((p.color_dwh || '') === (bestProduct.color_dwh || '') ? 0.4 : 0);
          if (s > bestScore) {
            bestScore = s;
            best = p;
          }
        });
        return best;
      })
      .filter(Boolean);

    console.log(
      `Recomendador: ${validProducts.length} de ${prendasCatalogo.length} prendas evaluadas -> ${bestProduct.titulo} (#${bestProduct.id_articulo})`
    );

    res.json({
      recommendedGame: `${bestProduct.titulo} (#${bestProduct.id_articulo})`,
      prendaRecomendada: bestProduct,
      alternativas,
      complementosOutfit: complementos,
      candidatosEvaluados: validProducts.length,
      totalCatalogo: prendasCatalogo.length,
      qValue: qValues[bestProduct.id] || 0,
      clienteHistorialResumen: cliente
        ? {
            cliente_sk: cliente.cliente_sk,
            id_cliente: cliente.id_cliente,
            total_compras_dwh: cliente.total_compras_dwh,
            ratios_reales_dwh: cliente.ratios_reales_dwh,
            ultimas_compras: (cliente.purchases || []).slice(0, 4)
          }
        : null
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint 3 (Estilo recommend.js del profesor): Asignar la prenda real recomendada y actualizar clientes_preferencias.csv
app.post('/recommend/asignar', (req, res) => {
  const { id, videojuego, id_articulo, preferences } = req.body;
  const param = String(id || '').trim().toLowerCase();
  const cliente = clientes.find(
    (c) =>
      String(c.id).toLowerCase() === param ||
      String(c.cliente_sk).toLowerCase() === param ||
      c.email.toLowerCase() === param
  );
  const prenda = prendasCatalogo.find(
    (p) =>
      p.id_articulo === String(id_articulo || '').padStart(10, '0') ||
      p.titulo === videojuego ||
      `${p.titulo} (#${p.id_articulo})` === videojuego ||
      p.product_id === videojuego
  );

  if (!cliente || !prenda) {
    return res.status(400).json({ error: 'Cliente o artículo real de Dim_Articulo no encontrado' });
  }

  cliente.preferences =
    Array.isArray(preferences) && preferences.length === 4 ? preferences.map(Number) : [...prenda.etiquetas];
  cliente.prenda_actual = prenda.titulo;
  cliente.id_articulo_actual = prenda.id_articulo;
  cliente.tipo_prenda = prenda.tipo_prenda;

  guardarClientesEnCsv();

  res.json({
    message: `Prenda "${prenda.titulo}" asignada al perfil de ${cliente.nombre}.`,
    jugador: cliente,
    juegoActual: prenda.titulo,
    prendaActualDetalle: prenda
  });
});

// Endpoints de sincronización de clientes para Login y Admin
app.get('/api/clientes-db', (req, res) => {
  const enriched = clientes.map((c) => {
    const actual = buscarPrendaActualDeCliente(c);
    return {
      ...c,
      prendaActual: actual ? actual.titulo : c.prenda_actual,
      prendaActualDetalle: actual
    };
  });
  res.json(enriched);
});

app.post('/api/clientes-db', (req, res) => {
  const { name, email, password, age, gender, club } = req.body;
  const cleanEmail = (email || '').trim().toLowerCase();
  if (clientes.some((c) => c.email === cleanEmail)) {
    return res.status(400).json({ error: 'Ese correo ya está registrado en clientes_preferencias.csv' });
  }

  const maxSk = clientes.reduce((max, c) => Math.max(max, Number(c.cliente_sk) || 0), 15000);
  const newSk = maxSk + 1;
  const generoNorm = (gender || '').toLowerCase().includes('masc') || (gender || '').toLowerCase().includes('hombre') ? 'masculino' : 'femenino';
  const defaultPrefs = generoNorm === 'masculino' ? [1, 0, 1, 1] : [0, 1, 1, 1];
  const initialPrenda = buscarPrendaPorEtiquetas(defaultPrefs, generoNorm, 'Prenda Superior');

  const nuevo = {
    id: String(newSk),
    cliente_sk: newSk,
    id_cliente: `nuevo_cliente_dwh_${newSk}`,
    nombre: (name || 'Nuevo Cliente').trim(),
    name: (name || 'Nuevo Cliente').trim(),
    email: cleanEmail,
    password: password || '123456',
    genero: generoNorm,
    genero_label: generoNorm === 'masculino' ? 'Hombre' : 'Mujer',
    age: Number(age) || 25,
    club: club || 'ACTIVO',
    frecuencia_noticias: 'Regularmente',
    status: 'Activo',
    role: 'cliente',
    preferences: defaultPrefs,
    tipo_prenda: initialPrenda ? initialPrenda.tipo_prenda : 'Prenda Superior',
    prenda_actual: initialPrenda ? initialPrenda.titulo : 'Strap top (Camiseta sin mangas)',
    id_articulo_actual: initialPrenda ? initialPrenda.id_articulo : '0108775015',
    total_compras_dwh: 0,
    purchases: []
  };

  clientes.push(nuevo);
  guardarClientesEnCsv();

  res.json({
    ...nuevo,
    prendaActual: `${nuevo.prenda_actual} (#${nuevo.id_articulo_actual})`,
    prendaActualDetalle: initialPrenda
  });
});

// Endpoint para registrar una nueva compra en la tienda y sumarla al historial real del cliente y recalcular sus preferencias
app.post('/api/registrar-compra', (req, res) => {
  const { email, items, canal = 'En Línea' } = req.body;
  const cleanEmail = (email || '').trim().toLowerCase();
  const cliente = clientes.find((c) => c.email === cleanEmail);
  if (!cliente || !Array.isArray(items) || !items.length) {
    return res.json({ ok: true });
  }

  const today = new Date().toISOString().slice(0, 10);
  items.forEach((it, idx) => {
    const art = prendasCatalogo.find((p) => p.id_articulo === String(it.id_articulo || it.id).padStart(10, '0')) || prendasCatalogo[0];
    cliente.purchases.unshift({
      orderId: `HM-${today.replace(/-/g, '')}-${cliente.purchases.length + idx + 1}`,
      date: today,
      productId: art.id_articulo,
      id_articulo: art.id_articulo,
      name: art.titulo,
      prod_name: art.titulo,
      tipo_producto: art.tipo_producto_dwh,
      grupo_producto: art.categoria_dwh,
      tipo_prenda: art.tipo_prenda,
      color: art.color_dwh,
      apariencia: art.apariencia_dwh,
      division: art.genero_dwh,
      price: art.precio,
      qty: Number(it.qty) || 1,
      channel: canal,
      image: art.imagen,
      flags: art.etiquetas
    });
  });

  // Recalcular el vector de preferencias [urbano, llamativo, oscuro, comodo] con base en su historial actualizado
  const nTx = cliente.purchases.length;
  if (nTx > 0) {
    const sumFlags = [0, 0, 0, 0];
    cliente.purchases.forEach((p) => {
      const fl = p.flags || [0, 1, 1, 1];
      sumFlags[0] += fl[0] || 0;
      sumFlags[1] += fl[1] || 0;
      sumFlags[2] += fl[2] || 0;
      sumFlags[3] += fl[3] || 0;
    });
    cliente.preferences = [
      sumFlags[0] / nTx >= 0.4 ? 1 : 0,
      sumFlags[1] / nTx >= 0.35 ? 1 : 0,
      sumFlags[2] / nTx >= 0.4 ? 1 : 0,
      sumFlags[3] / nTx >= 0.4 ? 1 : 0
    ];
    if (cliente.preferences.every((v) => v === 0)) cliente.preferences[3] = 1;
    cliente.prenda_actual = cliente.purchases[0].name;
    cliente.id_articulo_actual = cliente.purchases[0].id_articulo;
    cliente.tipo_prenda = cliente.purchases[0].tipo_prenda;
    cliente.total_compras_dwh = nTx;
    guardarClientesEnCsv();
  }

  res.json({
    ok: true,
    cliente
  });
});

// ============================================================================
// 3. MODELO DE MACHINE LEARNING #2: AUTOENCODER + PCA + K-MEANS (3,000 COMENTARIOS)
// ============================================================================
const CSV_FILE = path.join(__dirname, 'datos_conversaciones.csv');

let data = [];
let vocab = {};
let maxTokenValue = 1;
const maxLen = 100;
const encodingDim = 32;
let encoder = null;
let cachedResult = null;

function tokenizeAndEncodeText(text, updateVocab = false) {
  const tokenizer = new natural.WordTokenizer();
  const rawTokens = tokenizer.tokenize((text || '').toLowerCase());
  const esStopwords = stopword.spa || stopword.es || [];
  const filteredTokens = stopword.removeStopwords(rawTokens, esStopwords);

  const seq = filteredTokens.map((token) => {
    if (!(token in vocab)) {
      if (updateVocab) {
        vocab[token] = Object.keys(vocab).length + 1;
      } else {
        return 0;
      }
    }
    return vocab[token];
  });

  if (seq.length > maxLen) {
    return seq.slice(0, maxLen);
  }
  return Array(maxLen - seq.length).fill(0).concat(seq);
}

async function computeClustersFromEncoder() {
  const sequences = data.map((d) => tokenizeAndEncodeText(d.conversacion, false));
  const paddedSequences = tf.tensor2d(sequences);
  const normalizedSequences = paddedSequences.div(maxTokenValue);

  const encodedTensor = encoder.predict(normalizedSequences);
  const array = await encodedTensor.array();
  paddedSequences.dispose();
  normalizedSequences.dispose();
  encodedTensor.dispose();

  const pca = new PCA(array);
  const reducedMatrix = pca.predict(array, { nComponents: 2 });
  const reducedData = reducedMatrix.to2DArray ? reducedMatrix.to2DArray() : reducedMatrix.data;

  const numberOfClusters = 3;
  const kmeansResult = skmeans(reducedData, numberOfClusters);

  const clusterDetails = [];
  for (let i = 0; i < numberOfClusters; i++) {
    const clusterData = data.filter((d, idx) => kmeansResult.idxs[idx] === i);
    clusterDetails.push({
      cluster: i,
      size: clusterData.length,
      examples: clusterData.slice(0, 3)
    });
  }

  cachedResult = {
    totalCount: data.length,
    data: reducedData,
    clusters: kmeansResult.idxs,
    ids: data.map((d) => d.id),
    articulos: data.map((d) => d.id_articulo || '0108775015'),
    prendas: data.map((d) => d.prenda || 'Strap top (Camiseta sin mangas)'),
    canales: data.map((d) => d.canal || 'En Línea (E-Commerce)'),
    conversations: data.map((d) => d.conversacion),
    details: clusterDetails
  };

  return cachedResult;
}

cargarHistorialRealDwh();
Promise.all([cargarCatalogoPrendas(), cargarClientesPreferencias()]).then(() => {
  fs.createReadStream(CSV_FILE)
    .pipe(csv())
    .on('data', (row) => {
      data.push({
        id: row.id,
        id_articulo: row.id_articulo || '0108775015',
        prenda: row.prenda || 'Strap top (Camiseta sin mangas)',
        canal: row.canal || 'En Línea (E-Commerce)',
        conversacion: row.conversacion || ''
      });
    })
    .on('end', () => {
      console.log(`Se cargaron ${data.length} filas de comentarios reales de H&M desde datos_conversaciones.csv`);

      const sequences = data.map((d) => tokenizeAndEncodeText(d.conversacion, true));
      maxTokenValue = Math.max(1, Object.keys(vocab).length);

      const paddedSequences = tf.tensor2d(sequences);
      const normalizedSequences = paddedSequences.div(maxTokenValue);

      const input = tf.input({ shape: [maxLen] });
      const encoded = tf.layers.dense({ units: encodingDim, activation: 'relu' }).apply(input);
      const decoded = tf.layers.dense({ units: maxLen, activation: 'sigmoid' }).apply(encoded);

      const autoencoder = tf.model({ inputs: input, outputs: decoded });
      encoder = tf.model({ inputs: input, outputs: encoded });

      autoencoder.compile({
        optimizer: tf.train.adam(),
        loss: 'meanSquaredError'
      });

      console.log('Entrenando Red Neuronal Autoencoder (TensorFlow.js) sobre 3,000 comentarios...');
      autoencoder
        .fit(normalizedSequences, normalizedSequences, {
          epochs: 50,
          batchSize: 256,
          validationSplit: 0.2,
          callbacks: {
            onEpochEnd: (epoch, logs) => {
              if ((epoch + 1) % 10 === 0 || epoch === 0 || epoch === 49) {
                console.log(`Época: ${epoch + 1}/50 - Pérdida (MSE): ${logs.loss.toFixed(4)}`);
              }
            }
          }
        })
        .then(async () => {
          await computeClustersFromEncoder();

          app.get('/representaciones', async (req, res) => {
            try {
              if (!cachedResult) await computeClustersFromEncoder();
              res.json(cachedResult);
            } catch (err) {
              res.status(500).json({ error: err.message });
            }
          });

          app.post('/api/comentarios', async (req, res) => {
            try {
              const { id_articulo, prenda, canal, conversacion } = req.body;
              const newId = String(data.length + 1);
              const newRow = {
                id: newId,
                id_articulo: id_articulo || '0108775015',
                prenda: prenda || 'Strap top (Camiseta sin mangas)',
                canal: canal || 'En Línea (E-Commerce)',
                conversacion: conversacion || ''
              };
              data.push(newRow);

              const safeText = newRow.conversacion.replace(/"/g, '""');
              const csvLine = `${newId},${newRow.id_articulo},"${newRow.prenda}","${newRow.canal}","${safeText}"\n`;
              fs.appendFileSync(CSV_FILE, csvLine, 'utf8');

              const updated = await computeClustersFromEncoder();
              const assignedCluster = updated.clusters[updated.clusters.length - 1];
              res.json({
                ...updated,
                newId,
                assignedCluster
              });
            } catch (err) {
              res.status(500).json({ error: err.message });
            }
          });

          app.listen(port, () => {
            console.log(`========================================================================`);
            console.log(`Plataforma H&M DWH + ML Activa en http://localhost:${port}`);
            console.log(`  -> Tienda Pública + Recomendador rl_model.js: http://localhost:${port}`);
            console.log(`  -> Consola Admin (BI + 2 Modelos ML + CRUD): http://localhost:${port}/admin.html`);
            console.log(`========================================================================`);
          });
        });
    });
});
