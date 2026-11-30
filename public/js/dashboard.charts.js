/**
 * =========================================================
 * dashboard.charts.js - Motor de Visualización Chart.js
 * =========================================================
 * Contiene las 9 gráficas funcionales organizadas en:
 *   - Apartado 1: Desempeño de Prendas y Catálogo (3 gráficas)
 *   - Apartado 2: Tendencias Temporales y Canales (3 gráficas)
 *   - Apartado 3: Decisiones de Inversión para Dueños (3 gráficas)
 */

const chartInstances = {};

function destroyChart(key) {
  if (chartInstances[key]) {
    chartInstances[key].destroy();
    chartInstances[key] = null;
  }
}

// Plugin personalizado ligero para anotaciones limpias según el tipo de gráfica
const hmAnnotationPlugin = {
  id: 'hmAnnotations',
  afterDatasetsDraw(chart) {
    const { ctx, chartArea } = chart;
    if (!chartArea) return;

    // 1. Etiquetas directas en Top Prendas (barras horizontales)
    if (chart.canvas.id === 'chartTopPrendas') {
      const meta = chart.getDatasetMeta(0);
      const data = chart.data.datasets[0]?.data || [];
      ctx.save();
      ctx.font = '600 11px Space Grotesk, Segoe UI, system-ui, sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      meta.data.forEach((bar, i) => {
        const val = data[i];
        if (val > 0) ctx.fillText(`${Number(val).toLocaleString('es-MX')} u.`, bar.x + 6, bar.y);
      });
      ctx.restore();
    }

    // 2. Etiquetas de % en Crecimiento vs Contracción por Sección
    if (chart.canvas.id === 'chartCrecimientoSecciones') {
      const meta = chart.getDatasetMeta(0);
      const data = chart.data.datasets[0]?.data || [];
      ctx.save();
      ctx.font = '700 11px Segoe UI, system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      meta.data.forEach((bar, i) => {
        const val = Number(data[i] || 0);
        const label = `${val >= 0 ? '+' : ''}${val.toFixed(1)}%`;
        ctx.fillStyle = val >= 0 ? '#34d399' : '#f87171';
        if (val >= 0) {
          ctx.textAlign = 'left';
          ctx.fillText(label, bar.x + 6, bar.y);
        } else {
          ctx.textAlign = 'right';
          ctx.fillText(label, bar.x - 6, bar.y);
        }
      });
      ctx.restore();
    }

    // 3. Líneas de cuadrante y etiquetas de categoría en Matriz de Portafolio (Burbujas)
    if (chart.canvas.id === 'chartMatrizPortafolio') {
      const xScale = chart.scales.x;
      const yScale = chart.scales.y;
      const points = chart.data.datasets[0]?.data || [];
      if (!points.length) return;

      const avgX = points.reduce((s, p) => s + p.x, 0) / points.length;
      const avgY = points.reduce((s, p) => s + p.y, 0) / points.length;
      const px = xScale.getPixelForValue(avgX);
      const py = yScale.getPixelForValue(avgY);

      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.moveTo(px, chartArea.top);
      ctx.lineTo(px, chartArea.bottom);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(chartArea.left, py);
      ctx.lineTo(chartArea.right, py);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.font = '700 10px Segoe UI, system-ui, sans-serif';
      ctx.fillStyle = 'rgba(5, 150, 105, 0.85)';
      ctx.textAlign = 'right';
      ctx.fillText('ESTRELLA (Invertir)', chartArea.right - 8, chartArea.top + 14);

      ctx.fillStyle = 'rgba(220, 38, 38, 0.85)';
      ctx.textAlign = 'left';
      ctx.fillText('BAJO DESEMPEÑO (Revisar/Recortar)', chartArea.left + 8, chartArea.bottom - 10);

      // Nombre de las burbujas
      const meta = chart.getDatasetMeta(0);
      ctx.font = '600 10px Space Grotesk, Segoe UI, system-ui, sans-serif';
      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      meta.data.forEach((pt, idx) => {
        const raw = points[idx];
        if (!raw) return;
        const shortName = raw.label.length > 16 ? raw.label.slice(0, 15) + '…' : raw.label;
        ctx.fillText(shortName, pt.x, pt.y - (raw.r || 8) - 4);
      });
      ctx.restore();
    }
  }
};

if (typeof Chart !== 'undefined') {
  Chart.defaults.color = '#cbd5e1';
  Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.08)';
  Chart.register(hmAnnotationPlugin);
}

// =========================================================
// APARTADO 1: DESEMPEÑO DE PRENDAS Y CATÁLOGO
// =========================================================

function renderTopPrendas(data) {
  const ctx = document.getElementById('chartTopPrendas');
  destroyChart('topPrendas');
  if (!ctx || !data?.length) return;

  chartInstances.topPrendas = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map((d) => d.nombre_tipo_producto || d.product_type_name),
      datasets: [{
        label: 'Unidades Vendidas',
        data: data.map((d) => d.unidades),
        backgroundColor: '#1d4ed8',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      layout: { padding: { right: 55 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            afterLabel: (item) => {
              const row = data[item.dataIndex];
              return `Ingreso índice: ${Number(row.ingreso_total || 0).toFixed(2)}`;
            }
          }
        }
      },
      scales: {
        x: { beginAtZero: true, grid: { color: 'rgba(255, 255, 255, 0.08)' } },
        y: { grid: { display: false } }
      }
    }
  });
}

function renderSegmentos(data) {
  const ctx = document.getElementById('chartSegmentos');
  destroyChart('segmentos');
  if (!ctx || !data?.length) return;

  const total = data.reduce((s, d) => s + Number(d.unidades || 0), 0) || 1;
  chartInstances.segmentos = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: data.map((d) => d.index_group_name),
      datasets: [{
        data: data.map((d) => d.unidades),
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#64748b'],
        borderWidth: 2,
        borderColor: '#0e1422'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: (item) => {
              const val = Number(item.raw || 0);
              const pct = ((val / total) * 100).toFixed(1);
              return ` ${item.label}: ${val.toLocaleString('es-MX')} u. (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

function renderColores(data) {
  const ctx = document.getElementById('chartColores');
  destroyChart('colores');
  if (!ctx || !data?.length) return;

  chartInstances.colores = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map((d) => d.colour_group_name),
      datasets: [
        {
          label: 'Liso',
          data: data.map((d) => d.lisos),
          backgroundColor: '#2563eb',
          borderRadius: 4
        },
        {
          label: 'Estampado / Textura',
          data: data.map((d) => d.estampados),
          backgroundColor: '#38bdf8',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: { legend: { position: 'bottom' } },
      scales: {
        x: { stacked: true, beginAtZero: true, grid: { color: 'rgba(255, 255, 255, 0.08)' } },
        y: { stacked: true, grid: { display: false } }
      }
    }
  });
}

async function cargarGraficasApartado1(q) {
  const [topPrendas, segmentos, colores] = await Promise.all([
    fetchJson('/apartado1/top-prendas', q),
    fetchJson('/apartado1/segmentos', q),
    fetchJson('/apartado1/colores', q)
  ]);
  requestAnimationFrame(() => {
    renderTopPrendas(topPrendas);
    renderSegmentos(segmentos);
    renderColores(colores);
  });
}

// =========================================================
// APARTADO 2: TENDENCIAS TEMPORALES Y CANALES DE VENTA
// =========================================================

function renderEvolucionCanales(data) {
  const ctx = document.getElementById('chartEvolucionCanales');
  destroyChart('evolucionCanales');
  if (!ctx || !data?.length) return;

  chartInstances.evolucionCanales = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((d) => d.periodo),
      datasets: [
        {
          label: 'Tienda Física',
          data: data.map((d) => d.tienda),
          borderColor: '#1d4ed8',
          backgroundColor: 'rgba(29, 78, 216, 0.10)',
          fill: true,
          tension: 0.3,
          pointRadius: 3
        },
        {
          label: 'Online',
          data: data.map((d) => d.online),
          borderColor: '#059669',
          backgroundColor: 'rgba(5, 150, 105, 0.10)',
          fill: true,
          tension: 0.3,
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { position: 'bottom' } },
      scales: {
        y: { beginAtZero: true, grid: { color: 'rgba(255, 255, 255, 0.08)' } },
        x: { grid: { display: false } }
      }
    }
  });
}

function renderComparativaCanal(data) {
  const ctx = document.getElementById('chartComparativaCanal');
  destroyChart('comparativaCanal');
  if (!ctx || !data?.length) return;

  chartInstances.comparativaCanal = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map((d) => d.canal),
      datasets: [
        {
          label: 'Participación de Unidades (%)',
          data: data.map((d) => d.porcentaje),
          backgroundColor: '#1d4ed8',
          borderRadius: 6,
          yAxisID: 'y'
        },
        {
          label: 'Ticket Promedio (Índice)',
          data: data.map((d) => Number(d.ticket_promedio || 0).toFixed(4)),
          backgroundColor: '#d97706',
          borderRadius: 6,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            afterBody: (items) => {
              const row = data[items[0].dataIndex];
              return `Unidades: ${Number(row.unidades).toLocaleString('es-MX')}`;
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          position: 'left',
          beginAtZero: true,
          max: 100,
          title: { display: true, text: 'Participación (%)' }
        },
        y1: {
          type: 'linear',
          position: 'right',
          beginAtZero: true,
          grid: { drawOnChartArea: false },
          title: { display: true, text: 'Valor Promedio (Índice)' }
        }
      }
    }
  });
}

function renderDiasSemana(data) {
  const ctx = document.getElementById('chartDiasSemana');
  destroyChart('diasSemana');
  if (!ctx || !data?.length) return;

  chartInstances.diasSemana = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map((d) => d.dia_nombre),
      datasets: [
        {
          label: 'Tienda Física',
          data: data.map((d) => d.tienda),
          backgroundColor: '#1d4ed8',
          borderRadius: 4
        },
        {
          label: 'Online',
          data: data.map((d) => d.online),
          backgroundColor: '#059669',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } },
      scales: {
        y: { beginAtZero: true, grid: { color: 'rgba(255, 255, 255, 0.08)' } },
        x: { grid: { display: false } }
      }
    }
  });
}

async function cargarGraficasApartado2(q) {
  const [evolucion, canales, dias] = await Promise.all([
    fetchJson('/apartado2/evolucion', q),
    fetchJson('/apartado2/canales', q),
    fetchJson('/apartado2/dias-semana', q)
  ]);
  requestAnimationFrame(() => {
    renderEvolucionCanales(evolucion);
    renderComparativaCanal(canales);
    renderDiasSemana(dias);
  });
}

// =========================================================
// APARTADO 3: DECISIONES DE INVERSIÓN (DUEÑOS)
// =========================================================

function renderMatrizPortafolio(data) {
  const ctx = document.getElementById('chartMatrizPortafolio');
  destroyChart('matrizPortafolio');
  if (!ctx || !data?.length) return;

  const maxSkus = Math.max(...data.map((d) => Number(d.modelos_catalogo || 1)), 1);
  const bubbleData = data.map((d) => ({
    x: Number(d.unidades || 0),
    y: Number(Number(d.ingreso_total || 0).toFixed(2)),
    r: Math.max(7, Math.min(26, Math.round((Number(d.modelos_catalogo || 1) / maxSkus) * 24))),
    label: d.garment_group_name,
    skus: Number(d.modelos_catalogo || 1)
  }));

  chartInstances.matrizPortafolio = new Chart(ctx, {
    type: 'bubble',
    data: {
      datasets: [{
        label: 'Grupo de Prenda (tamaño = modelos en catálogo)',
        data: bubbleData,
        backgroundColor: 'rgba(29, 78, 216, 0.45)',
        borderColor: '#1d4ed8',
        borderWidth: 1.5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 24, right: 24 } },
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: (item) => {
              const p = item.raw;
              return `${p.label}: ${p.x.toLocaleString('es-MX')} u. | Ingreso índice: ${p.y} | Modelos (SKUs): ${p.skus}`;
            }
          }
        }
      },
      scales: {
        x: { title: { display: true, text: 'Unidades Vendidas (Rotación)' }, beginAtZero: true },
        y: { title: { display: true, text: 'Ingreso Total (Índice)' }, beginAtZero: true }
      }
    }
  });
}

function renderCrecimientoSecciones(data) {
  const ctx = document.getElementById('chartCrecimientoSecciones');
  destroyChart('crecimientoSecciones');
  if (!ctx || !data?.length) return;

  const values = data.map((d) => Number(d.variacion_pct || 0));
  chartInstances.crecimientoSecciones = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map((d) => d.section_name),
      datasets: [{
        label: 'Variación % (2da mitad vs 1ra mitad)',
        data: values,
        backgroundColor: values.map((v) => (v >= 0 ? '#059669' : '#dc2626')),
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      layout: { padding: { left: 48, right: 54 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (item) => {
              const r = data[item.dataIndex];
              const s = r.variacion_pct >= 0 ? '+' : '';
              return ` Variación: ${s}${r.variacion_pct}% (P1: ${Number(r.ingreso_p1).toFixed(2)} → P2: ${Number(r.ingreso_p2).toFixed(2)})`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.08)' },
          title: { display: true, text: 'Crecimiento / Contracción (%)' }
        },
        y: { grid: { display: false } }
      }
    }
  });
}

function renderRetornoLealtad(data) {
  const ctx = document.getElementById('chartRetornoLealtad');
  destroyChart('retornoLealtad');
  if (!ctx || !data?.length) return;

  chartInstances.retornoLealtad = new Chart(ctx, {
    data: {
      labels: data.map((d) => d.segmento),
      datasets: [
        {
          type: 'bar',
          label: 'Ingreso Total (Índice)',
          data: data.map((d) => Number(Number(d.ingreso_total || 0).toFixed(2))),
          backgroundColor: '#1d4ed8',
          borderRadius: 6,
          yAxisID: 'y'
        },
        {
          type: 'line',
          label: 'Gasto Promedio por Cliente',
          data: data.map((d) => Number(Number(d.gasto_promedio_cliente || 0).toFixed(3))),
          borderColor: '#d97706',
          backgroundColor: '#d97706',
          borderWidth: 3,
          pointRadius: 5,
          tension: 0.25,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            afterBody: (items) => {
              const r = data[items[0].dataIndex];
              return `Clientes únicos: ${Number(r.clientes_unicos).toLocaleString('es-MX')} | Compras: ${Number(r.transacciones).toLocaleString('es-MX')}`;
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          position: 'left',
          beginAtZero: true,
          title: { display: true, text: 'Ingreso Total (Índice)' }
        },
        y1: {
          type: 'linear',
          position: 'right',
          beginAtZero: true,
          grid: { drawOnChartArea: false },
          title: { display: true, text: 'Gasto Promedio / Cliente' }
        }
      }
    }
  });
}

async function cargarGraficasApartado3(q) {
  const [matriz, crecimiento, lealtad] = await Promise.all([
    fetchJson('/apartado3/matriz-portafolio', q),
    fetchJson('/apartado3/crecimiento-secciones', q),
    fetchJson('/apartado3/retorno-lealtad', q)
  ]);
  requestAnimationFrame(() => {
    renderMatrizPortafolio(matriz);
    renderCrecimientoSecciones(crecimiento);
    renderRetornoLealtad(lealtad);
  });
}
