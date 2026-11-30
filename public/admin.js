const initialProducts = [
  {
    id: "0108775015",
    id_articulo: "0108775015",
    name: "Strap top (Camiseta sin mangas)",
    category: "tops",
    categoryLabel: "Prenda Superior",
    price: 299,
    oldPrice: 399,
    rating: 4.9,
    stock: 18,
    badge: "Básico",
    image: "/hm_images/010/0108775015.jpg",
    theme: "theme-aurora",
    description: "Top básico de punto jersey con tirantes estrechos.",
    colors: [{ name: "Negro", hex: "#0c0c0c" }],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "0189626001",
    id_articulo: "0189626001",
    name: "Jodi skirt (Falda)",
    category: "bottoms",
    categoryLabel: "Prenda Inferior",
    price: 499,
    oldPrice: 620,
    rating: 4.8,
    stock: 9,
    badge: "Juvenil",
    image: "/hm_images/018/0189626001.jpg",
    theme: "theme-shadow",
    description: "Falda de corte moderno con silueta fluida.",
    colors: [{ name: "Negro", hex: "#141414" }],
    sizes: ["S", "M", "L"]
  },
  {
    id: "0445358009",
    id_articulo: "0445358009",
    name: "Glans tunic (Blusa Túnica)",
    category: "tops",
    categoryLabel: "Prenda Superior",
    price: 549,
    oldPrice: null,
    rating: 4.7,
    stock: 11,
    badge: "Tendencia",
    image: "/hm_images/044/0445358009.jpg",
    theme: "theme-mint",
    description: "Blusa tipo túnica en tejido suave de caída fluida.",
    colors: [{ name: "Azul Oscuro", hex: "#1e3a8a" }],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "0176209023",
    id_articulo: "0176209023",
    name: "Mr Harrington w/hood (Chamarra)",
    category: "outerwear",
    categoryLabel: "Abrigo / Exterior",
    price: 999,
    oldPrice: 1250,
    rating: 5.0,
    stock: 7,
    badge: "Best Seller",
    image: "/hm_images/017/0176209023.jpg",
    theme: "theme-denim",
    description: "Chamarra estilo Harrington con capucha integrada.",
    colors: [{ name: "Negro", hex: "#0f172a" }],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "0189955076",
    id_articulo: "0189955076",
    name: "Nora tee (Playera Algodón)",
    category: "tops",
    categoryLabel: "Prenda Superior",
    price: 349,
    oldPrice: null,
    rating: 4.8,
    stock: 15,
    badge: "Algodón",
    image: "/hm_images/018/0189955076.jpg",
    theme: "theme-rose",
    description: "Playera ligera en tejido de punto jaspeado.",
    colors: [{ name: "Azul Claro", hex: "#60a5fa" }],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "0118458003",
    id_articulo: "0118458003",
    name: "Jerry jogger bottoms (Pantalón Jogger)",
    category: "bottoms",
    categoryLabel: "Prenda Inferior",
    price: 649,
    oldPrice: 790,
    rating: 4.9,
    stock: 14,
    badge: "Confort",
    image: "/hm_images/011/0118458003.jpg",
    theme: "theme-cream",
    description: "Pantalón jogger de corte cómodo con cintura ajustable.",
    colors: [{ name: "Gris Oscuro", hex: "#475569" }],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "0393993002",
    id_articulo: "0393993002",
    name: "Fuji jacket (Chamarra Exterior)",
    category: "outerwear",
    categoryLabel: "Abrigo / Exterior",
    price: 1199,
    oldPrice: null,
    rating: 4.9,
    stock: 6,
    badge: "Outdoor",
    image: "/hm_images/039/0393993002.jpg",
    theme: "theme-violet",
    description: "Chamarra acolchada ligera para exterior.",
    colors: [{ name: "Azul Oscuro", hex: "#0353ff" }],
    sizes: ["S", "M", "L"]
  },
  {
    id: "0382468007",
    id_articulo: "0382468007",
    name: "Backpack Oliver (Mochila)",
    category: "accessories",
    categoryLabel: "Accesorios",
    price: 699,
    oldPrice: 850,
    rating: 4.8,
    stock: 10,
    badge: "Accesorios",
    image: "/hm_images/038/0382468007.jpg",
    theme: "theme-onyx",
    description: "Mochila resistente con compartimento principal amplio.",
    colors: [{ name: "Negro", hex: "#0c0c0c" }],
    sizes: ["Unitalla"]
  },
  {
    id: "0203595034",
    id_articulo: "0203595034",
    name: "Bryn Flanel Check (Camisa Franela)",
    category: "tops",
    categoryLabel: "Prenda Superior",
    price: 599,
    oldPrice: null,
    rating: 4.8,
    stock: 12,
    badge: "Cuadros",
    image: "/hm_images/020/0203595034.jpg",
    theme: "theme-denim",
    description: "Camisa de franela suave con patrón de cuadros.",
    colors: [{ name: "Morado Oscuro", hex: "#4c1d95" }],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "0150959011",
    id_articulo: "0150959011",
    name: "THOMPSON woven sport pants",
    category: "bottoms",
    categoryLabel: "Prenda Inferior",
    price: 749,
    oldPrice: null,
    rating: 4.9,
    stock: 16,
    badge: "Deportivo",
    image: "/hm_images/015/0150959011.jpg",
    theme: "theme-aurora",
    description: "Pantalón deportivo ligero de tejido plano transpirable.",
    colors: [{ name: "Negro", hex: "#0c0c0c" }],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "0241590001",
    id_articulo: "0241590001",
    name: "Matt black regular fit blazer",
    category: "outerwear",
    categoryLabel: "Abrigo / Exterior",
    price: 1399,
    oldPrice: 1650,
    rating: 5.0,
    stock: 5,
    badge: "Sastrería",
    image: "/hm_images/024/0241590001.jpg",
    theme: "theme-shadow",
    description: "Blazer formal de corte regular en acabado negro mate.",
    colors: [{ name: "Negro Mate", hex: "#141414" }],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "0241436001",
    id_articulo: "0241436001",
    name: "Fix it tote bag (Bolso Tote)",
    category: "accessories",
    categoryLabel: "Accesorios",
    price: 399,
    oldPrice: null,
    rating: 4.7,
    stock: 20,
    badge: "Bolsos",
    image: "/hm_images/024/0241436001.jpg",
    theme: "theme-onyx",
    description: "Bolso tipo Tote amplio y práctico para uso diario.",
    colors: [{ name: "Negro", hex: "#0c0c0c" }],
    sizes: ["Unitalla"]
  }
];

const starterOrders = [
  { id: "HM-20200914", customer: "Valeria Mendoza", total: 1097, status: "Entregado", items: "Strap top (x2), Jodi skirt (x1)" },
  { id: "HM-20200902", customer: "Alejandro Torres", total: 2297, status: "Entregado", items: "Mr Harrington w/hood (x1), Jerry jogger bottoms (x2)" },
  { id: "HM-20200829", customer: "Sofía Castellanos", total: 1048, status: "Enviado", items: "Glans tunic (x1), Jodi skirt (x1)" },
  { id: "HM-20200815", customer: "Mariana Ríos", total: 1097, status: "Entregado", items: "Nora tee (x2), Fix it tote bag (x1)" }
];

const currency = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

function stripCodeTag(text) {
  return String(text || "").replace(/\s*\(#\d+\)/g, "").replace(/\s*#\d+/g, "").trim();
}

function describeStylePrefs(prefs) {
  const labels = ["Estilo urbano y casual", "Diseño llamativo", "Tonos oscuros", "Comodidad diaria"];
  const active = (prefs || []).map((v, i) => (Number(v) === 1 ? labels[i] : null)).filter(Boolean);
  return active.length ? active.join(" · ") : "Minimalista versátil";
}

function loadState(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

let products = loadState("vibes-products-hm-dwh-v7", initialProducts);
let users = [];
let orders = loadState("vibes-orders-hm-dwh-v5", starterOrders);
let mlCachedData = null;
let admRecToken = 0;

function saveProducts() {
  localStorage.setItem("vibes-products-hm-dwh-v7", JSON.stringify(products));
}

function showToast(msg) {
  const t = document.getElementById("adminToast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._admToast);
  window._admToast = setTimeout(() => t.classList.remove("show"), 2600);
}

async function fetchDatabaseCustomers() {
  try {
    // 1. Mantener los 12 productos curados de la vitrina de la tienda (sin sobrescribirlos con los 500 de ML)
    products = loadState("vibes-products-hm-dwh-v7", initialProducts);
    saveProducts();

    // 2. Sincronizar los 15 clientes reales con su historial de compras
    const res = await fetch("/api/clientes-db");
    if (!res.ok) return;
    users = await res.json();
    localStorage.setItem("vibes-users-dwh-v4", JSON.stringify(users));

    // Construir tabla de pedidos a partir de las compras de los clientes
    const realOrders = [];
    users.forEach((u) => {
      (u.purchases || []).slice(0, 2).forEach((tx, idx) => {
        realOrders.push({
          id: tx.orderId || `HM-${String(tx.date).replace(/-/g, "")}`,
          customer: `${u.name} (${u.email})`,
          total: Number(tx.price || 399) * Number(tx.qty || 1),
          status: idx === 0 ? "Entregado" : "Completado",
          items: `${stripCodeTag(tx.name)} (x${tx.qty || 1}) · ${tx.date} · ${tx.channel}`
        });
      });
    });
    if (realOrders.length) {
      orders = realOrders.slice(0, 20);
      localStorage.setItem("vibes-orders-hm-dwh-v5", JSON.stringify(orders));
    }

    renderTables();
    populateRecommenderCustomers();
  } catch {
    users = loadState("vibes-users-dwh-v4", []);
    renderTables();
  }
}

function populateRecommenderCustomers() {
  const sel = document.getElementById("admRecCustomerSelect");
  if (!sel || !users.length) return;
  const currentVal = sel.value;
  sel.innerHTML = users
    .map((u) => `<option value="${u.id}">${u.name} (${u.email})</option>`)
    .join("");
  if (currentVal && users.some((u) => String(u.id) === String(currentVal))) {
    sel.value = currentVal;
  }

  applySelectedCustomerPrefs();
  runAdminRecommender();
}

function applySelectedCustomerPrefs() {
  const id = document.getElementById("admRecCustomerSelect")?.value;
  const u = users.find((c) => String(c.id) === String(id) || String(c.cliente_sk) === String(id));
  if (!u?.preferences) return;
  const checkboxes = document.querySelectorAll('input[name="adm_rl_pref"]');
  checkboxes.forEach((cb, idx) => {
    cb.checked = Number(u.preferences[idx]) === 1;
  });
  const selTipo = document.getElementById("admPrefTipo");
  if (selTipo && u.tipo_prenda) {
    selTipo.value = u.tipo_prenda;
  }
}

function createAdminNeuralThinkingMarkup() {
  return `
    <div style="display:grid;grid-template-columns:minmax(240px,0.5fr) minmax(0,1fr);gap:1.5rem;align-items:center;padding:1.5rem;border-radius:18px;border:1px solid rgba(61,154,255,0.38);background:rgba(10,15,28,0.88);">
      <div style="display:flex;align-items:center;justify-content:center;padding:0.5rem;border-radius:14px;background:rgba(7,11,20,0.95);border:1px solid rgba(61,154,255,0.22);">
        <svg viewBox="0 0 420 180" style="width:100%;max-width:360px;height:auto;">
          <style>
            .adm-n-link { stroke: rgba(61,154,255,0.22); stroke-width: 1.4; }
            .adm-n-pulse { stroke: #3d9aff; stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 24 120; animation: admSynapse 1.2s linear infinite; }
            .adm-n-node { fill: #3d9aff; stroke: #fff; stroke-width: 1.6; animation: admNeuron 1.2s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
            .adm-n-out { fill: #10b981; stroke: #d1fae5; stroke-width: 2.2; animation: admNeuron 1.2s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
            @keyframes admSynapse { 0% { stroke-dashoffset: 140; opacity: 0.35; } 50% { opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0.35; } }
            @keyframes admNeuron { 0%, 100% { transform: scale(0.92); opacity: 0.8; } 50% { transform: scale(1.22); opacity: 1; } }
          </style>
          <g>
            <line class="adm-n-link" x1="55" y1="32" x2="155" y2="25" /><line class="adm-n-link" x1="55" y1="32" x2="155" y2="68" /><line class="adm-n-link" x1="55" y1="70" x2="155" y2="68" /><line class="adm-n-link" x1="55" y1="70" x2="155" y2="112" /><line class="adm-n-link" x1="55" y1="110" x2="155" y2="112" /><line class="adm-n-link" x1="55" y1="148" x2="155" y2="155" />
            <line class="adm-n-link" x1="155" y1="25" x2="265" y2="42" /><line class="adm-n-link" x1="155" y1="68" x2="265" y2="42" /><line class="adm-n-link" x1="155" y1="68" x2="265" y2="90" /><line class="adm-n-link" x1="155" y1="112" x2="265" y2="90" /><line class="adm-n-link" x1="155" y1="155" x2="265" y2="138" />
            <line class="adm-n-link" x1="265" y1="42" x2="365" y2="90" /><line class="adm-n-link" x1="265" y1="90" x2="365" y2="90" /><line class="adm-n-link" x1="265" y1="138" x2="365" y2="90" />
          </g>
          <g>
            <line class="adm-n-pulse" x1="55" y1="32" x2="155" y2="68" /><line class="adm-n-pulse" x1="55" y1="110" x2="155" y2="112" /><line class="adm-n-pulse" x1="155" y1="68" x2="265" y2="42" /><line class="adm-n-pulse" x1="155" y1="112" x2="265" y2="90" /><line class="adm-n-pulse" x1="265" y1="42" x2="365" y2="90" /><line class="adm-n-pulse" x1="265" y1="90" x2="365" y2="90" />
          </g>
          <g>
            <circle class="adm-n-node" cx="55" cy="32" r="7" /><circle class="adm-n-node" cx="55" cy="70" r="7" /><circle class="adm-n-node" cx="55" cy="110" r="7" /><circle class="adm-n-node" cx="55" cy="148" r="7" />
            <circle class="adm-n-node" cx="155" cy="25" r="8" /><circle class="adm-n-node" cx="155" cy="68" r="8" /><circle class="adm-n-node" cx="155" cy="112" r="8" /><circle class="adm-n-node" cx="155" cy="155" r="8" />
            <circle class="adm-n-node" cx="265" cy="42" r="9" /><circle class="adm-n-node" cx="265" cy="90" r="9" /><circle class="adm-n-node" cx="265" cy="138" r="9" />
            <circle class="adm-n-out" cx="365" cy="90" r="11" />
          </g>
        </svg>
      </div>
      <div>
        <span class="badge-pill blue">Analizando perfil del cliente</span>
        <h3 style="margin:0.5rem 0 0.35rem;">Seleccionando la mejor recomendación...</h3>
        <p style="margin:0;color:var(--text-gray);font-size:0.9rem;">Evaluando el historial de compras del cliente y sus preferencias de estilo.</p>
      </div>
    </div>
  `;
}

async function runAdminRecommender(trainNow = false) {
  const out = document.getElementById("admRecommendationOutput");
  if (!out) return;

  const myToken = ++admRecToken;
  const id = document.getElementById("admRecCustomerSelect")?.value || "69";
  const tipoPrenda = document.getElementById("admPrefTipo")?.value || "todas";
  const preferences = Array.from(document.querySelectorAll('input[name="adm_rl_pref"]')).map((cb) => (cb.checked ? 1 : 0));
  const startedAt = Date.now();

  if (trainNow) {
    out.innerHTML = createAdminNeuralThinkingMarkup();
  }

  try {
    const res = await fetch("/recommend/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, preferences, tipoPrenda, train: trainNow })
    });
    if (myToken !== admRecToken || !res.ok) return;
    const data = await res.json();
    if (myToken !== admRecToken) return;

    if (trainNow) {
      const elapsed = Date.now() - startedAt;
      if (elapsed < 1150) {
        await new Promise((r) => setTimeout(r, 1150 - elapsed));
      }
      if (myToken !== admRecToken) return;
    }

    const p = data.prendaRecomendada;
    const u = users.find((c) => String(c.id) === String(id) || String(c.cliente_sk) === String(id));
    const tagNames = ["Estilo urbano y casual", "Diseño llamativo", "Tonos oscuros", "Comodidad diaria"];
    const activeTags = p.etiquetas.map((val, i) => (val === 1 ? tagNames[i] : null)).filter(Boolean);
    const cleanTitle = stripCodeTag(p.titulo);
    const lastPurchaseClean = u ? stripCodeTag(u.prendaActual || "Strap top") : "--";
    const clientStyleText = describeStylePrefs(preferences);
    const histPreview = (u?.purchases || [])
      .slice(0, 4)
      .map((t) => `<span class="badge-pill" style="font-size:0.75rem;">${t.date}: ${stripCodeTag(t.name)}</span>`)
      .join(" ");

    out.innerHTML = `
      <div style="display: grid; grid-template-columns: minmax(210px, 0.35fr) minmax(0, 1fr); gap: 1.25rem; padding: 1.25rem; border-radius: 18px; border: 1px solid rgba(61, 154, 255, 0.35); background: rgba(10, 15, 28, 0.78); align-items: center;">
        <div style="height: 255px; border-radius: 14px; border: 1px solid rgba(61, 154, 255, 0.25); background: radial-gradient(circle at 50% 45%, rgba(61, 154, 255, 0.22), rgba(9, 13, 22, 0.96)); padding: 0.65rem; display: flex; align-items: center; justify-content: center; overflow: hidden;">
          <img src="${p.imagen}" alt="${cleanTitle}" style="width: 100%; height: 100%; object-fit: contain; border-radius: 10px; background: radial-gradient(circle, rgba(226,234,248,0.92), rgba(175,194,224,0.82)); padding: 0.45rem;">
        </div>
        <div>
          <div style="display: flex; gap: 0.6rem; flex-wrap: wrap; margin-bottom: 0.5rem;">
            <span class="badge-pill">Recomendación · ${p.tipo_prenda}</span>
            <span class="badge-pill blue">Cliente: ${u ? `${u.name} (${u.email})` : "Cliente"}</span>
          </div>
          <h3 style="margin: 0.25rem 0;">PRENDA RECOMENDADA: ${cleanTitle} (${currency.format(p.precio)})</h3>
          <p style="margin: 0.35rem 0; color: var(--text-gray); font-size: 0.88rem; line-height: 1.55;">
            <strong>Última compra del cliente:</strong> ${lastPurchaseClean} &bull; <strong>Estilo buscado:</strong> ${clientStyleText}<br>
            <strong>Detalles de la prenda:</strong> Línea ${p.genero_dwh || "Colección"} &bull; Color: ${p.color_dwh || "Negro"} &bull; ${activeTags.length ? activeTags.join(" + ") : "Básico Minimalista"}
          </p>
          ${histPreview ? `<div style="margin: 0.55rem 0; display: flex; gap: 0.4rem; flex-wrap: wrap; align-items: center;"><strong style="font-size:0.78rem;color:var(--primary-light);">COMPRAS ANTERIORES DEL CLIENTE:</strong> ${histPreview}</div>` : ""}
          <div style="margin-top: 0.85rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button class="btn-primary" type="button" id="btnAdmAssignPrenda" data-assign-id="${p.id_articulo}" data-assign-title="${cleanTitle}">Asignar Prenda Recomendada al Perfil de ${u ? u.name.split(" ")[0] : "Cliente"}</button>
          </div>
          <div style="margin-top: 0.85rem; padding-top: 0.75rem; border-top: 1px solid var(--line); display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center;">
            <strong style="font-size: 0.82rem; color: var(--primary-light);">COMPLEMENTOS PARA SU OUTFIT:</strong>
            ${(data.complementosOutfit || []).map((c) => `<span class="badge-pill blue">+ ${stripCodeTag(c.titulo)} (${c.tipo_prenda} · ${currency.format(c.precio)})</span>`).join("")}
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnAdmAssignPrenda")?.addEventListener("click", async (ev) => {
      const videojuego = ev.currentTarget.dataset.assignTitle;
      const id_articulo = ev.currentTarget.dataset.assignId;
      const assignRes = await fetch("/recommend/asignar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, id_articulo, videojuego, preferences })
      });
      if (assignRes.ok) {
        const assignData = await assignRes.json();
        showToast(assignData.message);
        await fetchDatabaseCustomers();
      }
    });
  } catch {
    // Silencioso
  }
}

function renderTables() {
  const kpiProdEl = document.getElementById("kpiProdCount");
  if (kpiProdEl) kpiProdEl.textContent = String(products.length);

  const prodBody = document.getElementById("adminProductsTable");
  if (prodBody) {
    prodBody.innerHTML = products
      .map(
        (p) => `
        <tr>
          <td><strong>${stripCodeTag(p.name)}</strong></td>
          <td>${p.categoryLabel}</td>
          <td>${p.colors?.[0]?.name || "Negro"}</td>
          <td>${p.stock} uds</td>
          <td><span class="badge-pill ${p.stock === 0 ? "danger" : ""}">${p.stock === 0 ? "Agotado" : p.badge}</span></td>
          <td><strong>${currency.format(p.price)}</strong></td>
          <td>
            <button class="tbl-btn" type="button" data-edit-prod="${p.id}">Modificar</button>
            <button class="tbl-btn del" type="button" data-del-prod="${p.id}">Quitar</button>
          </td>
        </tr>
      `
      )
      .join("");
  }

  const custQuery = (document.getElementById("customerSearchInput")?.value || "").trim().toLowerCase();
  const userBody = document.getElementById("adminUsersTable");
  if (userBody) {
    const filtered = users.filter((u) => {
      if (!custQuery) return true;
      return (
        u.name.toLowerCase().includes(custQuery) ||
        u.email.toLowerCase().includes(custQuery) ||
        (u.club && u.club.toLowerCase().includes(custQuery))
      );
    });

    userBody.innerHTML = filtered
      .map((u) => {
        const styleSummary = describeStylePrefs(u.preferences || [0, 1, 1, 1]);
        const txCount = (u.purchases || []).length || u.total_compras_dwh || 0;
        return `
        <tr>
          <td><strong>${u.name}</strong><br><small style="color: var(--text-gray);">${u.email}</small></td>
          <td>${u.age || 25} años &bull; <span class="badge-pill blue">${u.club || "ACTIVO"}</span> &bull; <strong>${txCount} compras</strong><br><small style="color: var(--text-gray);">Última prenda: ${stripCodeTag(u.prendaActual || "Strap top")} · Estilo: ${styleSummary}</small></td>
          <td><span class="badge-pill ${u.status === "Inactivo" ? "danger" : ""}">${u.status || "Activo"}</span></td>
          <td>
            <button class="tbl-btn" type="button" data-toggle-user="${u.id}">Estado</button>
            <button class="tbl-btn del" type="button" data-del-user="${u.id}">Quitar</button>
          </td>
        </tr>
      `;
      })
      .join("");
  }

  const orderBody = document.getElementById("adminOrdersTable");
  if (orderBody) {
    orderBody.innerHTML = orders
      .map(
        (o) => `
        <tr>
          <td><span class="badge-pill blue">${o.id}</span></td>
          <td><strong>${o.customer}</strong><br><small style="color: var(--text-gray);">${stripCodeTag(o.items)}</small></td>
          <td><span class="badge-pill">${o.status}</span></td>
          <td><strong>${currency.format(o.total)}</strong></td>
        </tr>
      `
      )
      .join("");
  }

  const mlSelect = document.getElementById("mlCommentProduct");
  if (mlSelect) {
    mlSelect.innerHTML = products
      .map((p) => `<option value="${p.id_articulo || "0108775015"}|${stripCodeTag(p.name)}">${stripCodeTag(p.name)}</option>`)
      .join("");
  }
}

// ============================================================================
// MACHINE LEARNING #2 (AUTOENCODER + PCA + K-MEANS EN 3,000 COMENTARIOS)
// ============================================================================
const clusterThemes = {
  0: {
    title: "Cluster 0: Calidad Textil y Diseño",
    color: "#3d9aff",
    summary: "Opiniones positivas sobre suavidad de tela, fidelidad de color, costuras y buena relación calidad-precio."
  },
  1: {
    title: "Cluster 1: Tallas y Ajuste",
    color: "#10b981",
    summary: "Comentarios sobre tallaje reducido o amplio (oversized), ajuste en cintura/hombros y cambios de talla."
  },
  2: {
    title: "Cluster 2: Logística E-Commerce y Stock",
    color: "#f59e0b",
    summary: "Reseñas sobre tiempos de entrega en línea, seguimiento de guía y disponibilidad de inventario en sucursal."
  }
};

async function loadMachineLearningClusters() {
  const badge = document.getElementById("mlStatusBadge");
  if (badge) badge.textContent = "Calculando...";
  try {
    const res = await fetch("/representaciones");
    if (!res.ok) throw new Error("Error");
    const data = await res.json();
    mlCachedData = data;
    const total = data.totalCount || data.ids.length;
    const countEl = document.getElementById("kpiMlCount");
    if (countEl) countEl.textContent = total.toLocaleString("es-MX");
    if (badge) badge.textContent = `${total.toLocaleString("es-MX")} Comentarios Clasificados`;
    renderMlPlotAndTables(data);
  } catch {
    if (badge) badge.textContent = "Servidor ML sin conexión";
  }
}

function renderMlPlotAndTables(data) {
  const plotDiv = document.getElementById("mlPlotlyChart");
  const detailsDiv = document.getElementById("mlClustersDetails");
  if (!plotDiv || !data || !window.Plotly) return;

  const { data: reducedData, clusters, ids, conversations, prendas = [], canales = [], articulos = [], details } = data;

  const traces = [0, 1, 2].map((cIdx) => {
    const indices = [];
    clusters.forEach((c, i) => {
      if (c === cIdx) indices.push(i);
    });
    const theme = clusterThemes[cIdx] || { title: `Cluster ${cIdx}`, color: "#3d9aff" };
    return {
      x: indices.map((i) => reducedData[i][0]),
      y: indices.map((i) => reducedData[i][1]),
      mode: "markers",
      type: "scattergl",
      name: `${theme.title} (${indices.length})`,
      marker: { color: theme.color, size: 7.5, opacity: 0.84 },
      text: indices.map(
        (i) =>
          `<b>Comentario #${ids[i]}</b><br>` +
          `<b>Prenda:</b> ${stripCodeTag(prendas[i] || "Prenda")}<br>` +
          `<b>Canal:</b> ${canales[i] || "En Línea"}<br>` +
          `<b>Opinión:</b> ${conversations[i]}`
      ),
      hoverinfo: "text"
    };
  });

  const layout = {
    title: {
      text: `Mapa de Representaciones Codificadas PCA (${(data.totalCount || ids.length).toLocaleString("es-MX")} Comentarios)`,
      font: { color: "#f8fafc", size: 15 }
    },
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(10,14,24,0.65)",
    font: { color: "#94a3b8", family: "Space Grotesk, sans-serif" },
    xaxis: { title: "Componente Principal 1 (PC1)", gridcolor: "rgba(255,255,255,0.08)", zerolinecolor: "rgba(255,255,255,0.16)" },
    yaxis: { title: "Componente Principal 2 (PC2)", gridcolor: "rgba(255,255,255,0.08)", zerolinecolor: "rgba(255,255,255,0.16)" },
    legend: { orientation: "h", y: -0.18 },
    margin: { t: 48, r: 24, b: 78, l: 55 }
  };

  Plotly.newPlot(plotDiv, traces, layout, { responsive: true, displaylogo: false });

  if (detailsDiv && details) {
    detailsDiv.innerHTML = details
      .map((d) => {
        const theme = clusterThemes[d.cluster] || { title: `Cluster ${d.cluster}`, summary: "" };
        return `
          <article class="cluster-card">
            <span class="badge-pill blue">${d.size.toLocaleString("es-MX")} comentarios</span>
            <h4>${theme.title}</h4>
            <p>${theme.summary}</p>
            <ul>
              ${d.examples.map((ex) => `<li>"${ex.conversacion}"</li>`).join("")}
            </ul>
          </article>
        `;
      })
      .join("");
  }

  renderMlCommentsTable();
}

function renderMlCommentsTable() {
  const tbody = document.getElementById("mlCommentsTableBody");
  const filterVal = document.getElementById("mlClusterFilter")?.value || "all";
  if (!tbody || !mlCachedData) return;

  const { data: reducedData, clusters, ids, conversations, prendas = [], canales = [] } = mlCachedData;
  const rows = [];

  for (let i = 0; i < ids.length; i++) {
    if (filterVal !== "all" && String(clusters[i]) !== filterVal) continue;
    rows.push({
      id: ids[i],
      prenda: prendas[i] || "Strap top (Camiseta sin mangas)",
      canal: canales[i] || "En Línea",
      cluster: clusters[i],
      conversacion: conversations[i],
      pc1: reducedData[i] ? reducedData[i][0].toFixed(3) : "0.000",
      pc2: reducedData[i] ? reducedData[i][1].toFixed(3) : "0.000"
    });
    if (rows.length >= 60) break;
  }

  tbody.innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td>#${r.id}</td>
        <td><strong>${r.prenda}</strong></td>
        <td>${r.canal}</td>
        <td><span class="badge-pill blue">Cluster ${r.cluster}</span></td>
        <td style="white-space: normal; min-width: 300px;">${r.conversacion}</td>
        <td>(${r.pc1}, ${r.pc2})</td>
      </tr>
    `
    )
    .join("");
}

// ============================================================================
// INICIALIZACIÓN Y EVENTOS DEL PANEL ADMINISTRADOR
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  fetchDatabaseCustomers();

  const moduleTitles = {
    "mod-bi": "Tablero Comercial y Estratégico H&M",
    "mod-ml": "Machine Learning — Recomendador Neuronal & Segmentación de Comentarios",
    "mod-tienda": "Gestión Operativa de la Tienda (Catálogo, Cuentas y Pedidos)"
  };

  document.querySelectorAll("[data-module]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.module;
      document.querySelectorAll("[data-module]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".admin-module").forEach((mod) => {
        mod.hidden = mod.id !== target;
      });
      document.getElementById("mainModuleTitle").textContent = moduleTitles[target] || "Consola de Administración";

      if (target === "mod-ml") {
        runAdminRecommender();
        if (mlCachedData) setTimeout(() => renderMlPlotAndTables(mlCachedData), 60);
        else loadMachineLearningClusters();
      } else if (target === "mod-bi") {
        if (typeof recargarApartado1 === "function") recargarApartado1();
      }
    });
  });

  document.getElementById("admRecCustomerSelect")?.addEventListener("change", () => {
    applySelectedCustomerPrefs();
    runAdminRecommender();
  });

  document.getElementById("adminRecommenderForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    runAdminRecommender(true);
  });

  document.getElementById("btnAdminLogout")?.addEventListener("click", () => {
    localStorage.removeItem("vibes-session-v3");
    localStorage.removeItem("vibes-session-dwh-v4");
    window.location.href = "/index.html";
  });

  // CRUD Productos
  const prodForm = document.getElementById("productCrudForm");
  document.getElementById("btnNewProduct")?.addEventListener("click", () => {
    prodForm.reset();
    document.getElementById("prodEditId").value = "";
    document.getElementById("productFormTitle").textContent = "Agregar Nuevo Producto";
    prodForm.hidden = false;
  });
  document.getElementById("btnCancelProduct")?.addEventListener("click", () => {
    prodForm.hidden = true;
  });

  prodForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("prodEditId").value;
    const cat = document.getElementById("prodCategory").value;
    const catLabels = { tops: "Prenda Superior", bottoms: "Prenda Inferior", outerwear: "Abrigo / Exterior", accessories: "Accesorios" };
    const codigo = document.getElementById("prodCodigo").value.trim().padStart(10, "0");
    const colorName = document.getElementById("prodColor").value.trim();

    const item = {
      id: editId || `prod-${Date.now()}`,
      id_articulo: codigo,
      name: document.getElementById("prodName").value.trim(),
      category: cat,
      categoryLabel: catLabels[cat] || "Tops",
      price: Number(document.getElementById("prodPrice").value) || 489,
      oldPrice: null,
      rating: 4.9,
      stock: Number(document.getElementById("prodStock").value) || 0,
      badge: document.getElementById("prodBadge").value.trim() || "Nuevo",
      image: document.getElementById("prodImage").value,
      theme: "theme-aurora",
      description: document.getElementById("prodDesc").value.trim(),
      colors: [{ name: colorName, hex: "#007aff" }],
      sizes: ["S", "M", "L"]
    };

    if (editId) {
      const idx = products.findIndex((p) => p.id === editId);
      if (idx !== -1) products[idx] = item;
      showToast("Producto modificado correctamente.");
    } else {
      products.unshift(item);
      showToast("Producto agregado al catálogo.");
    }

    saveProducts();
    prodForm.hidden = true;
    renderTables();
  });

  document.getElementById("adminProductsTable")?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-prod]");
    const delBtn = e.target.closest("[data-del-prod]");

    if (editBtn) {
      const p = products.find((item) => item.id === editBtn.dataset.editProd);
      if (!p) return;
      document.getElementById("prodEditId").value = p.id;
      document.getElementById("prodCodigo").value = p.id_articulo || "0108775015";
      document.getElementById("prodName").value = p.name;
      document.getElementById("prodCategory").value = p.category;
      document.getElementById("prodColor").value = p.colors?.[0]?.name || "Negro";
      document.getElementById("prodBadge").value = p.badge || "Nuevo";
      document.getElementById("prodPrice").value = p.price;
      document.getElementById("prodStock").value = p.stock;
      document.getElementById("prodImage").value = p.image;
      document.getElementById("prodDesc").value = p.description || "";
      document.getElementById("productFormTitle").textContent = `Modificar: ${p.name}`;
      prodForm.hidden = false;
    }

    if (delBtn) {
      products = products.filter((p) => p.id !== delBtn.dataset.delProd);
      saveProducts();
      renderTables();
      showToast("Producto eliminado del catálogo.");
    }
  });

  // CRUD Usuarios sincronizado con la Base de Datos (/api/clientes-db)
  const custForm = document.getElementById("customerCrudForm");
  document.getElementById("customerSearchInput")?.addEventListener("input", renderTables);
  document.getElementById("btnNewCustomer")?.addEventListener("click", () => {
    custForm.reset();
    custForm.hidden = false;
  });
  document.getElementById("btnCancelCustomer")?.addEventListener("click", () => {
    custForm.hidden = true;
  });

  custForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("custName").value.trim();
    const email = document.getElementById("custEmail").value.trim().toLowerCase();
    const gender = document.getElementById("custGender")?.value || "femenino";
    const age = Number(document.getElementById("custAge").value) || 25;

    try {
      const res = await fetch("/api/clientes-db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password: "123456", gender, age, club: "ACTIVO" })
      });
      if (res.ok) {
        await fetchDatabaseCustomers();
        custForm.hidden = true;
        showToast(`Cuenta creada para ${name} (Login: ${email} / 123456)`);
      } else {
        showToast("Ese correo ya existe en la base de datos.");
      }
    } catch {
      showToast("Error al registrar cuenta.");
    }
  });

  document.getElementById("adminUsersTable")?.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-user]");
    const delBtn = e.target.closest("[data-del-user]");
    if (toggleBtn) {
      const u = users.find((item) => item.id === toggleBtn.dataset.toggleUser);
      if (u) {
        u.status = u.status === "Activo" ? "Inactivo" : "Activo";
        renderTables();
        showToast(`Estado actualizado a ${u.status}`);
      }
    }
    if (delBtn) {
      users = users.filter((item) => item.id !== delBtn.dataset.delUser);
      renderTables();
      showToast("Cuenta eliminada.");
    }
  });

  // Machine Learning #2 (Comentarios)
  document.getElementById("mlClusterFilter")?.addEventListener("change", renderMlCommentsTable);
  document.getElementById("btnRefreshMl")?.addEventListener("click", loadMachineLearningClusters);

  document.getElementById("mlNewCommentForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const [id_articulo, prenda] = document.getElementById("mlCommentProduct").value.split("|");
    const canal = document.getElementById("mlCommentChannel").value;
    const conversacion = document.getElementById("mlCommentText").value.trim();
    if (!conversacion) return;

    const btn = document.getElementById("btnSubmitMlComment");
    if (btn) btn.textContent = "Clasificando en Red Neuronal...";

    try {
      const res = await fetch("/api/comentarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_articulo, prenda, canal, conversacion })
      });
      if (!res.ok) throw new Error("Error");
      const updated = await res.json();
      mlCachedData = updated;
      document.getElementById("mlCommentText").value = "";
      renderMlPlotAndTables(updated);
      showToast(`Comentario #${updated.newId} clasificado en Cluster ${updated.assignedCluster}.`);
    } catch {
      showToast("Error al conectar con el servidor de Machine Learning.");
    } finally {
      if (btn) btn.textContent = "Clasificar Comentario en Vivo";
    }
  });
});
