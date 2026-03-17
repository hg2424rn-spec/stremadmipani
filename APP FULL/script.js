const STORAGE_KEY = "streamadmin_final_mobile";
const THEME_KEY = "streamadmin_theme_final_mobile";

const THEMES = {
  neon_1:{category:"neon",name:"Neón Fucsia",accent:"#ff00aa",bg:"#0f0712"},
  neon_2:{category:"neon",name:"Neón Aqua",accent:"#00f7ff",bg:"#031114"},
  neon_3:{category:"neon",name:"Neón Lima",accent:"#b7ff00",bg:"#101407"},
  neon_4:{category:"neon",name:"Neón Violeta",accent:"#9d4dff",bg:"#0d0914"},
  neon_5:{category:"neon",name:"Neón Naranja",accent:"#ff7a00",bg:"#160d05"},
  neon_6:{category:"neon",name:"Neón Coral",accent:"#ff4d6d",bg:"#15090d"},
  neon_7:{category:"neon",name:"Neón Azul",accent:"#3b82ff",bg:"#08101a"},
  neon_8:{category:"neon",name:"Neón Menta",accent:"#00ffa6",bg:"#07140f"},
  neon_9:{category:"neon",name:"Neón Amarillo",accent:"#ffe600",bg:"#141205"},
  neon_10:{category:"neon",name:"Neón Frambuesa",accent:"#ff2e93",bg:"#130711"},

  matte_1:{category:"matte",name:"Mate Rojo",accent:"#b91c1c",bg:"#161010"},
  matte_2:{category:"matte",name:"Mate Azul",accent:"#1d4ed8",bg:"#0f1420"},
  matte_3:{category:"matte",name:"Mate Verde",accent:"#15803d",bg:"#0f1712"},
  matte_4:{category:"matte",name:"Mate Ciruela",accent:"#7c3aed",bg:"#120f1a"},
  matte_5:{category:"matte",name:"Mate Café",accent:"#92400e",bg:"#17120e"},
  matte_6:{category:"matte",name:"Mate Grafito",accent:"#4b5563",bg:"#111214"},
  matte_7:{category:"matte",name:"Mate Rosa",accent:"#be185d",bg:"#160e13"},
  matte_8:{category:"matte",name:"Mate Teal",accent:"#0f766e",bg:"#0b1616"},
  matte_9:{category:"matte",name:"Mate Ámbar",accent:"#b45309",bg:"#17120b"},
  matte_10:{category:"matte",name:"Mate Oliva",accent:"#4d7c0f",bg:"#11150b"},

  neonmate_1:{category:"neonmate",name:"Neon Mate Fucsia",accent:"#ff4db8",bg:"#140c13"},
  neonmate_2:{category:"neonmate",name:"Neon Mate Aqua",accent:"#38f5ff",bg:"#0a1315"},
  neonmate_3:{category:"neonmate",name:"Neon Mate Lima",accent:"#b8ff4d",bg:"#10140b"},
  neonmate_4:{category:"neonmate",name:"Neon Mate Violeta",accent:"#a970ff",bg:"#110d17"},
  neonmate_5:{category:"neonmate",name:"Neon Mate Coral",accent:"#ff6b81",bg:"#160d11"},
  neonmate_6:{category:"neonmate",name:"Neon Mate Azul",accent:"#60a5fa",bg:"#0d1118"},
  neonmate_7:{category:"neonmate",name:"Neon Mate Menta",accent:"#4ade80",bg:"#0d1510"},
  neonmate_8:{category:"neonmate",name:"Neon Mate Ámbar",accent:"#fbbf24",bg:"#17120b"},
  neonmate_9:{category:"neonmate",name:"Neon Mate Rosa",accent:"#f472b6",bg:"#160e14"},
  neonmate_10:{category:"neonmate",name:"Neon Mate Jade",accent:"#2dd4bf",bg:"#0b1414"},

  matrix_1:{category:"matrix",name:"Matrix Clásico",accent:"#00ff41",bg:"#030805"},
  matrix_2:{category:"matrix",name:"Matrix Terminal",accent:"#7CFF00",bg:"#060906"},
  matrix_3:{category:"matrix",name:"Matrix Dark",accent:"#39ff14",bg:"#010401"},
  matrix_4:{category:"matrix",name:"Matrix Jade",accent:"#00d26a",bg:"#031009"},
  matrix_5:{category:"matrix",name:"Matrix Grid",accent:"#76ff7a",bg:"#020602"}
};

let db = loadDB();
const uiState = { expandedServicios: {} };

function seedData() {
  return {
    cuentas: [
      { id: "NF-1001", servicio: "Netflix", correo: "netflix1@mail.com", password: "12345678", estado: "Disponible" },
      { id: "SP-2001", servicio: "Spotify", correo: "spotify@mail.com", password: "abcdefg", estado: "Ocupada" },
      { id: "CR-3001", servicio: "Crunchyroll", correo: "crunchy@mail.com", password: "987654321", estado: "Disponible" }
    ],
    precios: [
      { id: 1, servicio: "Netflix", precio: 120 },
      { id: 2, servicio: "Spotify", precio: 90 },
      { id: 3, servicio: "Crunchyroll", precio: 95 }
    ],
    clientes: [
      { id: 1, nombre: "Ana López", whatsapp: "8123456789", facebook: "https://facebook.com/ana.lopez", estado: "Activo" },
      { id: 2, nombre: "Carlos Méndez", whatsapp: "8112345678", facebook: "https://facebook.com/carlos.mendez", estado: "Activo" }
    ],
    pagos: [
      {
        id: randomId(),
        clienteId: 1,
        cliente: "Ana López",
        cuentaId: "NF-1001",
        servicio: "Netflix",
        precio: 120,
        periodicidad: "mensual",
        inicio: todayISO(),
        vencimiento: addMonthsISO(todayISO(), 1),
        metodo: "Transferencia",
        fechaRegistro: new Date().toISOString()
      }
    ],
    template: "Hola {nombre} 👋\n\nTu servicio de {servicio} vence el {vencimiento}.\n\nPor favor realiza el pago antes de esa fecha para evitar la suspensión."
  };
}

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : seedData();
  } catch {
    return seedData();
  }
}

function saveDB() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function randomId() {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function addMonthsISO(dateStr, months) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setMonth(d.getMonth() + months);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function formatMoney(v) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  }).format(Number(v || 0));
}

function formatDate(s) {
  if (!s) return "-";
  const d = new Date(`${s}T00:00:00`);
  return d.toLocaleDateString("es-MX", { day:"2-digit", month:"short", year:"numeric" });
}

function daysUntil(s) {
  const a = new Date(`${todayISO()}T00:00:00`);
  const b = new Date(`${s}T00:00:00`);
  return Math.ceil((b - a) / 86400000);
}

function periodicidadMeses(p) {
  return p === "bimestre" ? 2 : p === "trimestre" ? 3 : 1;
}

function val(id) {
  return document.getElementById(id).value.trim();
}

function toast(message) {
  const el = document.createElement("div");
  el.className = "fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-black border border-white/10 rounded-2xl px-4 py-3 text-sm";
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}

function switchSection(i) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(`section-${i}`).classList.add("active");
  closeOverlay();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
  const root = document.getElementById("overlay-root");
  if (root.innerHTML.trim()) return closeOverlay();

  root.innerHTML = `
    <div class="fixed inset-0 bg-black/70 z-40" onclick="closeOverlay()">
      <div class="w-72 h-full bg-zinc-950 p-4 space-y-3" onclick="event.stopPropagation()">
        <button class="w-full glass rounded-2xl p-3 text-left" onclick="switchSection(0)">📊 Panel</button>
        <button class="w-full glass rounded-2xl p-3 text-left" onclick="switchSection(1)">📋 Cuentas</button>
        <button class="w-full glass rounded-2xl p-3 text-left" onclick="switchSection(2)">💰 Precios</button>
        <button class="w-full glass rounded-2xl p-3 text-left" onclick="switchSection(3)">👥 Clientes</button>
        <button class="w-full glass rounded-2xl p-3 text-left" onclick="switchSection(4)">➕ Venta</button>
        <button class="w-full glass rounded-2xl p-3 text-left" onclick="switchSection(5)">📜 Pagos</button>
        <button class="w-full glass rounded-2xl p-3 text-left" onclick="switchSection(6)">⚙️ Config</button>
      </div>
    </div>
  `;
}

function closeOverlay() {
  document.getElementById("overlay-root").innerHTML = "";
}

function openModal(title, content) {
  document.getElementById("modal-root").innerHTML = `
    <div class="fixed inset-0 bg-black/70 z-50 flex items-end p-3" onclick="closeModal()">
      <div class="card-block w-full max-w-[430px] max-h-[88vh] overflow-y-auto modal-pop" onclick="event.stopPropagation()">
        <div class="flex justify-between items-center mb-4">
          <div class="font-bold text-xl">${title}</div>
          <button onclick="closeModal()">✕</button>
        </div>
        ${content}
      </div>
    </div>
  `;
}

function closeModal() {
  document.getElementById("modal-root").innerHTML = "";
}

function getServiceAccent(servicio) {
  const s = String(servicio || "").toLowerCase();
  if (s.includes("netflix")) return "#e50914";
  if (s.includes("disney")) return "#113ccf";
  if (s.includes("max")) return "#5b21b6";
  if (s.includes("spotify")) return "#1db954";
  if (s.includes("youtube")) return "#ff0033";
  if (s.includes("prime")) return "#00a8e1";
  if (s.includes("crunchy")) return "#f97316";
  return "var(--accent)";
}

function getServiceIcon(servicio) {
  const s = String(servicio || "").toLowerCase();
  if (s.includes("netflix")) return "🎬";
  if (s.includes("disney")) return "🏰";
  if (s.includes("max")) return "🎞️";
  if (s.includes("spotify")) return "🎵";
  if (s.includes("youtube")) return "▶️";
  if (s.includes("prime")) return "📦";
  if (s.includes("crunchy")) return "🍥";
  if (s.includes("apple")) return "🍎";
  if (s.includes("paramount")) return "🏔️";
  return "✨";
}

function hexToRgb(hex) {
  const clean = String(hex).replace("#", "");
  const full = clean.length === 3 ? clean.split("").map(x => x + x).join("") : clean;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function colorMix(hexA, hexB, ratio) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const mix = {
    r: Math.round(a.r * (1 - ratio) + b.r * ratio),
    g: Math.round(a.g * (1 - ratio) + b.g * ratio),
    b: Math.round(a.b * (1 - ratio) + b.b * ratio)
  };
  return `rgb(${mix.r}, ${mix.g}, ${mix.b})`;
}

function applyThemeStyles(theme) {
  document.documentElement.style.setProperty("--accent", theme.accent);
  document.documentElement.style.setProperty("--bg", theme.bg);
  document.documentElement.style.setProperty("--card", colorMix(theme.bg, "#ffffff", 0.08));
  document.documentElement.style.setProperty("--card-2", colorMix(theme.bg, "#ffffff", 0.14));
  document.documentElement.style.setProperty("--soft", colorMix(theme.accent, "#ffffff", 0.18));
  document.documentElement.style.setProperty("--panel", colorMix(theme.accent, theme.bg, 0.14));

  document.body.style.background = theme.bg;
  const shell = document.querySelector(".app-shell");
  if (shell) shell.style.background = theme.bg;
}

function renderAll() {
  saveDB();
  document.getElementById("stat-cuentas").textContent = db.cuentas.length;
  document.getElementById("stat-clientes").textContent = db.clientes.length;
  document.getElementById("stat-pagos").textContent = db.pagos.length;
  renderUltimasVentas();
  renderCuentas();
  renderPrecios();
  renderClientes();
  renderPagos();
  renderForms();
  renderThemes();
  document.getElementById("mensaje-template").value = db.template || "";
}

function renderUltimasVentas() {
  const cont = document.getElementById("panel-ultimas");
  const items = [...db.pagos].sort((a,b) => new Date(b.fechaRegistro) - new Date(a.fechaRegistro)).slice(0, 5);

  cont.innerHTML = items.length
    ? items.map(p => `
        <div class="card-block">
          <div class="flex items-center justify-between gap-3">
            <div>
              <div class="font-semibold">${getServiceIcon(p.servicio)} ${p.cliente}</div>
              <div class="text-xs text-white/50">${p.servicio}</div>
            </div>
            <div class="text-right">
              <div class="font-bold">${formatMoney(p.precio)}</div>
              <div class="text-xs text-white/50">${formatDate(p.vencimiento)}</div>
            </div>
          </div>
        </div>
      `).join("")
    : `<div class="text-white/50">Sin ventas todavía.</div>`;
}

function toggleServicioCuentas(servicio) {
  uiState.expandedServicios[servicio] = !uiState.expandedServicios[servicio];
  renderCuentas();
}

function renderCuentas() {
  const q = (document.getElementById("cuentas-search").value || "").toLowerCase();
  const cont = document.getElementById("lista-cuentas-cards");

  const filtered = db.cuentas
    .map((c,i) => ({ ...c, _i:i }))
    .filter(c => !q || [c.servicio,c.id,c.correo].some(v => String(v || "").toLowerCase().includes(q)));

  const groups = {};
  filtered.forEach(c => {
    if (!groups[c.servicio]) groups[c.servicio] = [];
    groups[c.servicio].push(c);
  });

  const servicios = Object.keys(groups).sort((a, b) => a.localeCompare(b, "es"));

  cont.innerHTML = servicios.length
    ? servicios.map((servicio) => {
        const cuentas = groups[servicio];
        const color = getServiceAccent(servicio);
        const abierto = !!uiState.expandedServicios[servicio];
        const servicioSafe = JSON.stringify(servicio);

        return `
          <div class="space-y-2">
            <button onclick='toggleServicioCuentas(${servicioSafe})' class="w-full rounded-2xl p-4 border text-left flex items-center justify-between gap-3" style="border-color:${color};background:rgba(255,255,255,.03)">
              <div class="min-w-0">
                <div class="font-semibold break-all" style="color:${color}">${getServiceIcon(servicio)} ${servicio}</div>
                <div class="text-xs text-white/50 mt-1">${cuentas.length} cuenta${cuentas.length === 1 ? "" : "s"}</div>
              </div>
              <div class="text-white/70 text-lg shrink-0">${abierto ? "▾" : "▸"}</div>
            </button>

            <div class="${abierto ? "space-y-3" : "hidden"}">
              ${cuentas.map(c => `
                <div class="rounded-2xl p-4 border ml-1" style="border-color:${color};background:rgba(255,255,255,.03)">
                  <div class="flex justify-between gap-3">
                    <div class="min-w-0">
                      <div class="font-semibold break-all">${c.id}</div>
                      <div class="text-xs text-white/50 break-all mt-1">${c.correo || "-"}</div>
                    </div>
                    <div class="text-xs flex items-center gap-2 ${c.estado === "Disponible" ? "text-emerald-400" : "text-amber-300"}">
                      <span class="status-dot w-2 h-2 rounded-full ${c.estado === "Disponible" ? "bg-emerald-400" : "bg-amber-300"}"></span>
                      ${c.estado}
                    </div>
                  </div>

                  <div class="mt-3 space-y-2 text-xs text-white/70 break-all">
                    <div><span class="text-white/45">Servicio:</span> <span style="color:${color}">${getServiceIcon(c.servicio)} ${c.servicio}</span></div>
                    <div><span class="text-white/45">Correo:</span> ${c.correo || "-"}</div>
                    <div><span class="text-white/45">Contraseña:</span> <span id="pwd-${c._i}">••••••••</span> <button onclick="togglePassword(${c._i}, '${encodeURIComponent(c.password || "")}')">👁</button></div>
                  </div>

                  <div class="grid grid-cols-2 gap-2 mt-3">
                    <button onclick="editarCuenta(${c._i})" class="glass rounded-xl px-3 py-2 text-sm">Editar</button>
                    <button onclick="eliminarItem('cuentas', ${c._i})" class="bg-red-600/20 text-red-300 rounded-xl px-3 py-2 text-sm">Eliminar</button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      }).join("")
    : `<div class="text-white/50">No hay cuentas.</div>`;
}

function renderPrecios() {
  document.getElementById("tabla-precios").innerHTML = db.precios.map((p,i) => {
    const color = getServiceAccent(p.servicio);
    return `
      <div class="card-block border" style="border-color:${color};background:rgba(255,255,255,.03)">
        <div class="flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="font-semibold break-all" style="color:${color}">${getServiceIcon(p.servicio)} ${p.servicio}</div>
            <div class="text-xs text-white/50">${getServiceIcon(p.servicio)} ID: ${p.id}</div>
          </div>
          <div class="text-right shrink-0">
            <div class="font-bold">${formatMoney(p.precio)}</div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2 mt-3">
          <button onclick="editarPrecio(${i})" class="glass rounded-xl px-3 py-2 text-sm">Editar</button>
          <button onclick="eliminarItem('precios', ${i})" class="bg-red-600/20 text-red-300 rounded-xl px-3 py-2 text-sm">Eliminar</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderClientes() {
  document.getElementById("lista-clientes-cards").innerHTML = db.clientes.map((c,i) => `
    <button onclick="verClienteDetalle(${i})" class="w-full card-block text-left flex items-center justify-between gap-3">
      <span class="truncate">${c.nombre}</span>
      <span>›</span>
    </button>
  `).join("");
}

function renderPagos() {
  const sel = document.getElementById("pagos-filter-cliente");
  const names = [...new Set(db.pagos.map(p => p.cliente))];
  const current = sel.dataset.keep || "todos";

  sel.innerHTML = `<option value="todos">Todos los clientes</option>` + names.map(n => `<option value="${n}">${n}</option>`).join("");
  if (names.includes(current) || current === "todos") sel.value = current;

  sel.onchange = () => {
    sel.dataset.keep = sel.value;
    renderPagos();
  };

  const filter = sel.value;
  const pagos = db.pagos.filter(p => filter === "todos" || p.cliente === filter);

  const groups = {};
  pagos.forEach(p => {
    if (!groups[p.cliente]) groups[p.cliente] = [];
    groups[p.cliente].push(p);
  });

  document.getElementById("lista-pagos").innerHTML =
    Object.entries(groups).map(([cliente, list]) => `
      <button onclick="verCarpetaCliente('${encodeURIComponent(cliente)}')" class="w-full card-block text-left flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="font-semibold truncate">📁 ${cliente}</div>
          <div class="text-xs text-white/50">${list.length} registro(s)</div>
        </div>
        <span>›</span>
      </button>
    `).join("") || `<div class="text-white/50">No hay pagos.</div>`;
}

function verCarpetaCliente(ec) {
  const cliente = decodeURIComponent(ec);
  const list = db.pagos.filter(p => p.cliente === cliente);

  openModal("Carpeta de " + cliente, `
    <div class="space-y-3">
      ${list.map(p => {
        const color = getServiceAccent(p.servicio);
        const restante = daysUntil(p.vencimiento);
        const fechaRegistro = (p.fechaRegistro || "").slice(0,10) || p.inicio;

        return `
          <div class="rounded-2xl p-4 border" style="border-color:${color};background:rgba(255,255,255,.03)">
            <div class="flex justify-between gap-3">
              <div class="min-w-0">
                <div class="font-semibold break-all" style="color:${color}">${getServiceIcon(p.servicio)} ${p.servicio}</div>
                <div class="text-xs text-white/50 break-all">${p.cuentaId}</div>
              </div>
              <div class="font-bold shrink-0">${formatMoney(p.precio)}</div>
            </div>

            <div class="grid grid-cols-2 gap-2 mt-3 text-xs text-white/75">
              <div><span class="text-white/45">Registro:</span> ${formatDate(fechaRegistro)}</div>
              <div><span class="text-white/45">Inicio:</span> ${formatDate(p.inicio)}</div>
              <div><span class="text-white/45">Vencimiento:</span> ${formatDate(p.vencimiento)}</div>
              <div><span class="text-white/45">Restantes:</span> <span class="${restante <= 3 ? "text-red-300" : restante <= 7 ? "text-amber-300" : "text-emerald-300"}">${restante} día${restante === 1 ? "" : "s"}</span></div>
            </div>

            <div class="grid grid-cols-2 gap-2 mt-3">
              <button onclick="enviarRecordatorioWhatsApp('${p.id}')" class="bg-green-600/20 text-green-300 rounded-xl py-2 text-sm">WhatsApp</button>
              <button onclick="closeModal(); editarPago('${p.id}')" class="glass rounded-xl py-2 text-sm">Editar</button>
              <button onclick="closeModal(); renovarPago('${p.id}')" class="bg-emerald-600/20 text-emerald-300 rounded-xl py-2 text-sm">Renovar</button>
              <button onclick="closeModal(); eliminarPago('${p.id}')" class="bg-red-600/20 text-red-300 rounded-xl py-2 text-sm">Eliminar</button>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `);
}

function renderForms() {
  document.getElementById("form-cliente").innerHTML = db.clientes.map(c => `<option value="${c.id}">${c.nombre}</option>`).join("");
  document.getElementById("form-cuenta-id").innerHTML = db.cuentas.map(c => `<option value="${c.id}">${c.id} • ${c.servicio}</option>`).join("");
  document.getElementById("form-tipo").innerHTML = db.precios.map(p => `<option value="${p.servicio}">${p.servicio}</option>`).join("");
  document.getElementById("form-inicio").value = todayISO();
  autoPrecio();
  calcularVencimiento();
}

function renderThemes() {
  for (const cat of ["neon","matte","neonmate","matrix"]) {
    const el = document.getElementById("themes-" + cat);
    if (!el) continue;

    el.innerHTML = Object.entries(THEMES)
      .filter(([_,t]) => t.category === cat)
      .map(([k,t]) => `
        <button onclick="setTheme('${k}')" class="theme-chip glass rounded-2xl p-3 text-left border">
          <div class="flex gap-2 mb-2">
            <span class="w-5 h-5 rounded-full" style="background:${t.accent}"></span>
            <span class="w-5 h-5 rounded-full" style="background:${colorMix(t.bg, "#ffffff", 0.08)}"></span>
            <span class="w-5 h-5 rounded-full" style="background:${colorMix(t.bg, "#ffffff", 0.16)}"></span>
          </div>
          <div class="text-sm">${t.name}</div>
        </button>
      `).join("");
  }
}

function toggleThemeSection() {
  const w = document.getElementById("themes-wrapper");
  const a = document.getElementById("theme-arrow");
  w.classList.toggle("hidden");
  a.textContent = w.classList.contains("hidden") ? "▾" : "▴";
  if (!w.classList.contains("hidden")) showThemeTab("neon");
}

function showThemeTab(tab) {
  ["neon","matte","neonmate","matrix"].forEach(t => {
    document.getElementById("panel-" + t).classList.add("hidden");
    document.getElementById("tab-" + t).classList.remove("border-white/30");
  });
  document.getElementById("panel-" + tab).classList.remove("hidden");
  document.getElementById("tab-" + tab).classList.add("border-white/30");
}

function setTheme(k) {
  const t = THEMES[k];
  if (!t) return;
  applyThemeStyles(t);
  localStorage.setItem(THEME_KEY, k);
  renderAll();
  toast("Tema aplicado: " + t.name);
}

function guardarTemplate() {
  db.template = document.getElementById("mensaje-template").value;
  saveDB();
  toast("Plantilla guardada");
}

async function descargarOMovil(nombre, contenido, mimeType) {
  const blob = new Blob([contenido], { type: mimeType });
  const file = new File([blob], nombre, { type: mimeType });

  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        files: [file],
        title: nombre,
        text: "Respaldo de StreamAdmin"
      });
      toast("Archivo listo para guardar o compartir");
      return;
    }
  } catch (err) {
    console.log("Share cancelado o no disponible", err);
  }

  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nombre;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast("Intentando descargar archivo");
    return;
  } catch (err) {
    console.log("Descarga directa falló", err);
  }

  try {
    const reader = new FileReader();
    reader.onload = () => {
      const win = window.open(reader.result, "_blank");
      if (!win) {
        toast("No se pudo abrir el archivo");
      } else {
        toast("Archivo abierto en otra pestaña");
      }
    };
    reader.readAsDataURL(blob);
    return;
  } catch (err) {
    console.log("Fallback data URL falló", err);
  }

  toast("Tu celular bloqueó la descarga");
}

function copiarTextoPortapapeles(texto, okMsg = "Copiado") {
  navigator.clipboard?.writeText(texto)
    .then(() => toast(okMsg))
    .catch(() => toast("No se pudo copiar"));
}

async function exportarTXT() {
  const data = btoa(unescape(encodeURIComponent(JSON.stringify(db))));
  await descargarOMovil("streamadmin_respaldo.txt", data, "text/plain;charset=utf-8");
}

function importarTXT(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const raw = String(e.target?.result || "").trim();
      const decoded = decodeURIComponent(escape(atob(raw)));
      const parsed = JSON.parse(decoded);
      cargarRespaldo(parsed);
      toast("TXT importado correctamente");
    } catch {
      toast("TXT no válido");
    }
    event.target.value = "";
  };
  reader.readAsText(file);
}

async function exportarJSON() {
  const json = JSON.stringify(db, null, 2);
  await descargarOMovil("streamadmin_respaldo.json", json, "application/json;charset=utf-8");
}

function cargarRespaldo(parsed) {
  db = {
    cuentas: Array.isArray(parsed.cuentas) ? parsed.cuentas : [],
    precios: Array.isArray(parsed.precios) ? parsed.precios : [],
    clientes: Array.isArray(parsed.clientes) ? parsed.clientes : [],
    pagos: Array.isArray(parsed.pagos) ? parsed.pagos : [],
    template: parsed.template || db.template
  };
  renderAll();
}

function importarJSON(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(String(e.target?.result || "{}"));
      cargarRespaldo(parsed);
      toast("JSON importado");
    } catch {
      toast("No se pudo importar JSON");
    }
    event.target.value = "";
  };
  reader.readAsText(file);
}

async function exportarExcelTodo() {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(db.cuentas || []), "cuentas");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(db.precios || []), "precios");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(db.clientes || []), "clientes");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(db.pagos || []), "pagos");

  const arrayBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  await descargarOMovil(
    "streamadmin_respaldo.xlsx",
    arrayBuffer,
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
}

async function exportarPDF() {
  const contenido = [
    "STREAMADMIN - REPORTE",
    "",
    "CUENTAS: " + (db.cuentas?.length || 0),
    "PRECIOS: " + (db.precios?.length || 0),
    "CLIENTES: " + (db.clientes?.length || 0),
    "PAGOS: " + (db.pagos?.length || 0),
    "",
    "CLIENTES:",
    ...(db.clientes || []).map(c => "- " + c.nombre + " | " + (c.whatsapp || "-") + " | " + (c.estado || "-")),
    "",
    "PAGOS:",
    ...(db.pagos || []).map(p =>
      "- " + p.cliente + " | " + p.servicio + " | " + formatMoney(p.precio) + " | vence " + formatDate(p.vencimiento)
    )
  ].join("\n");

  const html = `
    <html>
    <head>
      <meta charset="utf-8" />
      <title>StreamAdmin PDF</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 24px; white-space: pre-wrap; color: #111; }
        pre { white-space: pre-wrap; word-break: break-word; }
      </style>
    </head>
    <body>
      <pre>${contenido.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>
    </body>
    </html>
  `;

  await descargarOMovil("streamadmin_reporte.html", html, "text/html;charset=utf-8");
  toast("Abre el reporte y luego imprime como PDF");
}

function exportarRespaldoTexto() {
  const data = btoa(unescape(encodeURIComponent(JSON.stringify(db))));
  copiarTextoPortapapeles(data, "Respaldo copiado");
}

function importarExcelArchivo(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const name = file.name.toLowerCase();

  if (name.endsWith(".csv")) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        importarRowsSegunTipo(parseCSV(String(e.target?.result || "")));
        toast("CSV importado");
      } catch {
        toast("No se pudo importar CSV");
      }
      event.target.value = "";
    };
    reader.readAsText(file);
    return;
  }

  if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[firstSheetName];
        const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });
        importarRowsSegunTipo(rows);
        toast("Excel importado");
      } catch {
        toast("No se pudo importar Excel");
      }
      event.target.value = "";
    };
    reader.readAsArrayBuffer(file);
    return;
  }

  toast("Formato no compatible");
  event.target.value = "";
}

function importarRowsSegunTipo(rows) {
  if (!Array.isArray(rows) || !rows.length) throw new Error("sin datos");

  const headers = Object.keys(rows[0]).map(h => String(h).toLowerCase());

  if (headers.includes("servicio") && headers.includes("precio") && headers.includes("cliente")) {
    db.pagos = rows.map(r => ({
      id: r.id || randomId(),
      clienteId: Number(r.clienteId || r.clienteid || 0),
      cliente: r.cliente || "",
      cuentaId: r.cuentaId || r.cuentaid || "",
      servicio: r.servicio || "",
      precio: Number(r.precio) || 0,
      periodicidad: r.periodicidad || "mensual",
      inicio: normalizarFechaImportada(r.inicio) || todayISO(),
      vencimiento: normalizarFechaImportada(r.vencimiento) || addMonthsISO(todayISO(), 1),
      metodo: r.metodo || "Transferencia",
      fechaRegistro: r.fechaRegistro || r.fecharegistro || new Date().toISOString()
    }));
  } else if (headers.includes("servicio") && headers.includes("precio")) {
    db.precios = rows.map(r => ({
      id: r.id || randomId(),
      servicio: r.servicio || "",
      precio: Number(r.precio) || 0
    }));
  } else if (headers.includes("nombre") && headers.includes("whatsapp")) {
    db.clientes = rows.map(r => ({
      id: Number(r.id) || Date.now() + Math.floor(Math.random() * 1000),
      nombre: r.nombre || "",
      whatsapp: String(r.whatsapp || ""),
      facebook: r.facebook || "",
      estado: r.estado || "Activo"
    }));
  } else if (headers.includes("id") && (headers.includes("correo") || headers.includes("email"))) {
    db.cuentas = rows.map(r => ({
      id: r.id || "",
      servicio: r.servicio || "",
      correo: r.correo || r.email || "",
      password: r.password || r.contrasena || r["contraseña"] || "",
      estado: r.estado || "Disponible"
    }));
  } else {
    throw new Error("no reconocido");
  }

  renderAll();
}

function normalizarFechaImportada(value) {
  if (!value) return "";

  if (typeof value === "number") {
    const excelEpoch = new Date(Date.UTC(1899,11,30));
    const converted = new Date(excelEpoch.getTime() + value * 86400000);
    return converted.toISOString().slice(0, 10);
  }

  const str = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;

  const parsed = new Date(str);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
}

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (!lines.length) return [];

  const headers = lines[0].split(",").map(h => h.replace(/^"|"$/g, "").trim());

  return lines.slice(1).filter(Boolean).map(line => {
    const values = line.split(",").map(v => v.replace(/^"|"$/g, "").replace(/""/g, "\"").trim());
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] ?? "";
    });
    return obj;
  });
}

function enviarRecordatorioWhatsApp(id) {
  const p = db.pagos.find(x => x.id === id);
  if (!p) return toast("No se encontró el pago");

  const c =
    db.clientes.find(x => Number(x.id) === Number(p.clienteId)) ||
    db.clientes.find(x => x.nombre === p.cliente);

  if (!c) return toast("No se encontró el cliente");

  const raw = String(c.whatsapp || "").replace(/\D/g, "");
  if (!raw) return toast("El cliente no tiene número");

  const n = raw.startsWith("52") ? raw : "52" + raw;
  const txt = (db.template || "Hola {nombre}, tu servicio de {servicio} vence el {vencimiento}.")
    .replaceAll("{nombre}", c.nombre || p.cliente)
    .replaceAll("{servicio}", p.servicio)
    .replaceAll("{vencimiento}", formatDate(p.vencimiento));

  window.open("https://wa.me/" + n + "?text=" + encodeURIComponent(txt), "_blank", "noopener,noreferrer");
  toast("Abriendo WhatsApp");
}

function autoPrecio() {
  const s = document.getElementById("form-tipo").value;
  const p = db.precios.find(x => x.servicio === s)?.precio || 0;
  document.getElementById("form-precio").value = formatMoney(p);
}

function calcularVencimiento() {
  document.getElementById("form-vencimiento").value = addMonthsISO(
    document.getElementById("form-inicio").value || todayISO(),
    periodicidadMeses(document.getElementById("form-periodicidad").value)
  );
}

function agregarVenta() {
  const clienteId = Number(document.getElementById("form-cliente").value);
  const cliente = db.clientes.find(c => c.id === clienteId);
  const cuentaId = document.getElementById("form-cuenta-id").value;
  const servicio = document.getElementById("form-tipo").value;
  const precio = db.precios.find(p => p.servicio === servicio)?.precio || 0;

  db.pagos.unshift({
    id: randomId(),
    clienteId,
    cliente: cliente?.nombre || "",
    cuentaId,
    servicio,
    precio,
    periodicidad: document.getElementById("form-periodicidad").value,
    inicio: document.getElementById("form-inicio").value,
    vencimiento: document.getElementById("form-vencimiento").value,
    metodo: document.getElementById("form-metodo").value,
    fechaRegistro: new Date().toISOString()
  });

  renderAll();
  switchSection(5);
  toast("Venta guardada");
}

function eliminarPago(id) {
  db.pagos = db.pagos.filter(p => p.id !== id);
  renderAll();
  toast("Pago eliminado");
}

function editarPago(id) {
  const p = db.pagos.find(x => x.id === id);
  if (!p) return;

  openModal("Editar pago", `
    <div class="space-y-3">
      <input id="e-pago-precio" type="number" value="${p.precio}" class="mobile-input" placeholder="Precio" />
      <select id="e-pago-periodicidad" class="mobile-select">
        <option value="mensual" ${p.periodicidad === "mensual" ? "selected" : ""}>Mensual</option>
        <option value="bimestre" ${p.periodicidad === "bimestre" ? "selected" : ""}>Bimestral</option>
        <option value="trimestre" ${p.periodicidad === "trimestre" ? "selected" : ""}>Trimestral</option>
      </select>
      <input id="e-pago-inicio" type="date" value="${p.inicio}" class="mobile-input" />
      <input id="e-pago-vencimiento" type="date" value="${p.vencimiento}" class="mobile-input" />
      <select id="e-pago-metodo" class="mobile-select">
        <option value="Efectivo" ${p.metodo === "Efectivo" ? "selected" : ""}>Efectivo</option>
        <option value="Transferencia" ${p.metodo === "Transferencia" ? "selected" : ""}>Transferencia</option>
        <option value="Depósito" ${p.metodo === "Depósito" ? "selected" : ""}>Depósito</option>
      </select>
      <button onclick="guardarEdicionPago('${id}')" class="mobile-btn" style="background:var(--accent)">Guardar cambios</button>
    </div>
  `);
}

function guardarEdicionPago(id) {
  const p = db.pagos.find(x => x.id === id);
  if (!p) return;

  p.precio = Number(document.getElementById("e-pago-precio").value) || p.precio;
  p.periodicidad = document.getElementById("e-pago-periodicidad").value;
  p.inicio = document.getElementById("e-pago-inicio").value;
  p.vencimiento = document.getElementById("e-pago-vencimiento").value;
  p.metodo = document.getElementById("e-pago-metodo").value;

  closeModal();
  renderAll();
  toast("Pago editado");
}

function renovarPago(id) {
  const p = db.pagos.find(x => x.id === id);
  if (!p) return;

  const m = periodicidadMeses(p.periodicidad);
  p.inicio = p.vencimiento;
  p.vencimiento = addMonthsISO(p.inicio, m);
  p.fechaRegistro = new Date().toISOString();

  renderAll();
  toast("Renovado");
}

function eliminarItem(type, index) {
  db[type].splice(index, 1);
  renderAll();
}

function showModalCuenta() {
  openModal("Nueva cuenta", `
    <div class="space-y-3">
      <input id="m-cuenta-id" class="mobile-input" placeholder="ID" />
      <input id="m-cuenta-servicio" class="mobile-input" placeholder="Servicio" />
      <input id="m-cuenta-correo" class="mobile-input" placeholder="Correo" />
      <input id="m-cuenta-password" class="mobile-input" placeholder="Contraseña" />
      <select id="m-cuenta-estado" class="mobile-select">
        <option>Disponible</option>
        <option>Ocupada</option>
      </select>
      <button onclick="guardarCuenta()" class="mobile-btn" style="background:var(--accent)">Guardar</button>
    </div>
  `);
}

function guardarCuenta() {
  db.cuentas.unshift({
    id: val("m-cuenta-id"),
    servicio: val("m-cuenta-servicio"),
    correo: val("m-cuenta-correo"),
    password: val("m-cuenta-password"),
    estado: document.getElementById("m-cuenta-estado").value
  });
  closeModal();
  renderAll();
}

function editarCuenta(i) {
  const c = db.cuentas[i];
  openModal("Editar cuenta", `
    <div class="space-y-3">
      <input id="e-cuenta-id" value="${c.id}" class="mobile-input" />
      <input id="e-cuenta-servicio" value="${c.servicio}" class="mobile-input" />
      <input id="e-cuenta-correo" value="${c.correo || ""}" class="mobile-input" />
      <input id="e-cuenta-password" value="${c.password || ""}" class="mobile-input" />
      <select id="e-cuenta-estado" class="mobile-select">
        <option ${c.estado === "Disponible" ? "selected" : ""}>Disponible</option>
        <option ${c.estado === "Ocupada" ? "selected" : ""}>Ocupada</option>
      </select>
      <button onclick="guardarEdicionCuenta(${i})" class="mobile-btn" style="background:var(--accent)">Guardar</button>
    </div>
  `);
}

function guardarEdicionCuenta(i) {
  Object.assign(db.cuentas[i], {
    id: val("e-cuenta-id"),
    servicio: val("e-cuenta-servicio"),
    correo: val("e-cuenta-correo"),
    password: val("e-cuenta-password"),
    estado: document.getElementById("e-cuenta-estado").value
  });
  closeModal();
  renderAll();
}

function togglePassword(i, p) {
  const el = document.getElementById("pwd-" + i);
  el.textContent = el.textContent === "••••••••" ? decodeURIComponent(p || "") : "••••••••";
}

function showModalPrecio() {
  openModal("Nuevo precio", `
    <div class="space-y-3">
      <input id="m-precio-id" class="mobile-input" placeholder="ID" />
      <input id="m-precio-servicio" class="mobile-input" placeholder="Servicio" />
      <input id="m-precio-valor" type="number" class="mobile-input" placeholder="Precio" />
      <button onclick="guardarPrecio()" class="mobile-btn" style="background:var(--accent)">Guardar</button>
    </div>
  `);
}

function guardarPrecio() {
  db.precios.unshift({
    id: val("m-precio-id"),
    servicio: val("m-precio-servicio"),
    precio: Number(val("m-precio-valor")) || 0
  });
  closeModal();
  renderAll();
}

function editarPrecio(i) {
  const p = db.precios[i];
  openModal("Editar precio", `
    <div class="space-y-3">
      <input id="e-precio-id" value="${p.id}" class="mobile-input" />
      <input id="e-precio-servicio" value="${p.servicio}" class="mobile-input" />
      <input id="e-precio-valor" value="${p.precio}" type="number" class="mobile-input" />
      <button onclick="guardarEdicionPrecio(${i})" class="mobile-btn" style="background:var(--accent)">Guardar</button>
    </div>
  `);
}

function guardarEdicionPrecio(i) {
  Object.assign(db.precios[i], {
    id: val("e-precio-id"),
    servicio: val("e-precio-servicio"),
    precio: Number(val("e-precio-valor")) || 0
  });
  closeModal();
  renderAll();
}

function showModalCliente() {
  openModal("Nuevo cliente", `
    <div class="space-y-3">
      <input id="m-cliente-nombre" class="mobile-input" placeholder="Nombre" />
      <input id="m-cliente-wa" class="mobile-input" placeholder="WhatsApp" />
      <input id="m-cliente-facebook" class="mobile-input" placeholder="Facebook" />
      <select id="m-cliente-estado" class="mobile-select">
        <option>Activo</option>
        <option>Inactivo</option>
      </select>
      <button onclick="guardarCliente()" class="mobile-btn" style="background:var(--accent)">Guardar</button>
    </div>
  `);
}

function guardarCliente() {
  db.clientes.unshift({
    id: Date.now(),
    nombre: val("m-cliente-nombre"),
    whatsapp: val("m-cliente-wa"),
    facebook: val("m-cliente-facebook"),
    estado: document.getElementById("m-cliente-estado").value
  });
  closeModal();
  renderAll();
}

function verClienteDetalle(i) {
  const c = db.clientes[i];
  openModal("Cliente", `
    <div class="space-y-3">
      <div class="bg-black/30 rounded-2xl p-3">${c.nombre}</div>
      <div class="bg-black/30 rounded-2xl p-3 break-all">WhatsApp: ${c.whatsapp || "-"}</div>
      <div class="bg-black/30 rounded-2xl p-3 break-all">Facebook: ${c.facebook || "-"}</div>
      <div class="bg-black/30 rounded-2xl p-3">Estado: ${c.estado}</div>
      <div class="grid grid-cols-2 gap-2">
        <button onclick="closeModal(); editarCliente(${i})" class="glass rounded-2xl py-3">Editar</button>
        <button onclick="closeModal(); eliminarItem('clientes', ${i})" class="bg-red-600/20 text-red-300 rounded-2xl py-3">Eliminar</button>
      </div>
    </div>
  `);
}

function editarCliente(i) {
  const c = db.clientes[i];
  openModal("Editar cliente", `
    <div class="space-y-3">
      <input id="e-cliente-nombre" value="${c.nombre}" class="mobile-input" />
      <input id="e-cliente-wa" value="${c.whatsapp}" class="mobile-input" />
      <input id="e-cliente-facebook" value="${c.facebook || ""}" class="mobile-input" />
      <select id="e-cliente-estado" class="mobile-select">
        <option ${c.estado === "Activo" ? "selected" : ""}>Activo</option>
        <option ${c.estado === "Inactivo" ? "selected" : ""}>Inactivo</option>
      </select>
      <button onclick="guardarEdicionCliente(${i})" class="mobile-btn" style="background:var(--accent)">Guardar</button>
    </div>
  `);
}

function guardarEdicionCliente(i) {
  Object.assign(db.clientes[i], {
    nombre: val("e-cliente-nombre"),
    whatsapp: val("e-cliente-wa"),
    facebook: val("e-cliente-facebook"),
    estado: document.getElementById("e-cliente-estado").value
  });
  closeModal();
  renderAll();
}

document.addEventListener("DOMContentLoaded", () => {
  const tk = localStorage.getItem(THEME_KEY);
  if (tk && THEMES[tk]) {
    applyThemeStyles(THEMES[tk]);
  }
  renderAll();
  if (tk && THEMES[tk]) {
    applyThemeStyles(THEMES[tk]);
  }
});