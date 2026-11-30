/**
 * =========================================================
 * db/fallback.js - Motor en memoria de respaldo
 * =========================================================
 */

const { generateSyntheticDataset } = require('./seed');

function createFallbackEngine() {
  const { articles, customers, transactions } = generateSyntheticDataset();
  const artMap = new Map(articles.map((a) => [a.article_id, a]));
  const custMap = new Map(customers.map((c) => [c.customer_id, c]));

  const joined = transactions.map((t) => ({
    ...t,
    art: artMap.get(t.article_id),
    cust: custMap.get(t.customer_id)
  }));

  function matchAgeRange(age, rangoEdad) {
    if (!rangoEdad) return true;
    if (age === null || age === undefined) return false;
    if (rangoEdad === '<25') return age < 25;
    if (rangoEdad === '25-34') return age >= 25 && age <= 34;
    if (rangoEdad === '35-44') return age >= 35 && age <= 44;
    if (rangoEdad === '45-54') return age >= 45 && age <= 54;
    if (rangoEdad === '55+') return age >= 55;
    return true;
  }

  function filterRows({ fechaDesde = '2018-09-20', fechaHasta = '2020-09-22', indexGroup = '', productGroup = '', salesChannel = '', rangoEdad = '' }) {
    return joined.filter((r) => {
      if (fechaDesde && r.t_dat < fechaDesde) return false;
      if (fechaHasta && r.t_dat > fechaHasta) return false;
      if (indexGroup && r.art.index_group_name !== indexGroup) return false;
      if (productGroup && r.art.nombre_grupo_prenda !== productGroup) return false;
      if (salesChannel && String(r.sales_channel_id) !== String(salesChannel)) return false;
      if (rangoEdad && !matchAgeRange(r.cust?.age, rangoEdad)) return false;
      return true;
    });
  }

  return {
    getKpisSidebar() {
      const totalTx = joined.length;
      const sumPrice = joined.reduce((s, r) => s + r.price, 0);
      const onlineCount = joined.filter((r) => r.sales_channel_id === 2).length;
      return {
        clientes: customers.length,
        articulos: articles.length,
        transacciones: totalTx,
        precio_promedio: totalTx ? sumPrice / totalTx : 0,
        pct_online: totalTx ? (onlineCount / totalTx) * 100 : 0,
        fecha_min: '2018-09-20',
        fecha_max: '2020-09-22'
      };
    },
    getFiltros() {
      const uniq = (arr) => [...new Set(arr)].filter(Boolean).sort();
      return {
        indexGroups: uniq(articles.map((a) => a.index_group_name)),
        productGroups: uniq(articles.map((a) => a.nombre_grupo_prenda)),
        clubStatuses: uniq(customers.map((c) => c.club_member_status)),
        newsFrequencies: uniq(customers.map((c) => c.fashion_news_frequency)),
        fechaMin: '2018-09-20',
        fechaMax: '2020-09-22'
      };
    },
    getApartado1Resumen(q) {
      const rows = filterRows(q);
      const ingreso = rows.reduce((s, r) => s + r.price, 0);
      const artSet = new Set(rows.map((r) => r.article_id));
      const byType = new Map();
      rows.forEach((r) => byType.set(r.art.nombre_tipo_producto, (byType.get(r.art.nombre_tipo_producto) || 0) + 1));
      let tipoLider = '--';
      let maxCnt = -1;
      for (const [k, v] of byType.entries()) {
        if (v > maxCnt) { maxCnt = v; tipoLider = k; }
      }
      return { unidades: rows.length, ingreso_total: ingreso, prendas_distintas: artSet.size, tipo_lider: tipoLider };
    },
    getTopPrendas(q) {
      const rows = filterRows(q);
      const map = new Map();
      rows.forEach((r) => {
        const key = r.art.nombre_tipo_producto;
        const cur = map.get(key) || { nombre_tipo_producto: key, unidades: 0, ingreso_total: 0 };
        cur.unidades += 1;
        cur.ingreso_total += r.price;
        map.set(key, cur);
      });
      return [...map.values()].sort((a, b) => b.unidades - a.unidades).slice(0, 10);
    },
    getSegmentos(q) {
      const rows = filterRows(q);
      const map = new Map();
      rows.forEach((r) => {
        const key = r.art.index_group_name;
        const cur = map.get(key) || { index_group_name: key, unidades: 0, ingreso_total: 0 };
        cur.unidades += 1;
        cur.ingreso_total += r.price;
        map.set(key, cur);
      });
      return [...map.values()].sort((a, b) => b.unidades - a.unidades);
    },
    getColores(q) {
      const rows = filterRows(q);
      const map = new Map();
      rows.forEach((r) => {
        const key = r.art.colour_group_name;
        const cur = map.get(key) || { colour_group_name: key, lisos: 0, estampados: 0, total_unidades: 0 };
        const gfx = (r.art.graphical_appearance_name || '').toLowerCase();
        if (gfx === 'liso' || gfx === 'solid') cur.lisos += 1;
        else cur.estampados += 1;
        cur.total_unidades += 1;
        map.set(key, cur);
      });
      return [...map.values()].sort((a, b) => b.total_unidades - a.total_unidades).slice(0, 8);
    },
    getApartado2Resumen(q) {
      const rows = filterRows(q);
      const gran = q.granularidad === 'trimestre' ? 'trimestre' : 'mes';
      const byPeriod = new Map();
      let onCnt = 0, onSum = 0, stCnt = 0, stSum = 0;
      rows.forEach((r) => {
        const p = gran === 'trimestre'
          ? `${r.t_dat.slice(0, 4)}-Q${Math.ceil(Number(r.t_dat.slice(5, 7)) / 3)}`
          : r.t_dat.slice(0, 7);
        byPeriod.set(p, (byPeriod.get(p) || 0) + 1);
        if (r.sales_channel_id === 2) { onCnt++; onSum += r.price; }
        else { stCnt++; stSum += r.price; }
      });
      let pico = '--', maxP = -1;
      for (const [k, v] of byPeriod.entries()) {
        if (v > maxP) { maxP = v; pico = k; }
      }
      return {
        periodo_pico: pico,
        pct_online: rows.length ? (onCnt / rows.length) * 100 : 0,
        ticket_tienda: stCnt ? stSum / stCnt : 0,
        ticket_online: onCnt ? onSum / onCnt : 0
      };
    },
    getEvolucion(q) {
      const rows = filterRows(q);
      const gran = q.granularidad === 'trimestre' ? 'trimestre' : 'mes';
      const map = new Map();
      rows.forEach((r) => {
        const p = gran === 'trimestre'
          ? `${r.t_dat.slice(0, 4)}-Q${Math.ceil(Number(r.t_dat.slice(5, 7)) / 3)}`
          : r.t_dat.slice(0, 7);
        const cur = map.get(p) || { periodo: p, tienda: 0, online: 0, total: 0 };
        if (r.sales_channel_id === 2) cur.online += 1;
        else cur.tienda += 1;
        cur.total += 1;
        map.set(p, cur);
      });
      return [...map.values()].sort((a, b) => a.periodo.localeCompare(b.periodo));
    },
    getCanales(q) {
      const rows = filterRows(q);
      const total = rows.length || 1;
      const map = new Map();
      rows.forEach((r) => {
        const key = r.sales_channel_id === 2 ? 'Online' : 'Tienda Física';
        const cur = map.get(key) || { canal: key, unidades: 0, ingreso_total: 0 };
        cur.unidades += 1;
        cur.ingreso_total += r.price;
        map.set(key, cur);
      });
      return [...map.values()].map((c) => ({
        canal: c.canal,
        unidades: c.unidades,
        porcentaje: (c.unidades / total) * 100,
        ticket_promedio: c.unidades ? c.ingreso_total / c.unidades : 0,
        ingreso_total: c.ingreso_total
      })).sort((a, b) => b.unidades - a.unidades);
    },
    getDiasSemana(q) {
      const rows = filterRows(q);
      const names = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
      const map = new Map();
      for (let d = 1; d <= 7; d++) map.set(d, { dia_num: d, dia_nombre: names[d], tienda: 0, online: 0 });
      rows.forEach((r) => {
        const jsDay = new Date(`${r.t_dat}T00:00:00Z`).getUTCDay();
        const iso = jsDay === 0 ? 7 : jsDay;
        const cur = map.get(iso);
        if (r.sales_channel_id === 2) cur.online += 1;
        else cur.tienda += 1;
      });
      return [...map.values()];
    },
    getMatrizPortafolio(q) {
      const rows = filterRows(q);
      const skuMap = new Map();
      articles.forEach((a) => {
        if (q.indexGroup && a.index_group_name !== q.indexGroup) return;
        const set = skuMap.get(a.garment_group_name) || new Set();
        set.add(a.article_id);
        skuMap.set(a.garment_group_name, set);
      });
      const map = new Map();
      rows.forEach((r) => {
        const key = r.art.garment_group_name;
        const cur = map.get(key) || {
          garment_group_name: key,
          unidades: 0,
          ingreso_total: 0,
          modelos_catalogo: (skuMap.get(key) || new Set()).size || 1
        };
        cur.unidades += 1;
        cur.ingreso_total += r.price;
        map.set(key, cur);
      });
      return [...map.values()].sort((a, b) => b.ingreso_total - a.ingreso_total).slice(0, 14);
    },
    getCrecimientoSecciones(q, midDate) {
      const rows = filterRows(q);
      const map = new Map();
      rows.forEach((r) => {
        const key = r.art.section_name;
        const cur = map.get(key) || { section_name: key, ingreso_p1: 0, ingreso_p2: 0 };
        if (r.t_dat < midDate) cur.ingreso_p1 += r.price;
        else cur.ingreso_p2 += r.price;
        map.set(key, cur);
      });
      return [...map.values()]
        .filter((x) => x.ingreso_p1 > 0)
        .map((x) => ({
          ...x,
          variacion_pct: Number((((x.ingreso_p2 - x.ingreso_p1) / x.ingreso_p1) * 100).toFixed(2))
        }))
        .sort((a, b) => b.variacion_pct - a.variacion_pct);
    },
    getRetornoLealtad(q) {
      const rows = filterRows(q);
      const segName = (c) => {
        if (!c) return 'Sin Registro';
        const st = (c.club_member_status || '').toUpperCase();
        const nf = (c.fashion_news_frequency || '').toLowerCase();
        if (st === 'ACTIVO' || st === 'ACTIVE') {
          return (nf === 'frecuente' || nf === 'mensual' || nf === 'regularly' || nf === 'monthly')
            ? 'Socio Activo + Boletín'
            : 'Socio Activo sin Boletín';
        }
        if (st === 'PRE-REGISTRO' || st === 'PRE-CREATE') return 'Pre-registro / Sin Club';
        return 'Abandonó el Club';
      };
      const map = new Map();
      rows.forEach((r) => {
        const s = segName(r.cust);
        const cur = map.get(s) || { segmento: s, ingreso_total: 0, clientesSet: new Set(), transacciones: 0 };
        cur.ingreso_total += r.price;
        cur.clientesSet.add(r.customer_id);
        cur.transacciones += 1;
        map.set(s, cur);
      });
      return [...map.values()].map((m) => ({
        segmento: m.segmento,
        ingreso_total: m.ingreso_total,
        clientes_unicos: m.clientesSet.size,
        gasto_promedio_cliente: m.clientesSet.size ? m.ingreso_total / m.clientesSet.size : 0,
        transacciones: m.transacciones
      })).sort((a, b) => b.ingreso_total - a.ingreso_total);
    }
  };
}

module.exports = { createFallbackEngine };
