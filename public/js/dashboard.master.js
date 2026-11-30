/**
 * =========================================================
 * dashboard.master.js - Estado, Filtros por Apartado y KPIs
 * =========================================================
 */

const API = '/api';

const estadoFiltros = {
  apartado1: { fechaDesde: '2018-09-20', fechaHasta: '2020-09-22', indexGroup: '', productGroup: '', salesChannel: '' },
  apartado2: { fechaDesde: '2018-09-20', fechaHasta: '2020-09-22', indexGroup: '', salesChannel: '', granularidad: 'mes' },
  apartado3: { fechaDesde: '2018-09-20', fechaHasta: '2020-09-22', indexGroup: '', rangoEdad: '', salesChannel: '' }
};

let catalogoFiltros = {
  fechaMin: '2018-09-20',
  fechaMax: '2020-09-22',
  indexGroups: [],
  productGroups: []
};

function fmtInt(n) {
  return Number(n || 0).toLocaleString('es-MX');
}

function fmtIndex(n) {
  return Number(n || 0).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtUnitPrice(n) {
  return Number(n || 0).toFixed(4);
}

function fmtPct(n) {
  return Number(n || 0).toFixed(1) + ' %';
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

async function fetchJson(endpoint, queryObj = {}) {
  const params = new URLSearchParams(queryObj);
  const url = `${API}${endpoint}${params.toString() ? '?' + params.toString() : ''}`;
  try {
    const t0 = performance.now();
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const t1 = performance.now();
    setText('dbLatency', `${Math.round(t1 - t0)} ms`);
    return data;
  } catch (err) {
    console.error(`Error al consultar ${url}:`, err);
    return null;
  }
}

function bindPillGroup(containerId, onSelect) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('button.pill-btn');
    if (!btn) return;
    container.querySelectorAll('button.pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    onSelect(btn.dataset.value ?? '');
  });
}

function setActivePill(containerId, value) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll('button.pill-btn').forEach((b) => {
    b.classList.toggle('active', (b.dataset.value ?? '') === String(value));
  });
}

async function cargarEstadoYKpisGlobales() {
  const [estado, kpis] = await Promise.all([
    fetchJson('/estado'),
    fetchJson('/kpis-sidebar')
  ]);
  if (estado?.motor) setText('motorNombre', estado.motor);
  if (kpis) {
    setText('kpiClientes', fmtInt(kpis.clientes));
    setText('kpiArticulos', fmtInt(kpis.articulos));
    setText('kpiTransacciones', fmtInt(kpis.transacciones));
    setText('kpiPrecioPromedio', fmtUnitPrice(kpis.precio_promedio));
    setText('kpiPctOnline', fmtPct(kpis.pct_online));
  }
}

async function inicializarCatalogoFiltros() {
  const f = await fetchJson('/filtros');
  if (!f) return;
  catalogoFiltros = f;

  // Rellenar botones de Segmento (Apartado 1)
  const segPills = document.getElementById('a1SegmentoPills');
  if (segPills && Array.isArray(f.indexGroups)) {
    segPills.innerHTML = '<button type="button" class="pill-btn active" data-value="">Todos</button>';
    f.indexGroups.forEach((seg) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn';
      btn.dataset.value = seg;
      btn.textContent = seg;
      segPills.appendChild(btn);
    });
  }

  // Rellenar selects de Grupo de Prenda (Apartado 1) y Segmento (Apartados 2 y 3)
  const selPrd = document.getElementById('a1ProductGroup');
  if (selPrd && Array.isArray(f.productGroups)) {
    f.productGroups.forEach((pg) => {
      const opt = document.createElement('option');
      opt.value = pg;
      opt.textContent = pg;
      selPrd.appendChild(opt);
    });
  }

  ['a2IndexGroup', 'a3IndexGroup'].forEach((id) => {
    const sel = document.getElementById(id);
    if (!sel || !Array.isArray(f.indexGroups)) return;
    f.indexGroups.forEach((seg) => {
      const opt = document.createElement('option');
      opt.value = seg;
      opt.textContent = seg;
      sel.appendChild(opt);
    });
  });

  // Ajustar fechas iniciales reales del dataset
  const minD = f.fechaMin || '2018-09-20';
  const maxD = f.fechaMax || '2020-09-22';
  ['a1', 'a2', 'a3'].forEach((prefix, idx) => {
    const key = `apartado${idx + 1}`;
    estadoFiltros[key].fechaDesde = minD;
    estadoFiltros[key].fechaHasta = maxD;
    const d1 = document.getElementById(`${prefix}FechaDesde`);
    const d2 = document.getElementById(`${prefix}FechaHasta`);
    if (d1) { d1.value = minD; d1.min = minD; d1.max = maxD; }
    if (d2) { d2.value = maxD; d2.min = minD; d2.max = maxD; }
  });
}

async function recargarApartado1() {
  const q = estadoFiltros.apartado1;
  const resumen = await fetchJson('/apartado1/resumen', q);
  if (resumen) {
    setText('a1KpiUnidades', fmtInt(resumen.unidades));
    setText('a1KpiIngreso', fmtIndex(resumen.ingreso_total));
    setText('a1KpiModelos', fmtInt(resumen.prendas_distintas));
    setText('a1KpiLider', resumen.tipo_lider || '--');
  }
  if (typeof cargarGraficasApartado1 === 'function') await cargarGraficasApartado1(q);
}

async function recargarApartado2() {
  const q = estadoFiltros.apartado2;
  const resumen = await fetchJson('/apartado2/resumen', q);
  if (resumen) {
    setText('a2KpiPico', resumen.periodo_pico || '--');
    setText('a2KpiOnline', fmtPct(resumen.pct_online));
    setText('a2KpiTicketTienda', fmtUnitPrice(resumen.ticket_tienda));
    setText('a2KpiTicketOnline', fmtUnitPrice(resumen.ticket_online));
  }
  if (typeof cargarGraficasApartado2 === 'function') await cargarGraficasApartado2(q);
}

async function recargarApartado3() {
  const q = estadoFiltros.apartado3;
  const resumen = await fetchJson('/apartado3/resumen', q);
  if (resumen) {
    setText('a3KpiCrecimiento', resumen.mayor_crecimiento || '--');
    setText('a3KpiCaida', resumen.menor_crecimiento || '--');
    setText('a3KpiLealtad', resumen.mejor_segmento_lealtad || '--');
  }
  if (typeof cargarGraficasApartado3 === 'function') await cargarGraficasApartado3(q);
}

function resetApartado1() {
  estadoFiltros.apartado1 = {
    fechaDesde: catalogoFiltros.fechaMin,
    fechaHasta: catalogoFiltros.fechaMax,
    indexGroup: '',
    productGroup: '',
    salesChannel: ''
  };
  document.getElementById('a1FechaDesde').value = catalogoFiltros.fechaMin;
  document.getElementById('a1FechaHasta').value = catalogoFiltros.fechaMax;
  document.getElementById('a1ProductGroup').value = '';
  setActivePill('a1SegmentoPills', '');
  setActivePill('a1CanalPills', '');
  recargarApartado1();
}

function resetApartado2() {
  estadoFiltros.apartado2 = {
    fechaDesde: catalogoFiltros.fechaMin,
    fechaHasta: catalogoFiltros.fechaMax,
    indexGroup: '',
    salesChannel: '',
    granularidad: 'mes'
  };
  document.getElementById('a2FechaDesde').value = catalogoFiltros.fechaMin;
  document.getElementById('a2FechaHasta').value = catalogoFiltros.fechaMax;
  document.getElementById('a2IndexGroup').value = '';
  setActivePill('a2CanalPills', '');
  setActivePill('a2GranularidadPills', 'mes');
  recargarApartado2();
}

function resetApartado3() {
  estadoFiltros.apartado3 = {
    fechaDesde: catalogoFiltros.fechaMin,
    fechaHasta: catalogoFiltros.fechaMax,
    indexGroup: '',
    rangoEdad: '',
    salesChannel: ''
  };
  document.getElementById('a3FechaDesde').value = catalogoFiltros.fechaMin;
  document.getElementById('a3FechaHasta').value = catalogoFiltros.fechaMax;
  document.getElementById('a3IndexGroup').value = '';
  document.getElementById('a3RangoEdad').value = '';
  setActivePill('a3CanalPills', '');
  recargarApartado3();
}

function openTab(evt, tabId) {
  document.querySelectorAll('.tab-content').forEach((el) => el.classList.remove('active'));
  document.querySelectorAll('.tab-button').forEach((btn) => btn.classList.remove('active'));

  const target = document.getElementById(tabId);
  if (target) target.classList.add('active');
  if (evt && evt.currentTarget) evt.currentTarget.classList.add('active');

  if (tabId === 'tabApartado1') recargarApartado1();
  else if (tabId === 'tabApartado2') recargarApartado2();
  else if (tabId === 'tabApartado3') recargarApartado3();
}

function registrarEventosSlicers() {
  // Apartado 1
  document.getElementById('a1FechaDesde')?.addEventListener('change', (e) => {
    estadoFiltros.apartado1.fechaDesde = e.target.value;
    recargarApartado1();
  });
  document.getElementById('a1FechaHasta')?.addEventListener('change', (e) => {
    estadoFiltros.apartado1.fechaHasta = e.target.value;
    recargarApartado1();
  });
  document.getElementById('a1ProductGroup')?.addEventListener('change', (e) => {
    estadoFiltros.apartado1.productGroup = e.target.value;
    recargarApartado1();
  });
  bindPillGroup('a1SegmentoPills', (val) => {
    estadoFiltros.apartado1.indexGroup = val;
    recargarApartado1();
  });
  bindPillGroup('a1CanalPills', (val) => {
    estadoFiltros.apartado1.salesChannel = val;
    recargarApartado1();
  });

  // Apartado 2
  document.getElementById('a2FechaDesde')?.addEventListener('change', (e) => {
    estadoFiltros.apartado2.fechaDesde = e.target.value;
    recargarApartado2();
  });
  document.getElementById('a2FechaHasta')?.addEventListener('change', (e) => {
    estadoFiltros.apartado2.fechaHasta = e.target.value;
    recargarApartado2();
  });
  document.getElementById('a2IndexGroup')?.addEventListener('change', (e) => {
    estadoFiltros.apartado2.indexGroup = e.target.value;
    recargarApartado2();
  });
  bindPillGroup('a2CanalPills', (val) => {
    estadoFiltros.apartado2.salesChannel = val;
    recargarApartado2();
  });
  bindPillGroup('a2GranularidadPills', (val) => {
    estadoFiltros.apartado2.granularidad = val || 'mes';
    recargarApartado2();
  });

  // Apartado 3
  document.getElementById('a3FechaDesde')?.addEventListener('change', (e) => {
    estadoFiltros.apartado3.fechaDesde = e.target.value;
    recargarApartado3();
  });
  document.getElementById('a3FechaHasta')?.addEventListener('change', (e) => {
    estadoFiltros.apartado3.fechaHasta = e.target.value;
    recargarApartado3();
  });
  document.getElementById('a3IndexGroup')?.addEventListener('change', (e) => {
    estadoFiltros.apartado3.indexGroup = e.target.value;
    recargarApartado3();
  });
  document.getElementById('a3RangoEdad')?.addEventListener('change', (e) => {
    estadoFiltros.apartado3.rangoEdad = e.target.value;
    recargarApartado3();
  });
  bindPillGroup('a3CanalPills', (val) => {
    estadoFiltros.apartado3.salesChannel = val;
    recargarApartado3();
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await cargarEstadoYKpisGlobales();
  await inicializarCatalogoFiltros();
  registrarEventosSlicers();
  recargarApartado1();
});
