/*
  Portal con tres secciones: Ambiental, SST y Otros (ENRIQUE ERAZO – 2026)
  - Thumbnails con icono grande + fondo por área (sin imágenes externas).
  - "Otros" enlaza proyectos externos (GitHub Pages).
  - "Portafolio" solicita contraseña (76327133) antes de abrir.
*/

const activities = [
  /* ================== AMBIENTAL ================== */
  { area: "ambiental", title: "Calentamiento y Capa de Ozono",
    link: "Ambiental/calentamiento_ozono/index.html", image: "",
    synopsis: "Explora causas y efectos del calentamiento, el papel de la capa de ozono y acciones para mitigar impactos." },

  { area: "ambiental", title: "Generalidades Ambientales",
    link: "Ambiental/generalidades_ambientales/index.html", image: "",
    synopsis: "Conceptos base: ecosistemas, servicios ambientales y normas esenciales para cuidar nuestro entorno." },

  { area: "ambiental", title: "Recursos Naturales (Parte 1)",
    link: "Ambiental/recursos_naturales/index.html", image: "",
    synopsis: "Identifica recursos renovables y no renovables. ¡Aplica buenas prácticas de uso responsable!" },

  { area: "ambiental", title: "Recursos Naturales (Parte 2)",
    link: "Ambiental/recursos_naturales2/index.html", image: "",
    synopsis: "Profundiza en estrategias de conservación y en el rol ciudadano para proteger los recursos." },

  { area: "ambiental", title: "Residuos Sólidos (Parte 1)",
    link: "Ambiental/residuos_solidos/index.html", image: "",
    synopsis: "Clasificación, colores y separación en la fuente. ¡Empieza por casa y multiplica el impacto!" },

  { area: "ambiental", title: "Residuos Sólidos (Parte 2)",
    link: "Ambiental/residuos_solidos2/index.html", image: "",
    synopsis: "Rutas selectivas, aprovechamiento y economía circular. ¡Pasa del reciclaje a la valorización!" },

  { area: "ambiental", title: "Sostenibilidad",
    link: "Ambiental/sostenibilidad/index.html", image: "",
    synopsis: "Conecta lo social, ambiental y económico para decisiones sostenibles en tu comunidad y trabajo." },

  /* ================== SST ================== */
  { area: "sst", title: "Caso Aprendiz SENA (Lúdica SST)",
    link: "SST/caso_aprendiz_sena/index.html", image: "",
    synopsis: "Argumenta y puntúa mientras fortaleces tu comprensión del SG-SST con un caso realista." },

  { area: "sst", title: "Casos SST",
    link: "SST/casos_sst/index.html", image: "",
    synopsis: "Analiza casos de incidentes y accidentes para practicar investigación y medidas de prevención." },

  { area: "sst", title: "Generalidades SST",
    link: "SST/generalidades_sst/index.html", image: "",
    synopsis: "Fundamentos del SG-SST: roles, normativa clave y cultura de prevención en el trabajo." },

  { area: "sst", title: "Medidas de Control",
    link: "SST/medidas_control/index.html", image: "",
    synopsis: "Jerarquía de controles, EPP y permisos de trabajo. ¡Elige el control correcto para cada peligro!" },

  { area: "sst", title: "Palabras SST (Dinámica)",
    link: "SST/palabras_sst/index.html", image: "",
    synopsis: "Refuerza conceptos SST con juegos de palabras y retos de vocabulario aplicado." },

  { area: "sst", title: "Preguntas de Generalidades SST",
    link: "SST/preguntas_generalidades_sst/index.html", image: "",
    synopsis: "Autoevaluación lúdica: valida tus conocimientos base y descubre áreas por reforzar." },

  /* ================== OTROS (enlaces externos) ================== */
  { area: "otros", title: "4. Calculadora Independiente",
    link: "https://kikeerazo.github.io/CalculadoraIndependiente/", image: "",
    slug: "calculadora_independiente",
    synopsis: "Calcula de forma clara y confiable tus aportes a seguridad social como trabajador independiente o contratista en Colombia, conforme a la normativa vigente." },

  { area: "otros", title: "3. Reproductor Google Drive",
    link: "https://kikeerazo.github.io/reproductorgoogledrive/", image: "",
    slug: "reproductor_drive",
    synopsis: "Reproduce contenidos almacenados en Drive de forma sencilla." },

  { area: "otros", title: "1. RM — Reproductor de Música",
    link: "https://kikeerazo.github.io/rm/", image: "",
    slug: "rm",
    synopsis: "Reproductor de Música con varios generos, Rock - 80's y 90´s - Pop - Dance - Salsa - Baladas - Instrumental" },

  { area: "otros", title: "2. Música",
    link: "https://kikeerazo.github.io/musica/", image: "",
    slug: "musica",
    synopsis: "Pequeño reproductor musical para ambientar actividades." },

  { area: "otros", title: "8. ENCUESTA AMBIENTAL INDUSTRIAL EAI",
    link: "https://kikeerazo.github.io/eai/", image: "",
    slug: "eai",
    synopsis: "DEPARTAMENTO ADMINISTRATIVO NACIONAL DE ESTADÍSTICA - DANE" },

  { area: "otros", title: "7. Portafolio (Protegido)",
    link: "https://kikeerazo.github.io/portafolio/", image: "",
    slug: "portafolio",
    requirePassword: true, password: "76327133",
    synopsis: "Presentación profesional. Acceso restringido desde este menú." },

  { area: "otros", title: "9. Formulario",
    link: "https://kikeerazo.github.io/formulario/", image: "",
    slug: "formulario",
    synopsis: "Formulario simple para registro y práctica de validaciones." },

  { area: "otros", title: "5. Juego del Ahorcado",
    link: "https://kikeerazo.github.io/juegoAhorcado/", image: "",
    slug: "juego_ahorcado",
    synopsis: "Ahorcado clásico para reforzar vocabulario y conceptos." },

  { area: "otros", title: "6. Encriptador / Desencriptador",
    link: "https://kikeerazo.github.io/encriptadorDesencriptador/", image: "",
    slug: "encriptador",
    synopsis: "Cifra y descifra mensajes. Perfecto para retos y dinámicas." },
];

/* ================== Estado y utilidades ================== */
let currentCategory = "ambiental"; // "ambiental" | "sst" | "otros"
let searchTerm = "";
let sortMode = "az";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* Slug: usa 'slug' del item si existe; si no, deriva desde el link local */
function deriveSlug(item){
  if (item.slug) return item.slug;
  try{
    const parts = (item.link || "").split("/").filter(Boolean);
    const raw = parts.length >= 2 ? parts[parts.length - 2] : parts[parts.length - 1] || "";
    return raw.trim().toLowerCase().replace(/\s+/g, "_");
  }catch(e){ return ""; }
}

/* ================== ICONOS SVG ================== */
function svgAmbiental(slug){
  const svgs = {
    "calentamiento_ozono": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <circle cx="32" cy="32" r="18" fill="#59c1ff"/>
        <path d="M22 22c8 2 14 6 18 12-4 6-10 10-18 12-3-4-5-8-5-12s2-8 5-12z" fill="#2f9e44" opacity=".85"/>
        <circle cx="16" cy="16" r="6" fill="#ffd166"/>
        <path d="M10 16h-6M16 10v-6M22 16h6M16 22v6" stroke="#ff8c42" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
    "generalidades_ambientales": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <circle cx="32" cy="32" r="20" fill="#82d19a"/>
        <path d="M12 34c8-6 18-8 28-6 6 2 10 4 12 6-4 8-14 14-24 14S14 44 12 34z" fill="#2f9e44" opacity=".9"/>
        <circle cx="32" cy="32" r="20" fill="none" stroke="#247a3e" stroke-width="2"/>
      </svg>
    `,
    "recursos_naturales": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <path d="M18 40c6-12 14-18 26-20-2 12-8 20-18 26-4 2-8 0-8-6z" fill="#34c759"/>
        <path d="M28 42c4-10 10-16 20-18-2 8-6 14-12 18-2 2-6 2-8 0z" fill="#2aa94d"/>
      </svg>
    `,
    "recursos_naturales2": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <path d="M14 46c8-14 18-22 32-24-3 14-10 24-22 30-4 2-8-2-10-6z" fill="#34c759"/>
        <path d="M24 30c4-8 10-12 18-14-1 6-4 10-8 14-2 2-6 2-10 0z" fill="#2aa94d"/>
      </svg>
    `,
    "residuos_solidos": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="18" y="18" width="28" height="28" rx="4" fill="#6ede8a" />
        <path d="M26 40l4-6-4-6m6 12l4-6-4-6m6 12l4-6-4-6" stroke="#14532d" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>
    `,
    "residuos_solidos2": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="20" y="16" width="24" height="20" rx="4" fill="#9ae6b4"/>
        <rect x="16" y="36" width="32" height="10" rx="3" fill="#2f855a"/>
        <path d="M24 36v-8h4v8M36 36v-8h4v8" fill="#2f855a"/>
      </svg>
    `,
    "sostenibilidad": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <circle cx="28" cy="28" r="16" fill="#b2f5ea"/>
        <path d="M18 28c6-6 12-8 20-6-2 8-8 12-16 14-2-2-4-4-4-8z" fill="#2f9e44"/>
        <circle cx="44" cy="44" r="8" fill="none" stroke="#1e293b" stroke-width="3"/>
        <path d="M48 48l6 6" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
  };
  return svgs[slug] || svgs["generalidades_ambientales"];
}

function svgSst(slug){
  const svgs = {
    "caso_aprendiz_sena": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="18" y="30" width="28" height="18" rx="6" fill="#ffe3c2"/>
        <path d="M20 28h24l-2-6a10 10 0 0 0-20 0l-2 6z" fill="#ffb38a"/>
        <path d="M28 38h8v8h-8z" fill="#1f2937"/>
      </svg>
    `,
    "casos_sst": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <path d="M32 8L6 56h52L32 8z" fill="#ffcf8a"/>
        <path d="M32 24v16" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
        <circle cx="32" cy="46" r="2" fill="#1f2937"/>
      </svg>
    `,
    "generalidades_sst": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="14" y="16" width="36" height="28" rx="4" fill="#ffe6d9"/>
        <path d="M20 22h24M20 28h24M20 34h16" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    "medidas_control": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="24" y="18" width="16" height="28" rx="6" fill="#ffb38a"/>
        <circle cx="32" cy="30" r="6" fill="#fff"/>
        <path d="M40 40l8 6" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    "palabras_sst": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="18" y="20" width="28" height="24" rx="4" fill="#ffd6d6"/>
        <path d="M24 28h16M24 34h12" stroke="#111827" stroke-width="3" stroke-linecap="round"/>
        <circle cx="44" cy="44" r="8" fill="#f59e0b"/>
        <path d="M48 48l4 4" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    "preguntas_generalidades_sst": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <circle cx="32" cy="32" r="18" fill="#ffe6d9"/>
        <path d="M26 28a6 6 0 1 1 10 4c-2 2-4 2-4 6" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>
        <circle cx="32" cy="46" r="2.5" fill="#1f2937"/>
      </svg>
    `,
  };
  return svgs[slug] || svgs["generalidades_sst"];
}

function svgOtros(slug){
  const svgs = {
    "calculadora_independiente": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="18" y="10" width="28" height="44" rx="6" fill="#a8c5ff"/>
        <rect x="24" y="18" width="16" height="8" rx="2" fill="#fff"/>
        <g fill="#1f2937">
          <rect x="24" y="30" width="6" height="6" rx="1"/>
          <rect x="32" y="30" width="6" height="6" rx="1"/>
          <rect x="40" y="30" width="6" height="6" rx="1"/>
          <rect x="24" y="38" width="6" height="6" rx="1"/>
          <rect x="32" y="38" width="6" height="6" rx="1"/>
          <rect x="40" y="38" width="6" height="6" rx="1"/>
        </g>
      </svg>
    `,
    "reproductor_drive": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <circle cx="32" cy="32" r="20" fill="#cfe0ff"/>
        <path d="M28 24l16 8-16 8V24z" fill="#1f2937"/>
      </svg>
    `,
    "rm": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="10" y="18" width="44" height="28" rx="6" fill="#a8c5ff"/>
        <circle cx="26" cy="32" r="6" fill="#1f2937"/>
        <rect x="36" y="28" width="10" height="8" rx="2" fill="#1f2937"/>
      </svg>
    `,
    "musica": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <path d="M28 18h8v20a6 6 0 1 1-4-5.5V22h-4z" fill="#a8c5ff"/>
        <circle cx="24" cy="44" r="6" fill="#1f2937"/>
      </svg>
    `,
    "eai": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="14" y="20" width="36" height="24" rx="4" fill="#cfe0ff"/>
        <path d="M20 26h24M20 32h16M20 38h10" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    "portafolio": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="12" y="22" width="40" height="26" rx="4" fill="#a8c5ff"/>
        <rect x="24" y="16" width="16" height="8" rx="3" fill="#7ea3ff"/>
        <path d="M32 32a6 6 0 0 1 6 6v4H26v-4a6 6 0 0 1 6-6z" fill="#1f2937"/>
      </svg>
    `,
    "formulario": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="16" y="14" width="32" height="36" rx="4" fill="#a8c5ff"/>
        <path d="M22 22h20M22 30h20M22 38h12" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    "juego_ahorcado": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <path d="M20 50h24" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
        <path d="M26 50V18h18" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
        <circle cx="44" cy="24" r="6" fill="#a8c5ff"/>
        <path d="M44 30v14M44 34l-6 4M44 34l6 4" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    "encriptador": `
      <svg viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet">
        <rect x="16" y="26" width="32" height="22" rx="4" fill="#cfe0ff"/>
        <path d="M26 26v-4a6 6 0 1 1 12 0v4" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="32" cy="38" r="3" fill="#1f2937"/>
      </svg>
    `,
  };
  return svgs[slug] || svgs["rm"];
}

/* Render del thumbnail con icono+fondo */
function renderIconThumb(thumbEl, area, slug){
  const wrap = document.createElement("div");
  wrap.className = `svg-wrap`;
  const svg = area === "ambiental" ? svgAmbiental(slug)
           : area === "sst"        ? svgSst(slug)
           : svgOtros(slug);
  wrap.innerHTML = svg;
  thumbEl.classList.add("icon-bg", area);
  thumbEl.appendChild(wrap);
}

/* ================== UI general ================== */
function setTabs(){
  $("#tabAmbiental").setAttribute("aria-pressed", currentCategory === "ambiental" ? "true" : "false");
  $("#tabSst").setAttribute("aria-pressed", currentCategory === "sst" ? "true" : "false");
  $("#tabOtros").setAttribute("aria-pressed", currentCategory === "otros" ? "true" : "false");
}
function setToolbarBadge(){
  const lbl = $("#catLabel");
  const emoji = $("#catEmoji");
  if(currentCategory === "ambiental"){ lbl.textContent = "Ambiental"; emoji.textContent = "🌿"; }
  else if(currentCategory === "sst"){ lbl.textContent = "SST"; emoji.textContent = "🦺"; }
  else { lbl.textContent = "Otros"; emoji.textContent = "🧩"; }
}

function filterAndSort(list){
  let arr = list
    .filter(a => a.area === currentCategory)
    .filter(a => {
      if(!searchTerm) return true;
      const t = (a.title + " " + a.synopsis).toLowerCase();
      return t.includes(searchTerm);
    });

  if(sortMode === "az") arr.sort((a,b)=> a.title.localeCompare(b.title, 'es', {sensitivity:'base'}));
  if(sortMode === "za") arr.sort((a,b)=> b.title.localeCompare(a.title, 'es', {sensitivity:'base'}));

  return arr;
}

/* ================== Render de tarjetas ================== */
function renderCards(){
  const grid = $("#cardsGrid");
  grid.innerHTML = "";

  const full = activities.filter(a => a.area === currentCategory);
  const filtered = filterAndSort(activities);

  $("#countTotal").textContent = full.length;
  $("#countVisible").textContent = filtered.length;

  if(filtered.length === 0){
    const empty = document.createElement("div");
    empty.className = "card activity";
    empty.innerHTML = `
      <div class="activity-body">
        <h3 class="activity-title">Sin resultados</h3>
        <p class="synopsis">No encontramos actividades con ese criterio. Prueba limpiar la búsqueda.</p>
      </div>
    `;
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((item, idx)=>{
    const card = document.createElement("article");
    card.className = "card activity";

    const thumb = document.createElement("div");
    thumb.className = "thumb";

    const slug = deriveSlug(item);
    const explicit = (item.image || "").trim();
    if(explicit){
      const img = document.createElement("img");
      img.src = explicit;
      img.loading = "lazy";
      img.alt = `Imagen de ${item.title}`;
      img.style.objectFit = "cover";
      img.style.width = "100%";
      img.style.height = "100%";
      thumb.appendChild(img);
    }else{
      renderIconThumb(thumb, item.area, slug);
    }

    const body = document.createElement("div");
    body.className = "activity-body";
    const chip = `<span class="chip ${item.area}">${item.area === "ambiental" ? "🌿 Ambiental" : item.area === "sst" ? "🦺 SST" : "🧩 Otros"}</span>`;
    body.innerHTML = `
      <div class="chips">${chip}</div>
      <h3 class="activity-title">${item.title}</h3>
      <p class="synopsis">${item.synopsis}</p>
    `;

    const actions = document.createElement("div");
    actions.className = "activity-actions";
    const openBtn = document.createElement("button");
    openBtn.className = "btn open";
    openBtn.textContent = "Abrir actividad";
    openBtn.addEventListener("click", ()=> openActivity(item));

    const previewBtn = document.createElement("button");
    previewBtn.className = "btn secondary";
    previewBtn.textContent = "Vista previa";
    previewBtn.addEventListener("click", ()=> openActivity(item));

    actions.appendChild(openBtn);
    actions.appendChild(previewBtn);

    card.appendChild(thumb);
    card.appendChild(body);
    card.appendChild(actions);
    grid.appendChild(card);
  });
}

/* ================== Abrir actividad (con password opcional) ================== */
let pendingUrl = null;
let pendingTitle = "";
let pendingPassword = null;

function openActivity(item){
  const url = item.link;
  if(item.requirePassword){
    pendingUrl = url;
    pendingTitle = item.title;
    pendingPassword = item.password || "";
    openPwModal(pendingTitle);
  }else{
    window.open(url, "_blank", "noopener");
  }
}

function openPwModal(title){
  $("#pwActivityName").textContent = title;
  $("#pwInput").value = "";
  $("#pwError").classList.add("hidden");
  $("#pwModal").classList.remove("hidden");
  $("#pwInput").focus();
}
function closePwModal(){
  $("#pwModal").classList.add("hidden");
  pendingUrl = null;
  pendingPassword = null;
  pendingTitle = "";
}

function bindPwModal(){
  $("#pwCancel").addEventListener("click", closePwModal);
  $("#pwOk").addEventListener("click", validatePw);
  $("#pwInput").addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){ validatePw(); }
    if(e.key === "Escape"){ closePwModal(); }
  });
  $("#pwModal").addEventListener("click", (e)=>{
    if(e.target.classList.contains("modal")) closePwModal();
  });
}
function validatePw(){
  const val = ($("#pwInput").value || "").trim();
  if(val === (pendingPassword || "")){
    const url = pendingUrl;
    closePwModal();
    if(url) window.open(url, "_blank", "noopener");
  }else{
    $("#pwError").classList.remove("hidden");
    $("#pwInput").focus();
  }
}

/* ================== Navegación por categorías ================== */
function setCategory(cat, updateHash = true){
  if(cat !== "ambiental" && cat !== "sst" && cat !== "otros") return;
  currentCategory = cat;
  if(updateHash) history.replaceState(null, "", `#${cat}`);
  setTabs();
  setToolbarBadge();
  renderCards();
  localStorage.setItem("portal_cat", currentCategory);
}

/* ================== Binds e init ================== */
function bindUI(){
  $("#tabAmbiental").addEventListener("click", ()=> setCategory("ambiental"));
  $("#tabSst").addEventListener("click", ()=> setCategory("sst"));
  $("#tabOtros").addEventListener("click", ()=> setCategory("otros"));

  document.querySelectorAll(".hero .btn").forEach(b=>{
    b.addEventListener("click", ()=>{
      const cat = b.getAttribute("data-cat");
      if(cat) {
        setCategory(cat);
        document.querySelector(".app-main").scrollIntoView({behavior:"smooth"});
      }
    });
  });

  $("#searchInput").addEventListener("input", (e)=>{
    searchTerm = (e.target.value || "").toLowerCase().trim();
    renderCards();
  });

  $("#sortSelect").addEventListener("change", (e)=>{
    sortMode = e.target.value;
    renderCards();
  });

  window.addEventListener("hashchange", ()=>{
    const h = (window.location.hash || "").toLowerCase().replace("#", "");
    if(h === "ambiental" || h === "sst" || h === "otros") setCategory(h, false);
  });

  bindPwModal();
}

function init(){
  const stored = localStorage.getItem("portal_cat");
  const hash = (window.location.hash || "").replace("#","");
  if(hash === "ambiental" || hash === "sst" || hash === "otros") currentCategory = hash;
  else if(stored === "ambiental" || stored === "sst" || stored === "otros") currentCategory = stored;

  setTabs();
  setToolbarBadge();
  renderCards();
  bindUI();
}

document.addEventListener("DOMContentLoaded", init);