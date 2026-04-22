let nextProductId = 1;
const SALE_PRICE = 29.9;

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function makeProduct({
  code,
  name,
  category,
  team,
  description,
  price,
  label,
  gradient,
  image = "",
  gallery = [],
  features = [],
  sizes = ["S", "M", "L", "XL"],
  scope = "general",
  keywords = [],
}) {
  return {
    id: nextProductId++,
    code,
    name,
    category,
    team,
    description,
    price,
    label,
    gradient,
    image,
    gallery,
    features,
    sizes,
    scope,
    keywords,
  };
}

const featuredProducts = [
  makeProduct({
    code: "brasil-corteiz-amarilla",
    name: "Brasil x Corteiz Amarilla",
    category: "seleccion",
    team: "Brasil",
    description: "Edicion especial con look premium y una ficha destacada dentro de la tienda.",
    price: 58.9,
    label: "Especial",
    gradient: "linear-gradient(135deg, #0b5bb8 0%, #ffd84a 58%, #5dad47 100%)",
    image: "",
    gallery: [],
    features: [
      "Diseno especial Brasil x Corteiz",
      "Escudo bordado y detalles premium",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    scope: "mundial-2026",
    keywords: ["corteiz", "especial", "brasil"],
  }),
  makeProduct({
    code: "ac-milan-2007-retro",
    name: "AC Milan 06/07 Retro",
    category: "retro",
    team: "AC Milan",
    description: "Negro y rojo en una pieza historica para coleccionistas.",
    price: 61.9,
    label: "Retro",
    gradient: "linear-gradient(135deg, #81111b 0%, #111111 55%, #efc8a7 100%)",
    features: [
      "Inspiracion Champions 2007",
      "Acabado retro premium",
      "Ideal para coleccion",
    ],
    sizes: ["M", "L", "XL"],
    scope: "retro-icons",
    keywords: ["retro", "champions", "milan"],
  }),
  makeProduct({
    code: "real-madrid-elite",
    name: "Real Madrid Elite 25/26",
    category: "club",
    team: "Real Madrid",
    description: "Version club top con patron moderno, tejido ligero y presencia premium.",
    price: 56.9,
    label: "Elite",
    gradient: "linear-gradient(135deg, #dadada 0%, #ffffff 45%, #d4a017 100%)",
    scope: "la-liga",
    keywords: ["real madrid", "elite", "laliga"],
  }),
];

const worldCupTeams = [
  "Canada",
  "Mexico",
  "Estados Unidos",
  "Japon",
  "Nueva Zelanda",
  "Iran",
  "Argentina",
  "Uzbekistan",
  "Jordania",
  "Corea del Sur",
  "Australia",
  "Brasil",
  "Ecuador",
  "Paraguay",
  "Uruguay",
  "Colombia",
  "Marruecos",
  "Tunez",
  "Egipto",
  "Argelia",
  "Ghana",
  "Cabo Verde",
  "Catar",
  "Arabia Saudita",
  "Senegal",
  "Sudafrica",
  "Costa de Marfil",
  "Inglaterra",
  "Francia",
  "Croacia",
  "Portugal",
  "Noruega",
  "Alemania",
  "Paises Bajos",
  "Suiza",
  "Escocia",
  "Espana",
  "Austria",
  "Belgica",
  "Panama",
  "Curazao",
  "Haiti",
  "Bosnia y Herzegovina",
  "Suecia",
  "Turquia",
  "Republica Checa",
  "RD Congo",
  "Irak",
];

const leagueCatalog = [
  {
    league: "Premier League",
    scope: "premier-league",
    gradient: "linear-gradient(135deg, #5c0017 0%, #8c0b2f 48%, #f7b267 100%)",
    teams: [
      "Arsenal",
      "Aston Villa",
      "Bournemouth",
      "Brentford",
      "Brighton",
      "Burnley",
      "Chelsea",
      "Crystal Palace",
      "Everton",
      "Fulham",
      "Leeds United",
      "Liverpool",
      "Manchester City",
      "Manchester United",
      "Newcastle United",
      "Nottingham Forest",
      "Sunderland",
      "Tottenham Hotspur",
      "West Ham United",
      "Wolverhampton",
    ],
  },
  {
    league: "La Liga",
    scope: "la-liga",
    gradient: "linear-gradient(135deg, #0d1f5b 0%, #1d4ed8 48%, #f3c15f 100%)",
    teams: [
      "Alaves",
      "Athletic Club",
      "Atletico de Madrid",
      "Barcelona",
      "Celta de Vigo",
      "Elche",
      "Espanyol",
      "Getafe",
      "Girona",
      "Levante",
      "Mallorca",
      "Osasuna",
      "Oviedo",
      "Rayo Vallecano",
      "Real Betis",
      "Real Madrid",
      "Real Sociedad",
      "Sevilla",
      "Valencia",
      "Villarreal",
    ],
  },
  {
    league: "Serie A",
    scope: "serie-a",
    gradient: "linear-gradient(135deg, #111111 0%, #1f2937 48%, #c9a13b 100%)",
    teams: [
      "Atalanta",
      "Bologna",
      "Cagliari",
      "Como",
      "Cremonese",
      "Fiorentina",
      "Genoa",
      "Hellas Verona",
      "Inter Milan",
      "Juventus",
      "Lazio",
      "Lecce",
      "AC Milan",
      "Napoli",
      "Parma",
      "Pisa",
      "Roma",
      "Sassuolo",
      "Torino",
      "Udinese",
    ],
  },
  {
    league: "Bundesliga",
    scope: "bundesliga",
    gradient: "linear-gradient(135deg, #7a1010 0%, #dc2626 48%, #f8d48a 100%)",
    teams: [
      "Augsburg",
      "Bayern Munich",
      "Bayer Leverkusen",
      "Borussia Dortmund",
      "Borussia Monchengladbach",
      "Eintracht Frankfurt",
      "Freiburg",
      "Hamburger SV",
      "Heidenheim",
      "Hoffenheim",
      "Koln",
      "Mainz 05",
      "RB Leipzig",
      "St. Pauli",
      "Union Berlin",
      "Werder Bremen",
      "Wolfsburg",
      "Stuttgart",
    ],
  },
  {
    league: "Ligue 1",
    scope: "ligue-1",
    gradient: "linear-gradient(135deg, #1f1147 0%, #4338ca 48%, #f59e0b 100%)",
    teams: [
      "Angers",
      "Auxerre",
      "Brest",
      "Le Havre",
      "Lens",
      "Lille",
      "Lorient",
      "Lyon",
      "Marseille",
      "Metz",
      "Monaco",
      "Nantes",
      "Nice",
      "Paris FC",
      "Paris Saint-Germain",
      "Rennes",
      "Strasbourg",
      "Toulouse",
    ],
  },
];

const prestigeClubs = [
  "Ajax",
  "PSV Eindhoven",
  "Benfica",
  "Porto",
  "Sporting CP",
  "Celtic",
  "Rangers",
  "Boca Juniors",
  "River Plate",
  "Flamengo",
  "Santos",
  "Galatasaray",
  "Fenerbahce",
  "Al Hilal",
  "Club America",
  "Inter Miami",
];

const worldCupProducts = worldCupTeams.map((team, index) =>
  makeProduct({
    code: `mundial-2026-${slugify(team)}`,
    name: `${team} Mundial 2026`,
    category: "seleccion",
    team,
    description: `Camiseta de seleccion inspirada en el Mundial 2026, lista para personalizar y combinar con estilo de grada.`,
    price: 52.9 + (index % 5),
    label: "Mundial 2026",
    gradient: "linear-gradient(135deg, #0b5bb8 0%, #ffffff 48%, #d4a017 100%)",
    features: [
      "Incluida en el Mundial 2026",
      "Version aficionado con patron actual",
      "Opcion de nombre y numero",
    ],
    scope: "mundial-2026",
    keywords: ["mundial 2026", "seleccion", team],
  })
);

const leagueProducts = leagueCatalog.flatMap(({ league, scope, gradient, teams }) =>
  teams.map((team, index) =>
    makeProduct({
      code: `${scope}-${slugify(team)}`,
      name: `${team} 25/26`,
      category: "club",
      team,
      description: `Equipacion de ${team} para la temporada 2025/26 con enfoque premium y caida limpia para uso diario.`,
      price: 54.9 + (index % 4),
      label: league,
      gradient,
      features: [
        `Club de ${league}`,
        "Tejido ligero y comodo",
        "Disponible en tallas S a XXL",
      ],
      scope,
      keywords: [league, team, "club", "2025/26"],
    })
  )
);

const prestigeProducts = prestigeClubs.map((team, index) =>
  makeProduct({
    code: `prestigio-${slugify(team)}`,
    name: `${team} Icon Edition`,
    category: "prestigio",
    team,
    description: `Club de prestigio mundial con una propuesta visual pensada para fans que quieren piezas con identidad fuerte.`,
    price: 57.9 + (index % 3),
    label: "Prestigio global",
    gradient: "linear-gradient(135deg, #111111 0%, #374151 48%, #d4a017 100%)",
    features: [
      "Club con prestigio internacional",
      "Estilo premium para coleccion y calle",
      "Caida comoda y acabado visual potente",
    ],
    scope: "prestigio-global",
    keywords: ["prestigio", "global", team],
  })
);

const products = [
  ...featuredProducts,
  ...worldCupProducts.filter((product) => product.team !== "Brasil"),
  ...leagueProducts.filter((product) => !["Real Madrid", "AC Milan"].includes(product.team)),
  ...prestigeProducts,
];

const productGrid = document.querySelector("#productGrid");
const productTemplate = document.querySelector("#productTemplate");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.querySelector("#searchInput");
const searchPanel = document.querySelector("#searchPanel");
const searchToggle = document.querySelector("#searchToggle");
const cartToggle = document.querySelector("#cartToggle");
const closeCart = document.querySelector("#closeCart");
const cartDrawer = document.querySelector("#cartDrawer");
const overlay = document.querySelector("#overlay");
const cartItems = document.querySelector("#cartItems");
const cartSubtotal = document.querySelector("#cartSubtotal");
const cartCount = document.querySelector("#cartCount");
const newsletterForm = document.querySelector("#newsletterForm");
const resultsCopy = document.querySelector("#resultsCopy");
const quickChips = document.querySelectorAll(".quick-chip");
const collectionCards = document.querySelectorAll(".collection-card");
const productModal = document.querySelector("#productModal");
const closeProductModalButton = document.querySelector("#closeProductModal");
const productModalMain = document.querySelector("#productModalMain");
const productModalThumbs = document.querySelector("#productModalThumbs");
const productModalEyebrow = document.querySelector("#productModalEyebrow");
const productModalTitle = document.querySelector("#productModalTitle");
const productModalTeam = document.querySelector("#productModalTeam");
const productModalDescription = document.querySelector("#productModalDescription");
const productModalFeatures = document.querySelector("#productModalFeatures");
const productModalPrice = document.querySelector("#productModalPrice");
const productModalOldPrice = document.querySelector("#productModalOldPrice");
const productModalAdd = document.querySelector("#productModalAdd");
const sizeButtons = document.querySelector("#sizeButtons");
const toast = document.querySelector("#toast");

let activeFilter = "all";
let activeScope = "all";
let cart = [];
let selectedProductId = null;
let selectedSize = "M";
let toastTimeoutId = null;

function formatPrice(value) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function getProductById(id) {
  return products.find((item) => item.id === Number(id));
}

function getProductByCode(code) {
  return products.find((item) => item.code === code);
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.category === activeFilter;
    const matchesScope = activeScope === "all" || product.scope === activeScope;
    const searchable = [
      product.name,
      product.team,
      product.category,
      product.scope,
      product.label,
      ...product.keywords,
    ]
      .join(" ")
      .toLowerCase();
    const matchesSearch = searchable.includes(query);
    return matchesFilter && matchesScope && matchesSearch;
  });

  productGrid.innerHTML = "";

  if (!filtered.length) {
    resultsCopy.textContent = "0 productos encontrados";
    productGrid.innerHTML = `
      <article class="product-card">
        <div class="product-content">
          <h3 class="product-title">No hemos encontrado resultados</h3>
          <p class="product-description">Prueba con otra liga, otro pais, un club o una temporada.</p>
        </div>
      </article>
    `;
    return;
  }

  resultsCopy.textContent = `${filtered.length} producto${filtered.length === 1 ? "" : "s"} disponibles`;

  filtered.forEach((product) => {
    const fragment = productTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".product-card");
    const visual = fragment.querySelector(".product-visual");
    const label = fragment.querySelector(".product-label");
    const category = fragment.querySelector(".product-category");
    const title = fragment.querySelector(".product-title");
    const description = fragment.querySelector(".product-description");
    const oldPrice = fragment.querySelector(".product-old-price");
    const price = fragment.querySelector(".product-price");
    const button = fragment.querySelector(".add-to-cart");
    const viewButton = fragment.querySelector(".view-product");

    if (product.image) {
      visual.style.backgroundImage = `linear-gradient(180deg, rgba(0, 0, 0, 0.06), rgba(0, 0, 0, 0.24)), url("${product.image}")`;
      visual.style.background = "";
    } else {
      visual.style.backgroundImage = "";
      visual.style.background = product.gradient;
    }

    label.textContent = product.label;
    category.textContent = product.team;
    title.textContent = product.name;
    description.textContent = product.description;
    oldPrice.textContent = formatPrice(product.price);
    price.textContent = formatPrice(SALE_PRICE);
    button.dataset.id = product.id;
    viewButton.dataset.id = product.id;
    card.dataset.id = product.id;

    productGrid.appendChild(fragment);
  });
}

function renderCart() {
  cartCount.textContent = cart.length;

  if (!cart.length) {
    cartItems.innerHTML = `<p class="empty-state">Todavia no has anadido camisetas.</p>`;
    cartSubtotal.textContent = formatPrice(0);
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <article class="cart-item">
          <div class="cart-thumb" style="${
            item.image
              ? `background-image:linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.18)), url('${item.image}')`
              : `background:${item.gradient}`
          };"></div>
          <div>
            <h3>${item.name}</h3>
            <p>${item.team}</p>
            <p>Talla ${item.cartSize}</p>
            <p class="old-price">${formatPrice(item.price)}</p>
            <strong>${formatPrice(SALE_PRICE)}</strong>
          </div>
          <button class="remove-btn" type="button" data-remove="${item.id}">Quitar</button>
        </article>
      `
    )
    .join("");

  const subtotal = cart.reduce((sum) => sum + SALE_PRICE, 0);
  cartSubtotal.textContent = formatPrice(subtotal);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function setQuickChipState(scopeValue, filterValue) {
  quickChips.forEach((chip) => {
    const matchesScope = scopeValue !== "all" && chip.dataset.scope === scopeValue;
    const matchesFilter = filterValue !== "all" && chip.dataset.quickFilter === filterValue;
    const isActive = matchesScope || matchesFilter;
    chip.classList.toggle("active-chip", isActive);
  });
}

function activateFilter(filter, scope = activeScope) {
  activeFilter = filter;
  activeScope = scope;

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });

  setQuickChipState(scope, filter);
  renderProducts();
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (!productModal.classList.contains("open")) {
    overlay.hidden = true;
  }
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  if (!cartDrawer.classList.contains("open")) {
    overlay.hidden = true;
  }
}

function openCart() {
  closeProductModal();
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}

function setModalImage(image) {
  productModalMain.style.backgroundImage = `linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.2)), url("${image}")`;
}

function openProductModal(product) {
  selectedProductId = product.id;
  selectedSize = product.sizes.includes("M") ? "M" : product.sizes[0];

  closeCartDrawer();
  productModalEyebrow.textContent = product.label;
  productModalTitle.textContent = product.name;
  productModalTeam.textContent = product.team;
  productModalDescription.textContent = product.description;
  productModalOldPrice.textContent = formatPrice(product.price);
  productModalPrice.textContent = formatPrice(SALE_PRICE);
  productModalAdd.dataset.id = product.id;

  const gallery = product.gallery.length ? product.gallery : product.image ? [product.image] : [];
  const features = product.features.length
    ? product.features
    : ["Producto disponible", "Stock limitado", "Envio rapido"];

  if (gallery.length) {
    setModalImage(gallery[0]);
    productModalMain.style.background = "";
  } else {
    productModalMain.style.backgroundImage = "";
    productModalMain.style.background = product.gradient;
  }

  productModalThumbs.innerHTML = gallery
    .map(
      (image, index) => `
        <button
          class="product-thumb ${index === 0 ? "active" : ""}"
          type="button"
          data-image="${image}"
          style="background-image:linear-gradient(180deg, rgba(0, 0, 0, 0.02), rgba(0, 0, 0, 0.08)), url('${image}')"
        ></button>
      `
    )
    .join("");

  productModalFeatures.innerHTML = features.map((feature) => `<li>${feature}</li>`).join("");
  sizeButtons.innerHTML = product.sizes
    .map(
      (size) => `
        <button class="size-btn ${size === selectedSize ? "active" : ""}" type="button" data-size="${size}">
          ${size}
        </button>
      `
    )
    .join("");

  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}

function addProductToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const cartSize =
    selectedProductId === product.id
      ? selectedSize
      : product.sizes.includes("M")
        ? "M"
        : product.sizes[0];

  cart.push({ ...product, cartSize });
  renderCart();
  openCart();
  showToast(`${product.name} - talla ${cartSize} por ${formatPrice(SALE_PRICE)}`);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateFilter(button.dataset.filter, "all");
  });
});

quickChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    if (chip.dataset.quickFilter) {
      activateFilter(chip.dataset.quickFilter, chip.dataset.quickFilter === "seleccion" ? "mundial-2026" : "all");
      return;
    }

    if (chip.dataset.scope) {
      activateFilter("club", chip.dataset.scope);
      return;
    }

    if (chip.dataset.openProductCode) {
      const product = getProductByCode(chip.dataset.openProductCode);
      if (product) {
        openProductModal(product);
      }
    }
  });
});

collectionCards.forEach((card) => {
  card.addEventListener("click", () => {
    const filter = card.dataset.collectionFilter;
    if (!filter) return;

    const scope = filter === "seleccion" ? "mundial-2026" : "all";
    activateFilter(filter, scope);
  });
});

searchInput.addEventListener("input", renderProducts);

searchToggle.addEventListener("click", () => {
  searchPanel.classList.toggle("hidden");
  if (!searchPanel.classList.contains("hidden")) {
    searchInput.focus();
  }
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add-to-cart");
  if (addButton) {
    event.stopPropagation();
    addProductToCart(addButton.dataset.id);
    return;
  }

  const viewButton = event.target.closest(".view-product");
  if (viewButton) {
    event.stopPropagation();
    const product = getProductById(viewButton.dataset.id);
    if (product) {
      openProductModal(product);
    }
    return;
  }

  const card = event.target.closest(".product-card");
  if (!card) return;

  const product = getProductById(card.dataset.id);
  if (product) {
    openProductModal(product);
  }
});

cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;

  const id = Number(removeButton.dataset.remove);
  const index = cart.findIndex((item) => item.id === id);
  if (index >= 0) {
    cart.splice(index, 1);
    renderCart();
  }
});

productModalThumbs.addEventListener("click", (event) => {
  const thumb = event.target.closest(".product-thumb");
  if (!thumb) return;

  productModalThumbs.querySelectorAll(".product-thumb").forEach((item) => {
    item.classList.remove("active");
  });
  thumb.classList.add("active");
  setModalImage(thumb.dataset.image);
});

sizeButtons.addEventListener("click", (event) => {
  const button = event.target.closest(".size-btn");
  if (!button) return;

  selectedSize = button.dataset.size;
  sizeButtons.querySelectorAll(".size-btn").forEach((item) => {
    item.classList.remove("active");
  });
  button.classList.add("active");
});

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
closeProductModalButton.addEventListener("click", closeProductModal);

overlay.addEventListener("click", () => {
  closeCartDrawer();
  closeProductModal();
});

productModalAdd.addEventListener("click", () => {
  if (selectedProductId !== null) {
    addProductToCart(selectedProductId);
  }
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.querySelector("#newsletterEmail");
  const email = emailInput.value.trim();
  if (!email) return;

  const button = newsletterForm.querySelector("button");
  button.textContent = "Dentro";
  button.disabled = true;
  emailInput.value = "";

  setTimeout(() => {
    button.textContent = "Unirme";
    button.disabled = false;
  }, 1800);
});

renderProducts();
renderCart();
