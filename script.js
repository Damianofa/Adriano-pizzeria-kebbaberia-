// =====================================================
// ADRIAN'S - PIZZERIA • KEBAB
// Script: Logo fallback, Menu laterale, Offerte e Listino
// =====================================================

// 1. CARICAMENTO LOGO IN CATENA (logo.webp -> logo.png -> logo.jpg -> SVG fallback)
const FALLBACK_LOGO_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3d267"/>
          <stop offset="100%" stop-color="#b88918"/>
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="#0b0b0c" stroke="url(#g)" stroke-width="5"/>
      <circle cx="100" cy="100" r="84" fill="none" stroke="url(#g)" stroke-width="1.5" stroke-opacity="0.6"/>
      <text x="100" y="96" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="36" fill="url(#g)">Adrian's</text>
      <text x="100" y="128" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="13" letter-spacing="2.2" fill="#f5f2eb">PIZZERIA • KEBAB</text>
    </svg>`
  );

const logoSources = ["logo.webp", "logo.png", "logo.jpg", FALLBACK_LOGO_SVG];

function attachLogoFallback(imgEl) {
  let idx = 0;
  const tryNext = () => {
    idx += 1;
    if (idx < logoSources.length) {
      imgEl.src = logoSources[idx];
    }
  };
  imgEl.addEventListener("error", tryNext);
  imgEl.src = logoSources[0];
}

document.querySelectorAll("#site-logo, .hero-logo").forEach(attachLogoFallback);

// 2. MENU LATERALE (HAMBURGER)
const menuToggle = document.getElementById("menu-toggle");
const menuClose = document.getElementById("menu-close");
const drawer = document.getElementById("drawer");
const drawerOverlay = document.getElementById("drawer-overlay");

function openDrawer() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  menuToggle.setAttribute("aria-expanded", "true");
  drawerOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  drawerOverlay.hidden = true;
  document.body.style.overflow = "";
}

if (menuToggle && menuClose && drawer && drawerOverlay) {
  menuToggle.addEventListener("click", openDrawer);
  menuClose.addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);

  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
    }
  });
}

// 3. DATI OFFERTE
const offerteData = [
  {
    title: "Menù Singolo",
    tag: "Pizze Tonde",
    items: ["1 Pizza a scelta (classiche)", "1 Supplì o 1 crocchetta", "1 Bevanda da 0,33 cl"],
    price: "€ 9,00",
  },
  {
    title: "Menù Coppia",
    tag: "Pizze Tonde",
    items: ["2 Pizze a scelta (classiche)", "2 Supplì o 2 crocchette", "1 Porzione mozzarelline", "2 Bibite 0,33 cl o 1 da 1,5 lt"],
    price: "€ 18,00",
  },
  {
    title: "Menù Famiglia",
    tag: "Pizze Tonde",
    items: ["4 Pizze a scelta (classiche)", "4 Supplì o 4 crocchette", "4 Porzioni patatine", "1 Bibita da 1,5 lt"],
    price: "€ 34,00",
  },
  {
    title: "Menù Calcio (La Pala)",
    tag: "Super Offerta La Pala",
    items: ["1 Pala famiglia fino a 3 gusti", "Omaggio 3 supplì"],
    price: "€ 25,00",
  },
  {
    title: "Mix Fritti",
    tag: "Fritti",
    items: ["5 Supplì", "5 Crocchette", "5 Mozzarelline", "1 Porzione patatine fritte"],
    price: "€ 18,50",
  },
];

function renderOfferte() {
  const grid = document.getElementById("offerte-grid");
  if (!grid) return;
  grid.innerHTML = offerteData
    .map(
      (o) => `
      <article class="offerta-card">
        <div>
          <div class="offerta-top">
            <h3>${o.title}</h3>
            <span class="offerta-tag">${o.tag}</span>
          </div>
          <ul>
            ${o.items.map((item) => `<li>• ${item}</li>`).join("")}
          </ul>
        </div>
        <div class="offerta-price">${o.price}</div>
      </article>
    `
    )
    .join("");
}

// 4. DATI LISTINO COMPLETO
const menuCategories = [
  {
    id: "pizze-rosse",
    label: "Pizze Rosse",
    halal: true,
    items: [
      { name: "Rossa", desc: "Pomodoro", price: "€ 4,00" },
      { name: "Marinara", desc: "Pom., aglio, olio extra vergine, alici", price: "€ 5,50" },
      { name: "Margherita", desc: "Pomodoro, mozzarella, basilico", price: "€ 6,00" },
      { name: "Margherita DOP", desc: "Pom., mozz. bufala, basilico", price: "€ 7,50" },
      { name: "Napoli", desc: "Pomodoro, mozzarella, alici", price: "€ 6,90" },
      { name: "Funghi", desc: "Pomodoro, mozzarella, funghi", price: "€ 6,90" },
      { name: "Salsiccia", desc: "Pomodoro, mozzarella, salsiccia", price: "€ 6,90" },
      { name: "Wurstel", desc: "Pomodoro, mozzarella, wurstel", price: "€ 6,90" },
      { name: "Capricciosa", desc: "Pom., mozz., olive, uova sode, crudo, carciofini, funghi", price: "€ 6,90" },
      { name: "4 Stagioni", desc: "Pom., mozz., olive, uova sode, cotto, carciofini, funghi", price: "€ 6,90" },
      { name: "Diavola", desc: "Pomodoro, mozzarella, salame piccante", price: "€ 6,90" },
      { name: "Bismark", desc: "Pomodoro, mozzarella, salsiccia, uova sode", price: "€ 6,90" },
    ],
  },
  {
    id: "pizze-bianche",
    label: "Pizze Bianche",
    halal: true,
    items: [
      { name: "4 Formaggi", desc: "Mozz., provola, parm., pecorino, gorgonzola", price: "€ 6,90" },
      { name: "Crostino Cotto", desc: "Mozzarella, prosciutto cotto", price: "€ 6,90" },
      { name: "Crostino Crudo", desc: "Mozzarella, prosciutto crudo", price: "€ 6,90" },
      { name: "Wurstel e Patatine", desc: "Mozzarella, wurstel e patatine", price: "€ 6,90" },
      { name: "Ortolana", desc: "Mozz., spinaci, zucchine, patate, melanzane", price: "€ 6,50" },
      { name: "Cacio e Pepe", desc: "Mozzarella, pecorino, pepe", price: "€ 6,50" },
      { name: "Patate e Pesto", desc: "Mozzarella, patate, pesto", price: "€ 6,90" },
      { name: "Patate e 'Nduja", desc: "Mozzarella, patate, 'nduja", price: "€ 6,90" },
      { name: "Primavera", desc: "Mozzarella, rucola, pomodori freschi", price: "€ 6,90" },
      { name: "Carciofini", desc: "Mozzarella, provola, carciofini", price: "€ 7,50" },
      { name: "Burina", desc: "Mozzarella, funghi, cipolla, salsiccia", price: "€ 6,90" },
      { name: "Peperoni", desc: "Mozzarella, peperoni grigliati", price: "€ 6,90" },
    ],
  },
  {
    id: "super-pizza",
    label: "Super Pizza",
    halal: true,
    items: [
      { name: "Fiorella", desc: "Mozzarella, fiori di zucca, pachino, porcini", price: "€ 7,50" },
      { name: "Fiorin", desc: "Mozzarella, fiori di zucca, alici, olive", price: "€ 7,50" },
      { name: "Gamberetti", desc: "Pomodoro, salsa rosa, rucola, gamberetti", price: "€ 7,90" },
      { name: "Gustosa", desc: "Mozzarella, radicchio, gorgonzola, noci", price: "€ 7,90" },
      { name: "Rurale", desc: "Mozz., salsiccia, verdure di stagione, peperoncino", price: "€ 7,50" },
      { name: "Mangiafuoco", desc: "Pom., mozz., peperoni, peperoncino, ventricina", price: "€ 7,90" },
      { name: "Mare e Monti", desc: "Pomodoro, mozzarella, porcini, frutti di mare", price: "€ 8,40" },
      { name: "Porcini e Gorgonzola", desc: "Pom., mozz., porcini e gorgonzola", price: "€ 7,90" },
      { name: "Romana", desc: "Pomodoro, mozzarella, capperi, origano, alici", price: "€ 7,50" },
      { name: "Salumi", desc: "Pom., mozz., sals., cotto, wurstel, ventricina", price: "€ 7,90" },
      { name: "Tonno e Carciofini", desc: "Pom., mozz., tonno, carciofini", price: "€ 7,50" },
      { name: "Tonno e Cipolla", desc: "Pomodoro, mozzarella, tonno, cipolla", price: "€ 7,50" },
      { name: "Rustica", desc: "Mozzarella, zucchine, salsiccia, grana, speck", price: "€ 7,50" },
      { name: "Mediterranea", desc: "Pomodoro, alici, tonno, olive", price: "€ 7,90" },
      { name: "Carbonara", desc: "Mozzarella, guanciale, pecorino, uova, pepe", price: "€ 7,90" },
      { name: "Amatriciana", desc: "Pom., guanciale, pec. romano, pepe, peper.", price: "€ 7,90" },
      { name: "Stracchino e Pancetta", desc: "Stracchino, pancetta arrotolata", price: "€ 7,50" },
      { name: "Zucca, Pancetta e Provola", desc: "Zucca gialla, panc. arrot., prov.", price: "€ 7,90" },
      { name: "Salmone e Rughetta", desc: "Mozzarella, salmone e rughetta", price: "€ 8,50" },
      { name: "Porcini e Salsiccia", desc: "Mozzarella, porcini, salsiccia, prezz.", price: "€ 8,50" },
      { name: "'Nduja, Porcini e Bufala", desc: "Mozz., 'nduja, porc., buf. e prezz.", price: "€ 8,50" },
      { name: "Mortadella e Crema di Noci", desc: "Crema di form., mort., crema di noci", price: "€ 7,90" },
      { name: "Bresaolina", desc: "Mozzarella, bresaola, rughetta, parmigiano", price: "€ 7,50" },
      { name: "Deliziosa", desc: "Salmone, rughetta, bufala", price: "€ 8,50" },
    ],
  },
  {
    id: "pinsa-romana",
    label: "Pinsa Romana",
    halal: true,
    items: [
      { name: "Bianca", desc: "1/4 per 1-2 persone", price: "€ 4,50" },
      { name: "Funghi Rossa", desc: "1/4 per 1-2 persone", price: "€ 6,90" },
      { name: "Patate e Rosmarino", desc: "1/4 per 1-2 persone", price: "€ 7,50" },
      { name: "Margherita", desc: "1/4 per 1-2 persone", price: "€ 7,90" },
      { name: "Zucchina Piccante", desc: "1/4 per 1-2 persone", price: "€ 7,40" },
      { name: "Patate e Mozzarella", desc: "1/4 per 1-2 persone", price: "€ 7,30" },
      { name: "Crostino e Prosciutto", desc: "1/4 per 1-2 persone", price: "€ 7,50" },
      { name: "Marinara", desc: "1/4 per 1-2 persone", price: "€ 6,90" },
      { name: "Pachino e Olive Nere", desc: "1/4 per 1-2 persone", price: "€ 7,90" },
      { name: "Melanzane Piccanti", desc: "1/4 per 1-2 persone", price: "€ 7,50" },
      { name: "Peperoni", desc: "1/4 per 1-2 persone", price: "€ 7,50" },
      { name: "Diavola", desc: "1/4 per 1-2 persone", price: "€ 7,50" },
      { name: "Speck e Provola", desc: "1/4 per 1-2 persone", price: "€ 8,50" },
      { name: "Speck e Funghi", desc: "1/4 per 1-2 persone", price: "€ 8,50" },
      { name: "Provola e Pancetta", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Ortolana", desc: "1/4 per 1-2 persone", price: "€ 7,50" },
      { name: "Zucchine Pecorino e Pepe", desc: "1/4 per 1-2 persone", price: "€ 8,50" },
      { name: "Fiori di Zucca e Alici", desc: "1/4 per 1-2 persone", price: "€ 7,90" },
      { name: "Fiori di Zucca e Salmone", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Zucchine e Bufala", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Pachino e Bufala", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Cacio e Pepe", desc: "1/4 per 1-2 persone", price: "€ 8,30" },
      { name: "Grigia Carbonara Matriciana", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Boscaiola Sbagliata", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Radicchio Porcini e 4 Formaggi", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Porcini e Salsiccia", desc: "1/4 per 1-2 persone", price: "€ 8,90" },
      { name: "Melanzane alla Parmigiana", desc: "1/4 per 1-2 persone", price: "€ 7,50" },
    ],
  },
  {
    id: "pinse-fredde-calzoni",
    label: "Pinse Fredde & Calzoni",
    halal: true,
    items: [
      { name: "Tonno e Pomodoro", desc: "Pinsa fredda", price: "€ 8,50" },
      { name: "Gamberetti e Rughetta", desc: "Pinsa fredda", price: "€ 9,50" },
      { name: "Salame Piccante e Provola", desc: "Pinsa fredda", price: "€ 9,50" },
      { name: "Bresaola e Rughetta", desc: "Pinsa fredda", price: "€ 9,50" },
      { name: "Tonno e Carciofini", desc: "Pinsa fredda", price: "€ 9,50" },
      { name: "Pachino e Bufala", desc: "Pinsa fredda", price: "€ 9,00" },
      { name: "Prosciutto Crudo e Bufala", desc: "Pinsa fredda", price: "€ 9,50" },
      { name: "Salmone e Rughetta", desc: "Pinsa fredda", price: "€ 9,50" },
      { name: "Radicchio Pancetta e Olive", desc: "Pinsa fredda", price: "€ 9,50" },
      { name: "Calzoni (vari gusti)", desc: "Ripieni classici", price: "€ 6,90" },
    ],
  },
  {
    id: "kebab",
    label: "Kebab",
    halal: true,
    note: "Ingredienti (insalata verde, verza bianca, verza rossa, patate fritte, pomodori freschi, cipolla fresca, olive verdi, peperoncini sott'aceto, patate piccanti) + salsa bianca, salsa piccante, ketchup, maionese • Ogni ingrediente extra: +€ 0,50 (su panino, piadina, piadina grande e menù)",
    items: [
      { name: "Panino Kebab", desc: "Classico • massimo 4 ingredienti + salse • extra +€ 0,50 cad.", price: "€ 6,50" },
      { name: "Piadina Kebab", desc: "Classica • massimo 4 ingredienti + salse • extra +€ 0,50 cad.", price: "€ 6,50" },
      { name: "Calzoni con Kebab", desc: "Calzone ripieno", price: "€ 3,50" },
      { name: "Piadina Kebab Grande", desc: "Formato grande • massimo 4 ingredienti + salse • extra +€ 0,50 cad.", price: "€ 9,50" },
      { name: "Piatto Kebab", desc: "Servito al piatto", price: "€ 10,50" },
      { name: "Piatto Kebab + Patatine + Lattina", desc: "Servito al piatto con contorno e bibita", price: "€ 14,00" },
      { name: "Menù Kebab Medio", desc: "Piadina o panino + supplì + bevanda 33 cl • extra +€ 0,50/ingr.", price: "€ 9,00" },
      { name: "Menù Kebab Grande", desc: "Panino o piadina + patatine + lattina • extra +€ 0,50/ingr.", price: "€ 10,50" },
    ],
  },
  {
    id: "fritti",
    label: "Fritti",
    halal: true,
    items: [
      { name: "Supplì Primavera", desc: "Fritto classico", price: "€ 1,50" },
      { name: "Supplì Carne", desc: "Fritto classico", price: "€ 1,50" },
      { name: "Crocchetta di Patate", desc: "Fritto classico", price: "€ 1,50" },
      { name: "Crocchetta di Pollo", desc: "Fritto classico", price: "€ 1,50" },
      { name: "Arancino", desc: "Fritto classico", price: "€ 1,50" },
      { name: "Fiori di Zucca", desc: "Fritto", price: "€ 2,00" },
      { name: "Filetto di Baccalà", desc: "Fritto", price: "€ 2,50" },
      { name: "Patatine a Porzione", desc: "Porzione media / grande € 3,00 - € 5,00", price: "€ 3,00" },
      { name: "Supplì Amatriciana", desc: "Fritti speciali", price: "€ 1,50" },
      { name: "Supplì 'Nduja", desc: "Fritti speciali", price: "€ 1,50" },
      { name: "Supplì Carbonara", desc: "Fritti speciali", price: "€ 1,50" },
    ],
  },
  {
    id: "tavola-calda",
    label: "Tavola Calda",
    halal: true,
    items: [
      { name: "Primi Piatti", desc: "Piatti del giorno", price: "€ 5,00" },
      { name: "Lasagna", desc: "Al forno", price: "€ 6,00" },
      { name: "Parmigiana", desc: "Melanzane alla parmigiana", price: "€ 6,00" },
      { name: "Frittura di Calamari", desc: "Pesce fritto", price: "€ 7,50" },
      { name: "Riso Bianco", desc: "Piatto semplice", price: "€ 4,00" },
      { name: "Riso con Verdure", desc: "Piatto unico", price: "€ 5,00" },
      { name: "Riso con Pollo", desc: "Piatto unico", price: "€ 7,00" },
      { name: "Riso con Vitello", desc: "Piatto unico", price: "€ 8,50" },
      { name: "Secondi Piatti", desc: "Scelta del giorno", price: "€ 6,50" },
      { name: "Cotoletta", desc: "Secondo piatto", price: "€ 6,50" },
      { name: "Mezzo Pollo con Patate", desc: "Secondo + contorno", price: "€ 6,50" },
      { name: "Pollo con Patate", desc: "Secondo + contorno", price: "€ 6,50" },
      { name: "Pollo Intero Arrosto", desc: "Arrosto", price: "€ 12,00" },
      { name: "Insalata Mista", desc: "Contorno", price: "€ 5,00" },
      { name: "Insalatona", desc: "Insalata ricca", price: "€ 6,00" },
      { name: "Insalata di Mare", desc: "Secondo di pesce", price: "€ 7,50" },
      { name: "Verdure Cotte", desc: "Contorno", price: "€ 4,00" },
      { name: "Patate al Forno", desc: "Contorno", price: "€ 4,00" },
    ],
  },
  {
    id: "bibite",
    label: "Bibite",
    halal: false,
    items: [
      { name: "Acqua 0,5 L", desc: "Bottiglietta", price: "€ 1,20" },
      { name: "Acqua 1,5 lt", desc: "Bottiglia", price: "€ 1,80" },
      { name: "Coca-Cola Lattina", desc: "0,33 cl", price: "€ 1,70" },
      { name: "Fanta - Sprite Lattina", desc: "0,33 cl", price: "€ 1,70" },
      { name: "Coca-Cola - Fanta - Sprite 1,5 lt", desc: "Bottiglia", price: "€ 2,80" },
    ],
  },
];

let activeCategory = "all";
let searchQuery = "";

const tabsContainer = document.getElementById("category-tabs");
const listinoContainer = document.getElementById("listino-container");
const searchInput = document.getElementById("search-input");

function renderTabs() {
  if (!tabsContainer) return;
  const allTabs = [{ id: "all", label: "Tutte" }, ...menuCategories.map((c) => ({ id: c.id, label: c.label }))];
  tabsContainer.innerHTML = allTabs
    .map(
      (t) => `
      <button class="tab-btn ${t.id === activeCategory ? "active" : ""}" data-cat="${t.id}" role="tab">
        ${t.label}
      </button>
    `
    )
    .join("");

  tabsContainer.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderTabs();
      renderListino();
    });
  });
}

function renderListino() {
  if (!listinoContainer) return;
  const q = searchQuery.trim().toLowerCase();
  const filteredCats = menuCategories
    .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          cat.label.toLowerCase().includes(q) ||
          (cat.note && cat.note.toLowerCase().includes(q))
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  if (filteredCats.length === 0) {
    listinoContainer.innerHTML = `<div class="empty-state">Nessun piatto trovato per "<strong>${searchQuery}</strong>".</div>`;
    return;
  }

  listinoContainer.innerHTML = filteredCats
    .map(
      (cat) => `
      <div class="listino-category">
        <h3>
          <span>${cat.label}</span>
          ${
            cat.halal
              ? `<span style="display:inline-block; margin-left:12px; font-size:0.85em; font-weight:800; letter-spacing:0.22em; color:#f3d267; text-transform:uppercase;">HALAL FOOD</span>`
              : ""
          }
          ${
            cat.note
              ? `<small style="display:block; font-size:0.65em; font-weight:400; opacity:0.85; margin-top:6px; line-height:1.35;">${cat.note}</small>`
              : ""
          }
        </h3>
        <div class="menu-grid">
          ${cat.items
            .map(
              (item) => `
              <div class="menu-item">
                <div class="menu-item-info">
                  <h4>${item.name}</h4>
                  <p>${item.desc}</p>
                </div>
                <div class="menu-item-price">${item.price}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderListino();
  });
}

// Avvio iniziale
renderOfferte();
renderTabs();
renderListino();

const COOKIE_STORAGE_KEY = "adrians_cookie_consent_v1";

function initCookieBanner() {
  const banner = document.getElementById("cookie-banner");
  const btnAccept = document.getElementById("cookie-accept");
  const btnReject = document.getElementById("cookie-reject");
  const btnOpenSettings = document.getElementById("open-cookie-settings");

  if (!banner) return;

  function loadConsent() {
    try {
      const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function applyScrollLock(locked) {
    document.documentElement.classList.toggle("cookie-locked", locked);
    document.body.classList.toggle("cookie-locked", locked);
  }

  function saveConsent(acceptedAll) {
    try {
      localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify({
          necessary: true,
          all: Boolean(acceptedAll),
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {}
    banner.hidden = true;
    applyScrollLock(false);
  }

  const existing = loadConsent();
  if (!existing) {
    banner.hidden = false;
    applyScrollLock(true);
  } else {
    banner.hidden = true;
    applyScrollLock(false);
  }

  if (btnAccept) {
    btnAccept.addEventListener("click", () => saveConsent(true));
  }

  if (btnReject) {
    btnReject.addEventListener("click", () => saveConsent(false));
  }

  if (btnOpenSettings) {
    btnOpenSettings.addEventListener("click", () => {
      banner.hidden = false;
      applyScrollLock(true);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCookieBanner);
} else {
  initCookieBanner();
}
