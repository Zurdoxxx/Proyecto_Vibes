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
    description: "Top básico de punto jersey suave con tirantes estrechos, ideal para combinar en capas o usar a diario.",
    colors: [
      { name: "Negro", hex: "#0c0c0c" },
      { name: "Blanco", hex: "#f8fafc" }
    ],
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
    description: "Falda de corte moderno con silueta fluida y caída ligera en tono negro clásico.",
    colors: [
      { name: "Negro", hex: "#141414" }
    ],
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
    description: "Blusa tipo túnica en tejido suave de caída fluida en elegante tono azul oscuro.",
    colors: [
      { name: "Azul Oscuro", hex: "#1e3a8a" }
    ],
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
    description: "Chamarra estilo Harrington con capucha integrada, cierre frontal y corte urbano.",
    colors: [
      { name: "Negro", hex: "#0f172a" }
    ],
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
    description: "Playera ligera en tejido de punto jaspeado azul claro, fresca y cómoda para el día a día.",
    colors: [
      { name: "Azul Claro", hex: "#60a5fa" }
    ],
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
    description: "Pantalón jogger de corte relajado con cintura ajustable y puños elásticos en tono gris oscuro.",
    colors: [
      { name: "Gris Oscuro", hex: "#475569" }
    ],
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
    description: "Chamarra acolchada ligera para exterior en acabado azul oscuro con bolsillos con cierre.",
    colors: [
      { name: "Azul Oscuro", hex: "#0353ff" }
    ],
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
    description: "Mochila resistente con compartimento principal amplio, bolsillo frontal y tirantes acolchados.",
    colors: [
      { name: "Negro", hex: "#0c0c0c" }
    ],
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
    description: "Camisa de franela suave con diseño de cuadros clásicos, ideal para llevar abierta o cerrada.",
    colors: [
      { name: "Morado Oscuro", hex: "#4c1d95" }
    ],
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
    description: "Pantalón deportivo ligero de tejido plano transpirable con corte cómodo para movimiento libre.",
    colors: [
      { name: "Negro", hex: "#0c0c0c" }
    ],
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
    description: "Blazer de corte regular en acabado negro mate, perfecto para elevar cualquier outfit.",
    colors: [
      { name: "Negro Mate", hex: "#141414" }
    ],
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
    description: "Bolso tipo Tote amplio, versátil y práctico para acompañarte todos los días.",
    colors: [
      { name: "Negro", hex: "#0c0c0c" }
    ],
    sizes: ["Unitalla"]
  }
];

const moodCopy = {
  nocturna: {
    title: "Noche urbana en tonos oscuros",
    text: "Combina Strap top, Jodi skirt o el blazer Matt Black con Fix it tote bag para un look nocturno impecable."
  },
  pastel: {
    title: "Casual fresco en tonos azules",
    text: "Combina Nora tee o Glans tunic con Fuji jacket para un look ligero y relajado de uso diario."
  },
  lunar: {
    title: "Confort diario & Streetwear",
    text: "Elige la chamarra Mr Harrington w/hood con Jerry jogger bottoms y la mochila Backpack Oliver."
  }
};

const fallbackSeedUsers = [
  {
    id: "69",
    cliente_sk: 69,
    id_cliente: "0003465180684546414b14223a23b1c0a3a18d70e818a97e480a5e9a3fb33c5d",
    name: "Valeria Mendoza",
    email: "valeria@gmail.com",
    password: "123456",
    gender: "femenino",
    age: 22,
    club: "ACTIVO",
    status: "Activo",
    role: "cliente",
    preferences: [0, 1, 1, 1],
    prendaActual: "Lage (Top)",
    purchases: [
      { orderId: "HM-20200624-1", date: "2020-06-24", productId: "0790096001", id_articulo: "0790096001", name: "Lage (Top)", tipo_prenda: "Prenda Superior", color: "Negro", price: 470, qty: 1, channel: "En Línea", image: "/hm_images/079/0790096001.jpg" },
      { orderId: "HM-20200624-2", date: "2020-06-24", productId: "0824995001", id_articulo: "0824995001", name: "Lola Lace String (Ropa interior)", tipo_prenda: "Prenda Inferior", color: "Negro", price: 199, qty: 1, channel: "En Línea", image: "/hm_images/082/0824995001.jpg" }
    ]
  },
  {
    id: "226",
    cliente_sk: 226,
    name: "Camila Torres",
    email: "camila@gmail.com",
    password: "123456",
    gender: "femenino",
    age: 26,
    club: "ACTIVO",
    status: "Activo",
    role: "cliente",
    preferences: [0, 1, 1, 0],
    prendaActual: "Durum Wrap Blouse (Blusa)",
    purchases: [
      { orderId: "HM-20190724-1", date: "2019-07-24", productId: "0732573008", id_articulo: "0732573008", name: "Durum Wrap Blouse (Blusa)", tipo_prenda: "Prenda Superior", color: "Negro", price: 399, qty: 1, channel: "En Línea", image: "/hm_images/073/0732573008.jpg" }
    ]
  },
  {
    id: "181",
    cliente_sk: 181,
    name: "Sofía Hernández",
    email: "sofia@gmail.com",
    password: "123456",
    gender: "femenino",
    age: 24,
    club: "ACTIVO",
    status: "Activo",
    role: "cliente",
    preferences: [0, 1, 1, 1],
    prendaActual: "APOLLO HW seamless tights (Leggings / Mallas)",
    purchases: [
      { orderId: "HM-20190928-1", date: "2019-09-28", productId: "0740498001", id_articulo: "0740498001", name: "APOLLO HW seamless tights (Leggings / Mallas)", tipo_prenda: "Prenda Inferior", color: "Negro", price: 460, qty: 1, channel: "Tienda Física", image: "/hm_images/074/0740498001.jpg" }
    ]
  },
  {
    id: "7897",
    cliente_sk: 7897,
    name: "Alejandro Guzmán",
    email: "alejandro@gmail.com",
    password: "123456",
    gender: "masculino",
    age: 28,
    club: "ACTIVO",
    status: "Activo",
    role: "cliente",
    preferences: [1, 0, 1, 1],
    prendaActual: "Mr Harrington w/hood (Chamarra)",
    purchases: [
      { orderId: "HM-20200315-1", date: "2020-03-15", productId: "0176209023", id_articulo: "0176209023", name: "Mr Harrington w/hood (Chamarra)", tipo_prenda: "Abrigo / Exterior", color: "Negro", price: 999, qty: 1, channel: "En Línea", image: "/hm_images/017/0176209023.jpg" }
    ]
  }
];

const currency = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0
});

const productGrid = document.querySelector("#productGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");
const filterChips = document.querySelectorAll(".filter-chip");
const cartDrawer = document.querySelector("#cartDrawer");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const wishlistCount = document.querySelector("#wishlistCount");
const checkoutItems = document.querySelector("#checkoutItems");
const checkoutTotal = document.querySelector("#checkoutTotal");
const quickViewContent = document.querySelector("#quickViewContent");
const toast = document.querySelector("#toast");
const backToTop = document.querySelector("#backToTop");
const accountLabel = document.querySelector("#accountLabel");
const openAuthButton = document.querySelector("#openAuth");
const logoutButton = document.querySelector("#logoutButton");
const loginForm = document.querySelector("#loginForm");
const registerForm = document.querySelector("#registerForm");
const authTabs = document.querySelectorAll("[data-auth-tab]");
const authPanels = document.querySelectorAll("[data-auth-panel]");
const profileStatus = document.querySelector("#profileStatus");
const profileName = document.querySelector("#profileName");
const profileEmail = document.querySelector("#profileEmail");
const profileAuthButton = document.querySelector("#profileAuthButton");
const orderHistoryList = document.querySelector("#orderHistoryList");
const contactForm = document.querySelector("#contactForm");
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const navBackdrop = document.querySelector("#navBackdrop");
const mobileNavQuery = window.matchMedia("(max-width: 980px)");

let activeFilter = "all";
let showWishlistOnly = false;
let products = loadState("vibes-products-hm-dwh-v7", initialProducts);
let extraProducts = loadState("vibes-extra-products", {});
let cart = loadState("vibes-cart", []);
let wishlist = new Set(loadState("vibes-wishlist", []));
let users = loadState("vibes-users-dwh-v4", fallbackSeedUsers);
let currentUser = loadState("vibes-session-dwh-v4", null);
let quickSelection = null;
let toastTimer = null;
let recRequestToken = 0;
let userHasInteractedWithRecommender = false;

function loadState(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem("vibes-cart", JSON.stringify(cart));
  localStorage.setItem("vibes-wishlist", JSON.stringify([...wishlist]));
}

function saveUsers() {
  localStorage.setItem("vibes-users-dwh-v4", JSON.stringify(users));
}

function saveSession() {
  if (currentUser) {
    localStorage.setItem("vibes-session-dwh-v4", JSON.stringify(currentUser));
    return;
  }
  localStorage.removeItem("vibes-session-dwh-v4");
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function isAdmin() {
  return Boolean(currentUser && currentUser.role === "admin");
}

function formatMoney(value) {
  return currency.format(value);
}

function getProduct(id) {
  return products.find((product) => product.id === id) || extraProducts[id];
}

function stripCodeTag(text) {
  return String(text || "").replace(/\s*\(#\d+\)/g, "").trim();
}

function describeStyleVector(prefs) {
  const labels = ["Estilo urbano", "Toques llamativos", "Tonos oscuros", "Confort diario"];
  const active = (prefs || []).map((v, i) => (Number(v) === 1 ? labels[i] : null)).filter(Boolean);
  return active.length ? active.join(" · ") : "Minimalista versátil";
}

// Convierte un artículo del catálogo al formato de producto de la tienda
function mapCatalogItem(item, idx = 0) {
  const catMap = {
    "Prenda Superior": "tops",
    "Prenda Inferior": "bottoms",
    "Abrigo / Exterior": "outerwear",
    "Cuerpo Completo": "fullbody",
    "Accesorios": "accessories"
  };
  return {
    id: item.id_articulo,
    id_articulo: item.id_articulo,
    name: stripCodeTag(item.titulo),
    category: catMap[item.tipo_prenda] || "tops",
    categoryLabel: item.tipo_prenda,
    price: Number(item.precio) || 399,
    oldPrice: idx % 3 === 0 ? Math.round((Number(item.precio) || 399) * 1.22) : null,
    rating: Number((4.7 + (idx % 4) * 0.1).toFixed(1)),
    stock: 8 + (idx % 14),
    badge: item.genero_dwh || "Colección",
    image: item.imagen,
    theme: "theme-aurora",
    description: `${item.tipo_producto_dwh || item.tipo_prenda} de la línea ${item.genero_dwh || "VIbes"} en color ${(item.color_dwh || "Negro").toLowerCase()} con acabado ${(item.apariencia_dwh || "liso").toLowerCase()}.`,
    colors: [{ name: item.color_dwh || "Negro", hex: "#141414" }],
    sizes: item.tipo_prenda === "Accesorios" ? ["Unitalla"] : ["XS", "S", "M", "L"]
  };
}

// Registra prendas recomendadas por el asistente para poder agregarlas al carrito sin alterar el catálogo fijo de la tienda
function registerExtraProducts(items) {
  (items || []).filter(Boolean).forEach((item) => {
    if (!products.some((p) => p.id === item.id_articulo)) {
      extraProducts[item.id_articulo] = mapCatalogItem(item, 1);
    }
  });
  localStorage.setItem("vibes-extra-products", JSON.stringify(extraProducts));
}

function getCartKey(productId, size, color) {
  return `${productId}-${size}-${color}`;
}

async function syncCustomersFromDatabase() {
  try {
    // 1. Mantener en la vitrina los productos curados de la tienda (o cambios guardados desde Admin CRUD)
    const adminSaved = loadState("vibes-products-hm-dwh-v7", null);
    if (Array.isArray(adminSaved) && adminSaved.length) {
      products = adminSaved;
      renderProducts();
      renderCart();
    }

    // 2. Sincronizar clientes reales con su historial de compras
    const res = await fetch("/api/clientes-db");
    if (!res.ok) return;
    const dbList = await res.json();
    if (Array.isArray(dbList) && dbList.length) {
      users = dbList;
      saveUsers();
      if (currentUser && !isAdmin()) {
        const updated = users.find((u) => u.email === currentUser.email || String(u.cliente_sk) === String(currentUser.cliente_sk));
        if (updated) {
          currentUser = updated;
          saveSession();
        }
      }
      // Actualizar perfil e historial sin pisar lo que el usuario ya eligió en el recomendador
      renderProfile();
      renderOrderHistory();
    }
  } catch {
    // Usar respaldo local si es necesario
  }
}

function renderAccount() {
  if (currentUser) {
    if (isAdmin()) {
      const isPreview = window.location.search.includes("preview=1");
      if (!isPreview) {
        window.location.href = "/admin.html";
        return;
      }
      accountLabel.textContent = "Volver a Admin";
      logoutButton.hidden = false;
      renderProfile();
      renderOrderHistory();
      return;
    }

    const firstName = currentUser.name.split(" ")[0] || "VIbes";
    accountLabel.textContent = `Hola, ${firstName}`;
    openAuthButton.setAttribute("aria-label", `Cuenta activa de ${currentUser.name}`);
    logoutButton.hidden = false;
    renderProfile();
    renderOrderHistory();
    applyUserDefaultPreferences();
    runNeuralRecommender();
    return;
  }

  accountLabel.textContent = "Entrar";
  openAuthButton.setAttribute("aria-label", "Abrir inicio de sesion");
  logoutButton.hidden = true;
  renderProfile();
  renderOrderHistory();
  runNeuralRecommender();
}

function renderProfile() {
  if (currentUser) {
    profileStatus.textContent = isAdmin() ? "Administrador" : `Miembro Club ${currentUser.club || "ACTIVO"}`;
    profileName.textContent = currentUser.name;
    const histCount = (currentUser.purchases || []).reduce((acc, p) => acc + Number(p.qty || 1), 0);
    profileEmail.textContent = `${currentUser.email} · ${currentUser.age || 25} años · ${histCount} prendas en tu historial`;
    profileAuthButton.textContent = isAdmin() ? "Ir al panel administrador" : "Descubrir mi próximo outfit";
    return;
  }

  profileStatus.textContent = "Invitado";
  profileName.textContent = "Sin sesion activa";
  profileEmail.textContent = "Inicia sesion con tu cuenta para cargar tu historial de compras y personalizar tus recomendaciones.";
  profileAuthButton.textContent = "Abrir login";
}

function renderOrderHistory() {
  const subtitle = document.querySelector("#orderHistorySubtitle");
  if (!currentUser) {
    if (subtitle) subtitle.textContent = "Inicia sesion para consultar tus pedidos anteriores";
    orderHistoryList.innerHTML = `
      <article class="order-card">
        <div>
          <strong>Sin sesion iniciada</strong>
          <span>Inicia sesion con tu correo para ver tus compras anteriores y recibir sugerencias hechas a tu medida.</span>
        </div>
      </article>
    `;
    return;
  }

  const prendaAsignada = stripCodeTag(currentUser.prendaActual || currentUser.prenda_actual || "Strap top (Camiseta sin mangas)");
  const styleText = describeStyleVector(currentUser.preferences || [0, 1, 1, 1]);
  const purchases = currentUser.purchases || [];
  if (subtitle) {
    subtitle.textContent = `${purchases.length} compras registradas · Tu estilo: ${styleText}`;
  }

  const assignedCard = `
    <article class="order-card" style="border-color: rgba(61, 154, 255, 0.45); background: rgba(0, 122, 255, 0.08);">
      <div>
        <strong>Tu pieza favorita actual: ${prendaAsignada}</strong>
        <span>Estilo afin a ti: ${styleText} &bull; Categoría favorita: ${currentUser.tipo_prenda || "Prenda Superior"}</span>
      </div>
      <div>
        <span class="status-pill">Tu Estilo</span>
      </div>
    </article>
  `;

  const historyCards = purchases.slice(0, 6).map((tx) => `
    <article class="order-card" style="display: grid; grid-template-columns: 54px 1fr auto; gap: 0.9rem; align-items: center;">
      <span class="hm-photo-frame order-thumb"><img src="${tx.image || `/hm_images/${String(tx.id_articulo || "0108775015").slice(0, 3)}/${tx.id_articulo || "0108775015"}.jpg`}" alt="${stripCodeTag(tx.name)}" loading="lazy"></span>
      <div>
        <strong>${stripCodeTag(tx.name)}</strong>
        <span>Fecha: ${tx.date} &bull; ${tx.channel} &bull; ${tx.tipo_prenda || ""} (${tx.color || "Tono clásico"}) &bull; Cant: ${tx.qty || 1}</span>
      </div>
      <div style="text-align: right;">
        <strong style="display: block;">${formatMoney(tx.price || 399)}</strong>
        <span class="status-pill" style="font-size: 0.7rem;">Comprado</span>
      </div>
    </article>
  `).join("");

  orderHistoryList.innerHTML = assignedCard + historyCards;
}

function applyUserDefaultPreferences(force = false) {
  if (!force && userHasInteractedWithRecommender) return;
  const prefs = currentUser?.preferences || [0, 1, 1, 1];
  const checkboxes = document.querySelectorAll('input[name="rl_pref"]');
  checkboxes.forEach((cb, idx) => {
    cb.checked = Number(prefs[idx]) === 1;
  });
  const selTipo = document.querySelector("#prefTipo");
  if (selTipo && currentUser?.tipo_prenda) {
    selTipo.value = currentUser.tipo_prenda;
  }
}

// ============================================================================
// ASISTENTE DE ESTILO PERSONALIZADO (CON ANIMACIÓN VISUAL DE RED NEURONAL)
// ============================================================================
function createNeuralThinkingMarkup() {
  return `
    <div class="neural-thinking-stage" role="status" aria-live="polite">
      <div class="neural-canvas-wrap">
        <svg class="neural-svg" viewBox="0 0 420 180" aria-hidden="true">
          <defs>
            <linearGradient id="synapseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#3d9aff" stop-opacity="0.2" />
              <stop offset="50%" stop-color="#007aff" stop-opacity="0.95" />
              <stop offset="100%" stop-color="#10b981" stop-opacity="0.85" />
            </linearGradient>
            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
              <stop offset="45%" stop-color="#3d9aff" stop-opacity="0.9" />
              <stop offset="100%" stop-color="#007aff" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Conexiones sinápticas Capa 1 -> Capa 2 -->
          <g class="neural-links">
            <line x1="55" y1="32" x2="155" y2="25" />
            <line x1="55" y1="32" x2="155" y2="68" />
            <line x1="55" y1="32" x2="155" y2="112" />
            <line x1="55" y1="70" x2="155" y2="25" />
            <line x1="55" y1="70" x2="155" y2="68" />
            <line x1="55" y1="70" x2="155" y2="112" />
            <line x1="55" y1="70" x2="155" y2="155" />
            <line x1="55" y1="110" x2="155" y2="68" />
            <line x1="55" y1="110" x2="155" y2="112" />
            <line x1="55" y1="110" x2="155" y2="155" />
            <line x1="55" y1="148" x2="155" y2="68" />
            <line x1="55" y1="148" x2="155" y2="112" />
            <line x1="55" y1="148" x2="155" y2="155" />

            <!-- Capa 2 -> Capa 3 -->
            <line x1="155" y1="25" x2="265" y2="42" />
            <line x1="155" y1="25" x2="265" y2="90" />
            <line x1="155" y1="68" x2="265" y2="42" />
            <line x1="155" y1="68" x2="265" y2="90" />
            <line x1="155" y1="68" x2="265" y2="138" />
            <line x1="155" y1="112" x2="265" y2="42" />
            <line x1="155" y1="112" x2="265" y2="90" />
            <line x1="155" y1="112" x2="265" y2="138" />
            <line x1="155" y1="155" x2="265" y2="90" />
            <line x1="155" y1="155" x2="265" y2="138" />

            <!-- Capa 3 -> Nodo de salida (Outfit Ideal) -->
            <line x1="265" y1="42" x2="365" y2="90" />
            <line x1="265" y1="90" x2="365" y2="90" />
            <line x1="265" y1="138" x2="365" y2="90" />
          </g>

          <!-- Impulsos luminosos viajando por la red -->
          <g class="neural-pulses">
            <line class="pulse-line p1" x1="55" y1="32" x2="155" y2="68" />
            <line class="pulse-line p2" x1="55" y1="70" x2="155" y2="112" />
            <line class="pulse-line p3" x1="55" y1="110" x2="155" y2="68" />
            <line class="pulse-line p4" x1="55" y1="148" x2="155" y2="155" />
            <line class="pulse-line p2" x1="155" y1="68" x2="265" y2="42" />
            <line class="pulse-line p3" x1="155" y1="112" x2="265" y2="90" />
            <line class="pulse-line p4" x1="155" y1="155" x2="265" y2="138" />
            <line class="pulse-line p1" x1="265" y1="42" x2="365" y2="90" />
            <line class="pulse-line p3" x1="265" y1="90" x2="365" y2="90" />
            <line class="pulse-line p4" x1="265" y1="138" x2="365" y2="90" />
          </g>

          <!-- Nodos / Neuronas -->
          <g class="neural-nodes">
            <!-- Capa entrada -->
            <circle class="n-node layer-1" cx="55" cy="32" r="7" />
            <circle class="n-node layer-1" cx="55" cy="70" r="7" />
            <circle class="n-node layer-1" cx="55" cy="110" r="7" />
            <circle class="n-node layer-1" cx="55" cy="148" r="7" />
            <!-- Capa oculta 1 -->
            <circle class="n-node layer-2" cx="155" cy="25" r="8" />
            <circle class="n-node layer-2" cx="155" cy="68" r="8" />
            <circle class="n-node layer-2" cx="155" cy="112" r="8" />
            <circle class="n-node layer-2" cx="155" cy="155" r="8" />
            <!-- Capa oculta 2 -->
            <circle class="n-node layer-3" cx="265" cy="42" r="9" />
            <circle class="n-node layer-3" cx="265" cy="90" r="9" />
            <circle class="n-node layer-3" cx="265" cy="138" r="9" />
            <!-- Nodo salida -->
            <circle class="n-node-halo" cx="365" cy="90" r="22" fill="url(#nodeGlow)" />
            <circle class="n-node layer-out" cx="365" cy="90" r="11" />
          </g>
        </svg>
      </div>
      <div class="neural-thinking-copy">
        <span class="status-pill">Analizando tu estilo</span>
        <h4>Buscando la combinación perfecta para ti...</h4>
        <p>Conectando tus gustos con tu historial para elegir las piezas que mejor van contigo.</p>
      </div>
    </div>
  `;
}

async function runNeuralRecommender(trainNow = false) {
  const resultDiv = document.querySelector("#aiRecommendationResult");
  const summaryEl = document.querySelector("#aiRecHistorySummary");
  const badgeEl = document.querySelector("#aiRecProfileBadge");
  if (!resultDiv) return;

  // Si es una llamada automática de fondo pero el usuario ya interactuó con el recomendador, no pisar su selección
  if (!trainNow && userHasInteractedWithRecommender) return;
  if (trainNow) userHasInteractedWithRecommender = true;

  // Token único para cancelar y descartar cualquier respuesta anterior que llegue tarde
  const myToken = ++recRequestToken;

  const preferences = Array.from(document.querySelectorAll('input[name="rl_pref"]')).map((input) => (input.checked ? 1 : 0));
  const tipoPrenda = document.querySelector("#prefTipo")?.value || "todas";
  const userId = currentUser?.id || currentUser?.email || "1";
  const startedAt = Date.now();

  if (trainNow) {
    resultDiv.innerHTML = createNeuralThinkingMarkup();
  }

  try {
    // 1. Consultar perfil e historial del usuario activo
    if (currentUser) {
      const infoRes = await fetch(`/recommend/jugador/${encodeURIComponent(currentUser.email || currentUser.id)}`);
      if (myToken !== recRequestToken) return;
      if (infoRes.ok) {
        const infoData = await infoRes.json();
        if (myToken !== recRequestToken) return;
        currentUser.preferences = infoData.jugador.preferences;
        currentUser.prendaActual = infoData.juegoActual;
        currentUser.purchases = infoData.historialRealDwh || currentUser.purchases || [];
        const recentNames = currentUser.purchases.slice(0, 3).map((t) => stripCodeTag(t.name)).join(", ");
        const styleSummary = describeStyleVector(preferences);
        if (badgeEl) badgeEl.textContent = `Estilo de ${infoData.jugador.nombre.split(" ")[0]}`;
        if (summaryEl) {
          summaryEl.innerHTML = `Hola <strong>${infoData.jugador.nombre}</strong>, tomamos en cuenta tus compras recientes (<span style="color:var(--primary-light);font-weight:700;">${recentNames || stripCodeTag(infoData.juegoActual)}</span>) y tu preferencia por <strong>${styleSummary.toLowerCase()}</strong> para crear tu sugerencia.`;
        }
      }
    } else {
      if (badgeEl) badgeEl.textContent = describeStyleVector(preferences);
      if (summaryEl) summaryEl.textContent = "Inicia sesión con tu cuenta para que recordemos tus compras anteriores, o selecciona qué buscas hoy para descubrir tu próximo look.";
    }

    // 2. Solicitar recomendación personalizada (solo reentrena cuando el usuario oprime el botón)
    const res = await fetch("/recommend/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: userId,
        preferences,
        tipoPrenda,
        train: trainNow
      })
    });
    if (myToken !== recRequestToken) return;
    if (!res.ok) throw new Error("Error");
    const data = await res.json();
    if (myToken !== recRequestToken) return;

    // Si el usuario pulsó el botón, dejar que disfrute la animación de la red neuronal un instante
    if (trainNow) {
      const elapsed = Date.now() - startedAt;
      if (elapsed < 1250) {
        await new Promise((r) => setTimeout(r, 1250 - elapsed));
      }
      if (myToken !== recRequestToken) return;
    }

    const p = data.prendaRecomendada;
    const complements = data.complementosOutfit || [];
    registerExtraProducts([p, ...complements, ...(data.alternativas || [])]);
    const tagNames = ["toque urbano y casual", "diseño llamativo", "tonos oscuros", "comodidad para todo el día"];
    const activeTags = p.etiquetas.map((val, i) => (val === 1 ? tagNames[i] : null)).filter(Boolean);
    const cleanTitle = stripCodeTag(p.titulo);

    resultDiv.innerHTML = `
      <div class="ai-winner-layout">
        <div class="ai-winner-media">
          <img src="${p.imagen}" alt="${cleanTitle}">
        </div>
        <div class="ai-winner-info">
          <span class="status-pill">Recomendado para ti &bull; ${p.tipo_prenda}</span>
          <h4>${cleanTitle}</h4>
          <p class="eyebrow">${p.genero_dwh || "Colección VIbes"} &bull; Color ${p.color_dwh || "Negro"} &bull; ${formatMoney(p.precio)}</p>
          <ul class="ai-benefits-list">
            <li><strong>Por qué va contigo:</strong> Combina ${activeTags.length ? activeTags.join(", ") : "un estilo minimalista y versátil"} y armoniza con las prendas que sueles elegir.</li>
            <li><strong>Detalles de la pieza:</strong> ${p.tipo_producto_dwh || p.categoria_dwh} con acabado ${(p.apariencia_dwh || "liso").toLowerCase()}, ideal para destacar tu look.</li>
          </ul>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button class="primary-cta" type="button" data-add="${p.product_id}">Agregar al carrito</button>
            <button class="secondary-cta" type="button" id="btnAssignRecommended" data-assign-id="${p.id_articulo}" data-assign-title="${p.titulo}">Guardar como mi prenda favorita</button>
          </div>

          ${complements.length ? `
            <div class="ai-outfit-strip">
              ${complements.map((c) => `
                <div class="ai-outfit-item">
                  <span class="hm-photo-frame outfit-thumb"><img src="${c.imagen}" alt="${stripCodeTag(c.titulo)}" loading="lazy"></span>
                  <div style="flex: 1; min-width: 0;">
                    <small style="color: var(--primary-light); font-weight: 700; text-transform: uppercase; font-size: 0.7rem;">Combínalo con &bull; ${c.tipo_prenda}</small>
                    <strong style="display: block; font-size: 0.92rem;">${stripCodeTag(c.titulo)}</strong>
                    <span style="color: var(--text-gray); font-size: 0.82rem;">${c.color_dwh || ""} &bull; ${formatMoney(c.precio)}</span>
                  </div>
                  <button class="quick-button" type="button" data-add="${c.product_id}" style="min-height: 2.1rem; padding: 0 0.75rem; border-radius: 999px;">+ Carrito</button>
                </div>
              `).join("")}
            </div>
          ` : ""}

          ${(data.alternativas || []).length ? `
            <div class="ai-alt-block">
              <small class="ai-alt-label">Otras piezas que te encantarán</small>
              <div class="ai-alt-grid">
                ${data.alternativas.map((a) => `
                  <button type="button" class="ai-alt-card" data-add="${a.product_id}" title="Agregar ${stripCodeTag(a.titulo)} al carrito">
                    <span class="hm-photo-frame"><img src="${a.imagen}" alt="${stripCodeTag(a.titulo)}" loading="lazy"></span>
                    <strong>${stripCodeTag(a.titulo)}</strong>
                    <span>${a.color_dwh || ""} &bull; ${formatMoney(a.precio)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    `;

    // Botón para guardar como prenda favorita del perfil
    document.querySelector("#btnAssignRecommended")?.addEventListener("click", async (ev) => {
      const tituloPrenda = ev.currentTarget.dataset.assignTitle;
      const idArticulo = ev.currentTarget.dataset.assignId;
      const targetId = currentUser ? (currentUser.id || currentUser.email) : "69";
      const assignRes = await fetch("/recommend/asignar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: targetId,
          id_articulo: idArticulo,
          videojuego: tituloPrenda,
          preferences
        })
      });
      if (assignRes.ok) {
        const assignData = await assignRes.json();
        if (currentUser) {
          currentUser.preferences = assignData.jugador.preferences;
          currentUser.prendaActual = stripCodeTag(assignData.juegoActual);
          currentUser.prenda_actual = stripCodeTag(assignData.jugador.prenda_actual);
          saveSession();
          renderOrderHistory();
        }
        if (summaryEl) {
          summaryEl.innerHTML = `¡Listo, <strong>${assignData.jugador.nombre}</strong>! Guardamos <span style="color:var(--success);font-weight:700;">${stripCodeTag(assignData.juegoActual)}</span> en tus favoritos de estilo para afinar tus próximas sugerencias.`;
        }
        ev.currentTarget.textContent = "Guardada en tu estilo ✓";
        ev.currentTarget.disabled = true;
        showToast(`${stripCodeTag(tituloPrenda)} se guardó en tu perfil de estilo.`);
      }
    });
  } catch {
    // Silencioso
  }
}

function switchAuthTab(tabName) {
  authTabs.forEach((tab) => {
    const isActive = tab.dataset.authTab === tabName;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  authPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.authPanel === tabName);
  });
}

function prefillCheckoutFromSession() {
  if (!currentUser) return;
  const checkoutForm = document.querySelector("#checkoutForm");
  checkoutForm.elements.name.value = currentUser.name || "";
  checkoutForm.elements.email.value = currentUser.email || "";
  checkoutForm.elements.city.value = currentUser.city || "Ciudad de Mexico";
  checkoutForm.elements.zip.value = currentUser.zip || "01000";
  checkoutForm.elements.address.value = currentUser.address || "";
}

async function createAccount(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = normalizeEmail(form.elements.email.value);
  const gender = form.elements.gender?.value || "femenino";
  const password = form.elements.password.value;
  const confirmPassword = form.elements.confirmPassword.value;

  if (password.length < 6) {
    showToast("La contraseña debe tener minimo 6 caracteres.");
    return;
  }

  if (password !== confirmPassword) {
    showToast("Las contraseñas no coinciden.");
    return;
  }

  try {
    const res = await fetch("/api/clientes-db", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, gender, age: 25 })
    });
    if (!res.ok) {
      const errData = await res.json();
      showToast(errData.error || "Ese correo ya tiene cuenta.");
      switchAuthTab("login");
      return;
    }
    const createdUser = await res.json();
    users.push(createdUser);
    currentUser = createdUser;
    userHasInteractedWithRecommender = false;
    saveUsers();
    saveSession();
    renderAccount();
    form.reset();
    closeModal(document.querySelector("#authModal"));
    showToast(`Cuenta creada para ${name}. La IA aprendera de tus preferencias y compras.`);
    document.querySelector("#cuenta")?.scrollIntoView({ behavior: "smooth" });
  } catch {
    showToast("No se pudo registrar la cuenta.");
  }
}

async function loginAccount(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const email = normalizeEmail(form.elements.email.value);
  const password = form.elements.password.value;

  if ((email === "admin@hm.com" || email === "admin@vibes.mx") && password === "admin123") {
    currentUser = {
      id: "admin-1",
      name: "Administrador VIbes",
      email,
      role: "admin",
      club: "ACTIVO",
      status: "Activo"
    };
    saveSession();
    form.reset();
    window.location.href = "/admin.html";
    return;
  }

  await syncCustomersFromDatabase();
  const user = users.find((item) => item.email.toLowerCase() === email && (!item.password || item.password === password));
  if (!user) {
    showToast("Email o contraseña incorrectos.");
    return;
  }

  currentUser = { ...user, role: "cliente" };
  userHasInteractedWithRecommender = false;
  saveSession();
  renderAccount();
  form.reset();
  closeModal(document.querySelector("#authModal"));
  showToast(`Sesion iniciada. Hola, ${user.name}.`);
  document.querySelector("#cuenta")?.scrollIntoView({ behavior: "smooth" });
}

function logoutAccount() {
  const name = currentUser?.name || "tu cuenta";
  currentUser = null;
  userHasInteractedWithRecommender = false;
  saveSession();
  renderAccount();
  showToast(`Cerraste sesion de ${name}.`);
}

function getTotals() {
  const subtotal = cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const discount = subtotal >= 1600 ? Math.round(subtotal * 0.12) : subtotal >= 1000 ? Math.round(subtotal * 0.08) : 0;
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 99;
  return {
    subtotal,
    discount,
    shipping,
    total: Math.max(subtotal - discount + shipping, 0)
  };
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleProducts = products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = [product.name, product.categoryLabel, product.description, product.badge, product.id_articulo]
      .join(" ")
      .toLowerCase()
      .includes(query);
    const matchesWishlist = !showWishlistOnly || wishlist.has(product.id);
    return matchesFilter && matchesSearch && matchesWishlist;
  });

  if (sortSelect.value === "low") visibleProducts = visibleProducts.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") visibleProducts = visibleProducts.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "rating") visibleProducts = visibleProducts.sort((a, b) => b.rating - a.rating);

  productGrid.innerHTML = visibleProducts.map(createProductCard).join("");
  emptyState.hidden = visibleProducts.length > 0;
}

function createProductCard(product, index) {
  const swatches = (product.colors || [{ name: "Negro", hex: "#0c0c0c" }])
    .map((color) => `<span class="swatch" title="${color.name}" style="background:${color.hex}"></span>`)
    .join("");
  const sizes = (product.sizes || ["S", "M", "L"]).map((size) => `<span class="size-pill">${size}</span>`).join("");
  const isWished = wishlist.has(product.id);
  const isSoldOut = product.stock === 0;
  const badgeClass = isSoldOut ? "muted" : product.oldPrice ? "danger" : "";

  return `
    <article class="product-card ${isSoldOut ? "is-sold-out" : ""}" style="animation-delay:${index * 55}ms">
      <div class="product-media">
        <span class="product-badge ${badgeClass}">${isSoldOut ? "Agotado" : product.badge}</span>
        <button class="wish-toggle ${isWished ? "active" : ""}" type="button" data-wish="${product.id}" aria-label="Guardar ${product.name} en favoritos">♡</button>
        <div class="product-art">
          <img src="${product.image}" alt="${product.name}">
        </div>
      </div>
      <div class="product-info">
        <div class="product-topline">
          <div>
            <h3 class="product-title">${product.name}</h3>
            <span class="product-category">${product.categoryLabel} · ${(product.rating || 4.8).toFixed(1)} estrellas</span>
          </div>
          <div class="product-price">
            <strong>${formatMoney(product.price)}</strong>
            ${product.oldPrice ? `<del>${formatMoney(product.oldPrice)}</del>` : ""}
          </div>
        </div>
        <div class="swatches">${swatches}</div>
        <div class="sizes">${sizes}</div>
        <div class="stock-visual">
          <span style="width:${Math.min(product.stock * 8, 100)}%"></span>
        </div>
        <p class="stock-label">${isSoldOut ? "Producto agotado" : `${product.stock} piezas disponibles`}</p>
        <div class="card-actions">
          <button class="add-button" type="button" data-add="${product.id}" ${isSoldOut ? "disabled" : ""}>${isSoldOut ? "Agotado" : "Agregar"}</button>
          <button class="quick-button" type="button" data-quick="${product.id}" aria-label="Vista rapida de ${product.name}">Ver</button>
        </div>
      </div>
    </article>
  `;
}

function addToCart(productId, size, color) {
  const product = getProduct(productId);
  if (!product || product.stock === 0) {
    showToast("Este producto esta agotado.");
    return;
  }

  const selectedSize = size || product.sizes[0];
  const selectedColor = color || product.colors[0].name;
  const key = getCartKey(productId, selectedSize, selectedColor);
  const existingItem = cart.find((item) => item.key === key);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      key,
      id: productId,
      size: selectedSize,
      color: selectedColor,
      qty: 1
    });
  }

  saveState();
  renderCart();
  showToast(`${product.name} se agrego al carrito.`);
}

function renderCart() {
  cart = cart.filter((item) => Boolean(getProduct(item.id)));
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  wishlistCount.textContent = wishlist.size;

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <p>Tu bolsa esta vacia.<br>Elige una prenda para empezar el ritual.</p>
      </div>
    `;
  } else {
    cartItems.innerHTML = cart.map(createCartItem).join("");
  }

  const totals = getTotals();
  document.querySelector("#subtotal").textContent = formatMoney(totals.subtotal);
  document.querySelector("#discount").textContent = `-${formatMoney(totals.discount)}`;
  document.querySelector("#shipping").textContent = totals.shipping === 0 ? "Gratis" : formatMoney(totals.shipping);
  document.querySelector("#total").textContent = formatMoney(totals.total);

  const remaining = Math.max(999 - totals.subtotal, 0);
  const progress = Math.min((totals.subtotal / 999) * 100, 100);
  document.querySelector("#shippingProgress").style.width = `${progress}%`;
  document.querySelector("#shippingMessage").textContent = totals.subtotal >= 999
    ? "Ya tienes envio gratis."
    : totals.subtotal === 0
      ? "Agrega productos para calcular envio."
      : `Te faltan ${formatMoney(remaining)} para envio gratis.`;
  document.querySelector("#shippingGoal").textContent = totals.subtotal >= 999 ? "Meta desbloqueada" : "$999 para envio gratis";

  renderCheckoutSummary();
}

function createCartItem(item) {
  const product = getProduct(item.id);
  return `
    <article class="cart-item">
      <div class="cart-thumb">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div>
        <h3>${product.name}</h3>
        <div class="cart-meta">${item.size} · ${item.color}</div>
        <div class="cart-line">
          <div class="qty-control" aria-label="Cantidad de ${product.name}">
            <button type="button" data-dec="${item.key}" aria-label="Restar cantidad">−</button>
            <span>${item.qty}</span>
            <button type="button" data-inc="${item.key}" aria-label="Sumar cantidad">+</button>
          </div>
          <strong>${formatMoney(product.price * item.qty)}</strong>
        </div>
        <button class="remove-item" type="button" data-remove="${item.key}">Eliminar</button>
      </div>
    </article>
  `;
}

function renderCheckoutSummary() {
  const totals = getTotals();
  checkoutTotal.textContent = formatMoney(totals.total);
  checkoutItems.innerHTML = cart.length
    ? cart.map((item) => {
        const product = getProduct(item.id);
        return `
          <div class="checkout-row">
            <span>${item.qty} x ${product.name}</span>
            <strong>${formatMoney(product.price * item.qty)}</strong>
          </div>
        `;
      }).join("")
    : `<p>Tu carrito esta vacio.</p>`;
}

function updateCartItem(key, action) {
  const item = cart.find((cartItem) => cartItem.key === key);
  if (!item) return;

  if (action === "inc") item.qty += 1;
  if (action === "dec") item.qty -= 1;

  cart = cart.filter((cartItem) => cartItem.qty > 0);
  saveState();
  renderCart();
}

function removeCartItem(key) {
  cart = cart.filter((item) => item.key !== key);
  saveState();
  renderCart();
  showToast("Prenda eliminada del carrito.");
}

function toggleWishlist(productId) {
  const product = getProduct(productId);
  if (!product) return;

  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    showToast(`${product.name} salio de favoritos.`);
  } else {
    wishlist.add(productId);
    showToast(`${product.name} se guardo en favoritos.`);
  }

  saveState();
  renderProducts();
  renderCart();
}

function openCartDrawer() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

function openMobileMenu() {
  if (!mobileNavQuery.matches) return;
  mainNav.classList.add("open");
  navBackdrop.classList.add("open");
  document.body.classList.add("menu-open");
  menuToggle.setAttribute("aria-expanded", "true");
  navBackdrop.setAttribute("aria-hidden", "false");
}

function closeMobileMenu() {
  mainNav.classList.remove("open");
  navBackdrop.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  navBackdrop.setAttribute("aria-hidden", "true");
}

function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.open")) {
    document.body.classList.remove("modal-open");
  }
}

function openQuickView(productId) {
  const product = getProduct(productId);
  if (!product) return;
  const isSoldOut = product.stock === 0;
  const stockPercent = Math.min(product.stock * 8, 100);
  quickSelection = {
    id: product.id,
    size: product.sizes[0],
    color: product.colors[0].name
  };

  quickViewContent.innerHTML = `
    <div class="quick-content">
      <div class="product-media">
        <span class="product-badge ${isSoldOut ? "muted" : ""}">${isSoldOut ? "Agotado" : product.badge}</span>
        <div class="product-art">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="quick-gallery" aria-label="Galeria de imagenes">
          <img src="${product.image}" alt="${product.name}">
          <img src="${product.image}" alt="${product.name}">
          <img src="${product.image}" alt="${product.name}">
        </div>
      </div>
      <div class="quick-details">
        <p class="eyebrow">${product.categoryLabel} · ${(product.rating || 4.8).toFixed(1)} estrellas</p>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="quick-price">${formatMoney(product.price)}</div>
        <div class="stock-block">
          <div>
            <span>Stock</span>
            <strong>${isSoldOut ? "Agotado" : `${product.stock} disponibles`}</strong>
          </div>
          <div class="stock-visual"><span style="width:${stockPercent}%"></span></div>
        </div>
        <div class="selector-group">
          <span>Talla</span>
          <div class="selector-options">
            ${product.sizes.map((size, index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-select-size="${size}">${size}</button>`).join("")}
          </div>
        </div>
        <div class="selector-group">
          <span>Color</span>
          <div class="selector-options">
            ${product.colors.map((color, index) => `<button class="${index === 0 ? "active" : ""}" type="button" data-select-color="${color.name}">${color.name}</button>`).join("")}
          </div>
        </div>
        <button class="primary-cta full" type="button" data-quick-add ${isSoldOut ? "disabled" : ""}>${isSoldOut ? "Producto agotado" : "Agregar seleccion al carrito"}</button>
      </div>
    </div>
  `;

  openModal(document.querySelector("#quickViewModal"));
}

function setQuickOption(button, type) {
  const group = button.closest(".selector-options");
  group.querySelectorAll("button").forEach((option) => option.classList.remove("active"));
  button.classList.add("active");

  if (type === "size") quickSelection.size = button.dataset.selectSize;
  if (type === "color") quickSelection.color = button.dataset.selectColor;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function setupReveals() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 35, 200)}ms`;
    observer.observe(item);
  });
}

async function placeOrder() {
  const orderId = `HM-${Math.floor(100000 + Math.random() * 900000)}`;
  const totalValue = getTotals().total;
  const total = formatMoney(totalValue);

  if (currentUser) {
    try {
      const res = await fetch("/api/registrar-compra", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: currentUser.email,
          items: cart,
          channel: "En Línea (E-Commerce)"
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.cliente || data.customer) {
          currentUser = data.cliente || data.customer;
          users = users.map((u) => (u.email === currentUser.email ? currentUser : u));
          saveUsers();
          saveSession();
        }
      }
    } catch {
      // Continuar localmente
    }
  }

  renderAccount();
  document.querySelector("#successText").textContent = `Numero de orden: ${orderId}. Estado: Confirmado. Total: ${total}. Tu perfil de recomendaciones IA se ha actualizado con esta compra.`;
  cart = [];
  saveState();
  renderCart();
  closeModal(document.querySelector("#checkoutModal"));
  closeCartDrawer();
  openModal(document.querySelector("#successModal"));
}

// ============================================================================
// EVENTOS DE LA TIENDA
// ============================================================================
productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const quickButton = event.target.closest("[data-quick]");
  const wishButton = event.target.closest("[data-wish]");

  if (addButton) addToCart(addButton.dataset.add);
  if (quickButton) openQuickView(quickButton.dataset.quick);
  if (wishButton) toggleWishlist(wishButton.dataset.wish);
});

document.querySelector("#aiRecommendationResult")?.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const quickButton = event.target.closest("[data-quick]");
  if (addButton) addToCart(addButton.dataset.add);
  if (quickButton) openQuickView(quickButton.dataset.quick);
});

document.querySelector("#aiRecommenderForm")?.addEventListener("change", () => {
  userHasInteractedWithRecommender = true;
});

document.querySelector("#aiRecommenderForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  userHasInteractedWithRecommender = true;
  runNeuralRecommender(true);
});

cartItems.addEventListener("click", (event) => {
  const incButton = event.target.closest("[data-inc]");
  const decButton = event.target.closest("[data-dec]");
  const removeButton = event.target.closest("[data-remove]");

  if (incButton) updateCartItem(incButton.dataset.inc, "inc");
  if (decButton) updateCartItem(decButton.dataset.dec, "dec");
  if (removeButton) removeCartItem(removeButton.dataset.remove);
});

document.addEventListener("click", (event) => {
  const modalClose = event.target.closest("[data-close-modal]");
  const sizeButton = event.target.closest("[data-select-size]");
  const colorButton = event.target.closest("[data-select-color]");
  const quickAddButton = event.target.closest("[data-quick-add]");

  if (modalClose) closeModal(modalClose.closest(".modal"));
  if (event.target.classList.contains("modal")) closeModal(event.target);
  if (sizeButton) setQuickOption(sizeButton, "size");
  if (colorButton) setQuickOption(colorButton, "color");

  if (quickAddButton && quickSelection) {
    addToCart(quickSelection.id, quickSelection.size, quickSelection.color);
    closeModal(document.querySelector("#quickViewModal"));
    openCartDrawer();
  }
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    showWishlistOnly = false;
    activeFilter = chip.dataset.filter;
    filterChips.forEach((button) => button.classList.remove("active"));
    chip.classList.add("active");
    renderProducts();
  });
});

document.querySelectorAll("[data-mood]").forEach((button) => {
  button.addEventListener("click", () => {
    const mood = moodCopy[button.dataset.mood];
    document.querySelectorAll("[data-mood]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#moodResult").innerHTML = `
      <span>Tu vibe actual</span>
      <strong>${mood.title}</strong>
      <p>${mood.text}</p>
    `;
  });
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

menuToggle.addEventListener("click", () => {
  if (mainNav.classList.contains("open")) closeMobileMenu();
  else openMobileMenu();
});
navBackdrop.addEventListener("click", closeMobileMenu);
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileNavQuery.matches) closeMobileMenu();
  });
});
mobileNavQuery.addEventListener("change", (event) => {
  if (!event.matches) closeMobileMenu();
});

document.querySelector("#openCart").addEventListener("click", openCartDrawer);
document.querySelector("#jumpCart").addEventListener("click", openCartDrawer);
document.querySelector("#closeCart").addEventListener("click", closeCartDrawer);

openAuthButton.addEventListener("click", () => {
  if (currentUser) {
    if (isAdmin()) {
      window.location.href = "/admin.html";
      return;
    }
    document.querySelector("#cuenta")?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  switchAuthTab("login");
  openModal(document.querySelector("#authModal"));
});

logoutButton.addEventListener("click", logoutAccount);
loginForm.addEventListener("submit", loginAccount);
registerForm.addEventListener("submit", createAccount);

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
});

profileAuthButton.addEventListener("click", () => {
  if (currentUser) {
    if (isAdmin()) {
      window.location.href = "/admin.html";
      return;
    }
    document.querySelector("#aiRecommenderSection")?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  switchAuthTab("login");
  openModal(document.querySelector("#authModal"));
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  showToast("Mensaje enviado. Te contactaremos pronto.");
});

document.querySelector("#openStyleQuiz").addEventListener("click", () => {
  document.querySelector("#aiRecommenderSection")?.scrollIntoView({ behavior: "smooth" });
  showToast("Selecciona tus preferencias para que la IA recomiende tu prenda ideal.");
});

document.querySelector("#wishlistButton").addEventListener("click", () => {
  if (!wishlist.size) {
    showToast("Todavia no tienes favoritos. Marca un corazon en el catalogo.");
    return;
  }
  showWishlistOnly = !showWishlistOnly;
  activeFilter = "all";
  filterChips.forEach((button) => button.classList.toggle("active", button.dataset.filter === "all"));
  renderProducts();
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth" });
  showToast(showWishlistOnly ? "Mostrando tus favoritos." : "Mostrando todo el catalogo.");
});

document.querySelector("#clearCart").addEventListener("click", () => {
  cart = [];
  saveState();
  renderCart();
  showToast("Carrito vaciado.");
});

document.querySelector("#checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Agrega al menos una prenda para continuar.");
    return;
  }
  renderCheckoutSummary();
  prefillCheckoutFromSession();
  openModal(document.querySelector("#checkoutModal"));
});

document.querySelector("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  placeOrder();
  event.currentTarget.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
    closeCartDrawer();
    document.querySelectorAll(".modal.open").forEach(closeModal);
  }
});

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 560);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderProducts();
renderCart();
renderAccount();
syncCustomersFromDatabase();
setupReveals();
