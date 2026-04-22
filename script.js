const PRODUCTS = [
  { id: 1, name: "Camiseta Canada", team: "Canada", flag: "🇨🇦", confederation: "CONCACAF", debutant: false, colors: ["#d62839", "#ffffff"], photos: [] },
  {
    id: 2,
    name: "Camiseta Mexico",
    team: "Mexico",
    flag: "🇲🇽",
    confederation: "CONCACAF",
    debutant: false,
    colors: ["#006847", "#ffffff"],
    photos: [
      { src: "images/selecciones/mexico/076cf136.jpg", label: "Frontal completa" },
      { src: "images/selecciones/mexico/e4ea20f0.jpg", label: "Frontal superior" },
      { src: "images/selecciones/mexico/78d63d2d.jpg", label: "Espalda completa" },
      { src: "images/selecciones/mexico/639aa338.jpg", label: "Escudo Mexico" },
      { src: "images/selecciones/mexico/33b71de8.jpg", label: "Logo Adidas" },
      { src: "images/selecciones/mexico/10ae63dd.jpg", label: "Hombro frontal" },
      { src: "images/selecciones/mexico/e27df2d0.jpg", label: "Manga y franjas" },
      { src: "images/selecciones/mexico/e7f5ce34.jpg", label: "Cuello trasero" },
      { src: "images/selecciones/mexico/87eafe95.jpg", label: "Detalle Climacool" },
      { src: "images/selecciones/mexico/7b984258.jpg", label: "Etiqueta authentic" },
    ],
  },
  { id: 3, name: "Camiseta Estados Unidos", team: "Estados Unidos", flag: "🇺🇸", confederation: "CONCACAF", debutant: false, colors: ["#b22234", "#3c3b6e"], photos: [] },
  { id: 4, name: "Camiseta Japon", team: "Japon", flag: "🇯🇵", confederation: "AFC", debutant: false, colors: ["#0f52ba", "#ffffff"], photos: [] },
  { id: 5, name: "Camiseta Nueva Zelanda", team: "Nueva Zelanda", flag: "🇳🇿", confederation: "OFC", debutant: false, colors: ["#101820", "#ffffff"], photos: [] },
  { id: 6, name: "Camiseta Iran", team: "Iran", flag: "🇮🇷", confederation: "AFC", debutant: false, colors: ["#239f40", "#da0000"], photos: [] },
  {
    id: 7,
    name: "Camiseta Argentina",
    team: "Argentina",
    flag: "🇦🇷",
    confederation: "CONMEBOL",
    debutant: false,
    colors: ["#74acdf", "#ffffff"],
    photos: [
      { src: "images/selecciones/argentina/e2d32c4a.jpg", label: "Frontal completa" },
      { src: "images/selecciones/argentina/9fcd882e.jpg", label: "Frontal superior" },
      { src: "images/selecciones/argentina/bd63e0f3.jpg", label: "Espalda completa" },
      { src: "images/selecciones/argentina/bdee79f7.jpg", label: "Detalle 1893" },
      { src: "images/selecciones/argentina/3c805d10.jpg", label: "Escudo AFA y campeones" },
      { src: "images/selecciones/argentina/e6996ab3.jpg", label: "Logo Adidas y badge FIFA" },
      { src: "images/selecciones/argentina/646f2b6a.jpg", label: "Manga izquierda" },
      { src: "images/selecciones/argentina/4717a204.jpg", label: "Manga derecha" },
      { src: "images/selecciones/argentina/3d096854.jpg", label: "Detalle Climacool" },
      { src: "images/selecciones/argentina/00be2fd5.jpg", label: "Etiqueta authentic" },
    ],
  },
  { id: 8, name: "Camiseta Uzbekistan", team: "Uzbekistan", flag: "🇺🇿", confederation: "AFC", debutant: true, colors: ["#1eb8ff", "#ffffff"], photos: [] },
  { id: 9, name: "Camiseta Jordania", team: "Jordania", flag: "🇯🇴", confederation: "AFC", debutant: true, colors: ["#ce1126", "#000000"], photos: [] },
  { id: 10, name: "Camiseta Corea del Sur", team: "Corea del Sur", flag: "🇰🇷", confederation: "AFC", debutant: false, colors: ["#cd2e3a", "#ffffff"], photos: [] },
  { id: 11, name: "Camiseta Australia", team: "Australia", flag: "🇦🇺", confederation: "AFC", debutant: false, colors: ["#ffcd00", "#006a4e"], photos: [] },
  {
    id: 12,
    name: "Camiseta Brasil",
    team: "Brasil",
    flag: "🇧🇷",
    confederation: "CONMEBOL",
    debutant: false,
    colors: ["#ffdf00", "#009b3a"],
    photos: [
      { src: "images/selecciones/brasil/3f693fd5.jpeg", label: "Frontal con maniqui" },
      { src: "images/selecciones/brasil/127b6b91.jpeg", label: "Frontal completa" },
      { src: "images/selecciones/brasil/b6f3f00b.jpeg", label: "Frontal en angulo" },
      { src: "images/selecciones/brasil/c6a30f03.jpeg", label: "Lateral frontal" },
      { src: "images/selecciones/brasil/411ad176.jpeg", label: "Espalda completa" },
      { src: "images/selecciones/brasil/bdbb76c5.jpeg", label: "Espalda con maniqui" },
      { src: "images/selecciones/brasil/0a672a21.jpeg", label: "Pecho frontal" },
      { src: "images/selecciones/brasil/06f41b9f.jpeg", label: "Escudo CBF" },
      { src: "images/selecciones/brasil/f5f72035.jpeg", label: "Logo Nike" },
      { src: "images/selecciones/brasil/5e0b3608.jpeg", label: "Manga izquierda" },
      { src: "images/selecciones/brasil/1242326c.jpeg", label: "Manga derecha" },
      { src: "images/selecciones/brasil/a49d1f7a.jpeg", label: "Etiqueta inferior" },
      { src: "images/selecciones/brasil/246ceb5e.jpeg", label: "Costura inferior" },
    ],
  },
  { id: 13, name: "Camiseta Ecuador", team: "Ecuador", flag: "🇪🇨", confederation: "CONMEBOL", debutant: false, colors: ["#fcd116", "#003893"], photos: [] },
  { id: 14, name: "Camiseta Paraguay", team: "Paraguay", flag: "🇵🇾", confederation: "CONMEBOL", debutant: false, colors: ["#d52b1e", "#ffffff"], photos: [] },
  { id: 15, name: "Camiseta Uruguay", team: "Uruguay", flag: "🇺🇾", confederation: "CONMEBOL", debutant: false, colors: ["#6cb4ee", "#ffffff"], photos: [] },
  {
    id: 16,
    name: "Camiseta Colombia",
    team: "Colombia",
    flag: "🇨🇴",
    confederation: "CONMEBOL",
    debutant: false,
    colors: ["#fcd116", "#003893"],
    photos: [
      { src: "images/selecciones/colombia/f0ae4fd1.jpg", label: "Frontal completa" },
      { src: "images/selecciones/colombia/1511f8f8.jpg", label: "Frontal superior" },
      { src: "images/selecciones/colombia/9f6a45c6.jpg", label: "Espalda completa" },
      { src: "images/selecciones/colombia/5138bb0a.jpg", label: "Detalle Colombia trasero" },
      { src: "images/selecciones/colombia/a5b418a6.jpg", label: "Escudo Colombia" },
      { src: "images/selecciones/colombia/ac6b5f2c.jpg", label: "Logo Adidas" },
      { src: "images/selecciones/colombia/21bf9215.jpg", label: "Manga izquierda" },
      { src: "images/selecciones/colombia/dde52b25.jpg", label: "Manga derecha" },
      { src: "images/selecciones/colombia/e50f4eef.jpg", label: "Detalle Climacool" },
      { src: "images/selecciones/colombia/0339ed75.jpg", label: "Etiqueta authentic" },
    ],
  },
  {
    id: 17,
    name: "Camiseta Marruecos",
    team: "Marruecos",
    flag: "🇲🇦",
    confederation: "CAF",
    debutant: false,
    colors: ["#c1272d", "#006233"],
    photos: [
      { src: "images/selecciones/marruecos/18015a9b.jpeg", label: "Frontal completa" },
      { src: "images/selecciones/marruecos/21317993.jpeg", label: "Detalle superior" },
      { src: "images/selecciones/marruecos/ea03cba3.jpeg", label: "Espalda completa" },
    ],
  },
  { id: 18, name: "Camiseta Tunez", team: "Tunez", flag: "🇹🇳", confederation: "CAF", debutant: false, colors: ["#e70013", "#ffffff"], photos: [] },
  { id: 19, name: "Camiseta Egipto", team: "Egipto", flag: "🇪🇬", confederation: "CAF", debutant: false, colors: ["#ce1126", "#ffffff"], photos: [] },
  { id: 20, name: "Camiseta Argelia", team: "Argelia", flag: "🇩🇿", confederation: "CAF", debutant: false, colors: ["#006233", "#ffffff"], photos: [] },
  { id: 21, name: "Camiseta Ghana", team: "Ghana", flag: "🇬🇭", confederation: "CAF", debutant: false, colors: ["#ce1126", "#fcd116"], photos: [] },
  { id: 22, name: "Camiseta Cabo Verde", team: "Cabo Verde", flag: "🇨🇻", confederation: "CAF", debutant: true, colors: ["#003893", "#ffffff"], photos: [] },
  { id: 23, name: "Camiseta Catar", team: "Catar", flag: "🇶🇦", confederation: "AFC", debutant: false, colors: ["#8d1b3d", "#ffffff"], photos: [] },
  { id: 24, name: "Camiseta Arabia Saudita", team: "Arabia Saudita", flag: "🇸🇦", confederation: "AFC", debutant: false, colors: ["#006c35", "#ffffff"], photos: [] },
  { id: 25, name: "Camiseta Senegal", team: "Senegal", flag: "🇸🇳", confederation: "CAF", debutant: false, colors: ["#00853f", "#fdef42"], photos: [] },
  { id: 26, name: "Camiseta Sudafrica", team: "Sudafrica", flag: "🇿🇦", confederation: "CAF", debutant: false, colors: ["#007749", "#ffb612"], photos: [] },
  { id: 27, name: "Camiseta Costa de Marfil", team: "Costa de Marfil", flag: "🇨🇮", confederation: "CAF", debutant: false, colors: ["#f77f00", "#ffffff"], photos: [] },
  {
    id: 28,
    name: "Camiseta Inglaterra",
    team: "Inglaterra",
    flag: "🏴",
    confederation: "UEFA",
    debutant: false,
    colors: ["#ffffff", "#cf142b"],
    photos: [
      { src: "images/selecciones/inglaterra/bf426db5.jpg", label: "Frontal completa" },
      { src: "images/selecciones/inglaterra/07379922.jpg", label: "Frontal superior" },
      { src: "images/selecciones/inglaterra/a79af1b8.jpg", label: "Espalda completa" },
      { src: "images/selecciones/inglaterra/5f2711f8.jpg", label: "Escudo Inglaterra" },
      { src: "images/selecciones/inglaterra/b2aaad6c.jpg", label: "Logo Nike" },
      { src: "images/selecciones/inglaterra/35b28dc4.jpg", label: "Manga con logo" },
      { src: "images/selecciones/inglaterra/38154fb8.jpg", label: "Manga con escudo" },
      { src: "images/selecciones/inglaterra/4092730a.jpg", label: "Lateral y panel" },
      { src: "images/selecciones/inglaterra/9a9651fc.jpg", label: "Etiqueta engineered" },
      { src: "images/selecciones/inglaterra/d5b27461.jpg", label: "Detalle Aero-fit" },
    ],
  },
  { id: 29, name: "Camiseta Francia", team: "Francia", flag: "🇫🇷", confederation: "UEFA", debutant: false, colors: ["#002654", "#ce1126"], photos: [] },
  { id: 30, name: "Camiseta Croacia", team: "Croacia", flag: "🇭🇷", confederation: "UEFA", debutant: false, colors: ["#ff0000", "#ffffff"], photos: [] },
  {
    id: 31,
    name: "Camiseta Portugal",
    team: "Portugal",
    flag: "🇵🇹",
    confederation: "UEFA",
    debutant: false,
    colors: ["#006600", "#ff0000"],
    photos: [
      { src: "images/selecciones/portugal/7d22723f.jpg", label: "Frontal completa" },
      { src: "images/selecciones/portugal/18ece9cd.jpg", label: "Frontal superior" },
      { src: "images/selecciones/portugal/a0f5af5f.jpg", label: "Espalda completa" },
      { src: "images/selecciones/portugal/87d5b184.jpg", label: "Escudo Portugal" },
      { src: "images/selecciones/portugal/f6c45deb.jpg", label: "Logo Puma" },
      { src: "images/selecciones/portugal/ad37b8c7.jpg", label: "Manga izquierda" },
      { src: "images/selecciones/portugal/b3db92aa.jpg", label: "Manga derecha" },
      { src: "images/selecciones/portugal/c968d03a.jpg", label: "Lateral y panel" },
      { src: "images/selecciones/portugal/d14a3e89.jpg", label: "Detalle Ultraweave" },
      { src: "images/selecciones/portugal/0894ca03.jpg", label: "Etiqueta licensed" },
    ],
  },
  { id: 32, name: "Camiseta Noruega", team: "Noruega", flag: "🇳🇴", confederation: "UEFA", debutant: false, colors: ["#ba0c2f", "#00205b"], photos: [] },
  {
    id: 33,
    name: "Camiseta Alemania",
    team: "Alemania",
    flag: "🇩🇪",
    confederation: "UEFA",
    debutant: false,
    colors: ["#000000", "#dd0000"],
    photos: [
      { src: "images/selecciones/alemania/c1828680.jpg", label: "Frontal completa" },
      { src: "images/selecciones/alemania/9987ddde.jpg", label: "Frontal superior" },
      { src: "images/selecciones/alemania/6e20ca53.jpg", label: "Espalda completa" },
      { src: "images/selecciones/alemania/e1d1bbf0.jpg", label: "Escudo Alemania" },
      { src: "images/selecciones/alemania/098147c2.jpg", label: "Logo Adidas" },
      { src: "images/selecciones/alemania/718932c7.jpg", label: "Manga izquierda" },
      { src: "images/selecciones/alemania/89755851.jpg", label: "Manga derecha" },
      { src: "images/selecciones/alemania/a7dd4271.jpg", label: "Detalle Climacool" },
      { src: "images/selecciones/alemania/8c60ae59.jpg", label: "Etiqueta seit 1954" },
    ],
  },
  { id: 34, name: "Camiseta Paises Bajos", team: "Paises Bajos", flag: "🇳🇱", confederation: "UEFA", debutant: false, colors: ["#f36c21", "#ffffff"], photos: [] },
  { id: 35, name: "Camiseta Suiza", team: "Suiza", flag: "🇨🇭", confederation: "UEFA", debutant: false, colors: ["#ff0000", "#ffffff"], photos: [] },
  { id: 36, name: "Camiseta Escocia", team: "Escocia", flag: "🏴", confederation: "UEFA", debutant: false, colors: ["#0065bd", "#ffffff"], photos: [] },
  {
    id: 37,
    name: "Camiseta Espana",
    team: "Espana",
    flag: "🇪🇸",
    confederation: "UEFA",
    debutant: false,
    colors: ["#aa151b", "#f1bf00"],
    photos: [
      { src: "images/selecciones/espana/primera/f76e3d98.jpg", label: "Frontal completa" },
      { src: "images/selecciones/espana/primera/f86b7e9e.jpg", label: "Frontal superior" },
      { src: "images/selecciones/espana/primera/0cd98e0b.jpg", label: "Espalda completa" },
      { src: "images/selecciones/espana/primera/0b18ca04.jpg", label: "Detalle Espana trasero" },
      { src: "images/selecciones/espana/primera/1fa2acba.jpg", label: "Escudo Espana" },
      { src: "images/selecciones/espana/primera/6f84c43f.jpg", label: "Logo Adidas" },
      { src: "images/selecciones/espana/primera/1b2f130e.jpg", label: "Manga izquierda" },
      { src: "images/selecciones/espana/primera/72a39a76.jpg", label: "Manga derecha" },
      { src: "images/selecciones/espana/primera/afa5473d.jpg", label: "Detalle Climacool" },
      { src: "images/selecciones/espana/primera/cbe344e8.jpg", label: "Etiqueta authentic" },
    ],
  },
  { id: 38, name: "Camiseta Austria", team: "Austria", flag: "🇦🇹", confederation: "UEFA", debutant: false, colors: ["#ed2939", "#ffffff"], photos: [] },
  { id: 39, name: "Camiseta Belgica", team: "Belgica", flag: "🇧🇪", confederation: "UEFA", debutant: false, colors: ["#000000", "#fae042"], photos: [] },
  { id: 40, name: "Camiseta Panama", team: "Panama", flag: "🇵🇦", confederation: "CONCACAF", debutant: false, colors: ["#d21034", "#005293"], photos: [] },
  { id: 41, name: "Camiseta Curazao", team: "Curazao", flag: "🇨🇼", confederation: "CONCACAF", debutant: true, colors: ["#002b7f", "#fcd116"], photos: [] },
  { id: 42, name: "Camiseta Haiti", team: "Haiti", flag: "🇭🇹", confederation: "CONCACAF", debutant: false, colors: ["#00209f", "#d21034"], photos: [] },
  { id: 43, name: "Camiseta Bosnia y Herzegovina", team: "Bosnia y Herzegovina", flag: "🇧🇦", confederation: "UEFA", debutant: false, colors: ["#002395", "#fecb00"], photos: [] },
  { id: 44, name: "Camiseta Suecia", team: "Suecia", flag: "🇸🇪", confederation: "UEFA", debutant: false, colors: ["#005293", "#fecb00"], photos: [] },
  { id: 45, name: "Camiseta Turquia", team: "Turquia", flag: "🇹🇷", confederation: "UEFA", debutant: false, colors: ["#e30a17", "#ffffff"], photos: [] },
  { id: 46, name: "Camiseta Republica Checa", team: "Republica Checa", flag: "🇨🇿", confederation: "UEFA", debutant: false, colors: ["#11457e", "#d7141a"], photos: [] },
  { id: 47, name: "Camiseta RD Congo", team: "RD Congo", flag: "🇨🇩", confederation: "CAF", debutant: false, colors: ["#007fff", "#f7d618"], photos: [] },
  { id: 48, name: "Camiseta Irak", team: "Irak", flag: "🇮🇶", confederation: "AFC", debutant: false, colors: ["#ce1126", "#000000"], photos: [] },
];

const PRICE = 26.95;
const STORAGE_KEY = "bestsfut-worldcup-cart";
const ORDER_STORAGE_KEY = "bestsfut-last-order";
const WHATSAPP_NUMBER = "34665297186";
const DEFAULT_SIZE = "M";

const productsGrid = document.querySelector("#productsGrid");
const productTemplate = document.querySelector("#productTemplate");
const filterChips = document.querySelectorAll(".filter-chip");
const searchInput = document.querySelector("#searchInput");
const resultsCopy = document.querySelector("#resultsCopy");
const cartItems = document.querySelector("#cartItems");
const cartSubtotal = document.querySelector("#cartSubtotal");
const cartCount = document.querySelector("#cartCount");
const cartToggle = document.querySelector("#cartToggle");
const cartPanel = document.querySelector("#cartPanel");
const clearCartButton = document.querySelector("#clearCartButton");
const checkoutForm = document.querySelector("#checkoutForm");
const formStatus = document.querySelector("#formStatus");
const orderModal = document.querySelector("#orderModal");
const closeOrderModal = document.querySelector("#closeOrderModal");
const orderSummaryContent = document.querySelector("#orderSummaryContent");
const summaryWhatsApp = document.querySelector("#summaryWhatsApp");
const summaryEmail = document.querySelector("#summaryEmail");
const whatsAppConfirm = document.querySelector("#whatsAppConfirm");
const floatingWhatsApp = document.querySelector("#floatingWhatsApp");
const productModal = document.querySelector("#productModal");
const closeProductModal = document.querySelector("#closeProductModal");
const productModalCloseSecondary = document.querySelector("#productModalCloseSecondary");
const productMainPhoto = document.querySelector("#productMainPhoto");
const productMainLabel = document.querySelector("#productMainLabel");
const productThumbs = document.querySelector("#productThumbs");
const productModalMeta = document.querySelector("#productModalMeta");
const productModalTitle = document.querySelector("#productModalTitle");
const productModalPrice = document.querySelector("#productModalPrice");
const productDescriptionBox = document.querySelector("#productDescriptionBox");
const sizeSelector = document.querySelector("#sizeSelector");
const customName = document.querySelector("#customName");
const customNumber = document.querySelector("#customNumber");
const productModalAdd = document.querySelector("#productModalAdd");

let activeFilter = "all";
let cart = loadCart();
let currentProduct = null;
let selectedSize = DEFAULT_SIZE;

function formatPrice(value) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function getProductDescription(product) {
  return `
    <p>${product.flag}🔥 <strong>CAMISETA ${product.team.toUpperCase()} MUNDIAL 2026</strong> 🔥${product.flag}</p>
    <p>La nueva piel de ${product.team} ya esta aqui... ¿vas a quedarte sin la tuya?</p>
    <p>✨ Diseño 2026<br>✨ Tejido premium, comodo y transpirable<br>✨ Detalles top calidad<br>✨ Perfecta para outfit o partido</p>
    <p>Disponible en tallas S, M y L 📦<br>🚚 Envios a toda España</p>
    <p><strong>⚠️ Unidades limitadas — cuando se acaben, no vuelven</strong></p>
  `;
}

function getPhotoSrc(photo) {
  return typeof photo === "string" ? photo : photo.src;
}

function getPhotoLabel(photo, index) {
  return typeof photo === "string" ? `Foto ${index + 1}` : photo.label || `Foto ${index + 1}`;
}

function getPrimaryPhoto(product) {
  if (!product.photos || !product.photos.length) return "";
  return getPhotoSrc(product.photos[0]);
}

function getGallery(product) {
  if (product.photos && product.photos.length) {
    return product.photos.map((photo, index) => ({
      type: "image",
      src: getPhotoSrc(photo),
      label: getPhotoLabel(photo, index),
    }));
  }

  return [
    { type: "generated", label: "Frontal", colors: product.colors },
    { type: "generated", label: "Detalle", colors: [product.colors[1], product.colors[0]] },
    { type: "generated", label: "Dorsal", colors: [product.colors[0], product.colors[0]] },
  ];
}

function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();

  return PRODUCTS.filter((product) => {
    const matchesFilter =
      activeFilter === "all" ||
      product.confederation === activeFilter ||
      (activeFilter === "debutante" && product.debutant);

    const matchesSearch = `${product.name} ${product.team} ${product.confederation}`.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });
}

function animateButton(button) {
  button.classList.add("button-pressed");
  setTimeout(() => button.classList.remove("button-pressed"), 180);
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  productsGrid.innerHTML = "";
  resultsCopy.textContent = `${filteredProducts.length} camisetas disponibles`;

  if (!filteredProducts.length) {
    productsGrid.innerHTML = `<p class="empty-state">No hay resultados para ese filtro o busqueda.</p>`;
    return;
  }

  filteredProducts.forEach((product) => {
    const fragment = productTemplate.content.cloneNode(true);
    const image = fragment.querySelector(".product-image");
    const shirtShape = fragment.querySelector(".shirt-shape");
    const meta = fragment.querySelector(".product-meta");
    const title = fragment.querySelector(".product-title");
    const addButton = fragment.querySelector(".add-to-cart");
    const viewButton = fragment.querySelector(".view-product");
    const price = fragment.querySelector(".product-price");
    const primaryPhoto = getPrimaryPhoto(product);

    if (primaryPhoto) {
      image.style.background = `linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.14)), url("${primaryPhoto}") center/cover`;
      shirtShape.style.display = "none";
    } else {
      image.style.background = `linear-gradient(135deg, ${product.colors[0]} 0%, ${product.colors[1]} 100%)`;
      shirtShape.style.display = "";
    }
    meta.textContent = product.debutant ? `${product.confederation} · Debutante` : product.confederation;
    title.textContent = product.name;
    price.textContent = formatPrice(PRICE);
    addButton.dataset.id = product.id;
    viewButton.dataset.id = product.id;

    productsGrid.appendChild(fragment);
  });
}

function buildCartKey(product, size, customNameValue, customNumberValue) {
  return `${product.id}-${size}-${customNameValue || ""}-${customNumberValue || ""}`;
}

function renderCart() {
  cartItems.innerHTML = "";
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!cart.length) {
    cartItems.innerHTML = `<p class="empty-state">Todavia no has anadido camisetas al carrito.</p>`;
    cartSubtotal.textContent = formatPrice(0);
    updateWhatsAppLinks();
    return;
  }

  cart.forEach((item) => {
    const cartItem = document.createElement("article");
    cartItem.className = "cart-item";
    const primaryPhoto = getPrimaryPhoto(item);
    cartItem.innerHTML = `
      <div class="cart-thumb" style="${
        primaryPhoto
          ? `background:linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.14)), url('${primaryPhoto}') center/cover`
          : `background:linear-gradient(135deg, ${item.colors[0]} 0%, ${item.colors[1]} 100%)`
      }"></div>
      <div>
        <h3>${item.name}</h3>
        <p>${item.confederation}</p>
        <p>Talla ${item.size}${item.customName || item.customNumber ? ` · ${item.customName || ""}${item.customName && item.customNumber ? " " : ""}${item.customNumber ? `#${item.customNumber}` : ""}` : ""}</p>
        <p>${formatPrice(PRICE)} cada una</p>
      </div>
      <div class="cart-controls">
        <button class="qty-btn" type="button" data-action="decrease" data-id="${item.cartKey}">-</button>
        <strong>${item.quantity}</strong>
        <button class="qty-btn" type="button" data-action="increase" data-id="${item.cartKey}">+</button>
        <button class="remove-btn" type="button" data-action="remove" data-id="${item.cartKey}">Quitar</button>
      </div>
    `;
    cartItems.appendChild(cartItem);
  });

  const total = cart.reduce((sum, item) => sum + item.quantity * PRICE, 0);
  cartSubtotal.textContent = formatPrice(total);
  updateWhatsAppLinks();
}

function addToCart(product, options = {}) {
  const size = options.size || DEFAULT_SIZE;
  const customNameValue = (options.customName || "").trim().toUpperCase();
  const customNumberValue = (options.customNumber || "").toString().trim();
  const cartKey = buildCartKey(product, size, customNameValue, customNumberValue);

  const existing = cart.find((item) => item.cartKey === cartKey);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
      size,
      customName: customNameValue,
      customNumber: customNumberValue,
      cartKey,
    });
  }

  saveCart();
  renderCart();
}

function updateQuantity(cartKey, action) {
  const item = cart.find((product) => product.cartKey === cartKey);
  if (!item) return;

  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;
  if (action === "remove" || item.quantity <= 0) {
    cart = cart.filter((product) => product.cartKey !== cartKey);
  }

  saveCart();
  renderCart();
}

function renderMainPhoto(entry) {
  if (!entry) return;

  if (entry.type === "image") {
    productMainPhoto.style.background = `linear-gradient(180deg, rgba(0,0,0,0.04), rgba(0,0,0,0.18)), url("${entry.src}") center/cover`;
  } else {
    productMainPhoto.style.background = `linear-gradient(135deg, ${entry.colors[0]} 0%, ${entry.colors[1]} 100%)`;
  }

  productMainLabel.textContent = entry.label;
}

function openProductModal(productId) {
  currentProduct = PRODUCTS.find((item) => item.id === Number(productId));
  if (!currentProduct) return;

  selectedSize = DEFAULT_SIZE;
  customName.value = "";
  customNumber.value = "";

  const gallery = getGallery(currentProduct);
  productModalMeta.textContent = currentProduct.debutant
    ? `${currentProduct.flag} ${currentProduct.confederation} · Debutante`
    : `${currentProduct.flag} ${currentProduct.confederation}`;
  productModalTitle.textContent = currentProduct.name;
  productModalPrice.textContent = formatPrice(PRICE);
  productDescriptionBox.innerHTML = getProductDescription(currentProduct);

  sizeSelector.innerHTML = ["S", "M", "L"]
    .map((size) => `<button class="size-btn ${size === selectedSize ? "active" : ""}" type="button" data-size="${size}">${size}</button>`)
    .join("");

  productThumbs.innerHTML = gallery
    .map((entry, index) => {
      const style = entry.type === "image"
        ? `background:linear-gradient(180deg, rgba(0,0,0,0.03), rgba(0,0,0,0.08)), url('${entry.src}') center/cover`
        : `background:linear-gradient(135deg, ${entry.colors[0]} 0%, ${entry.colors[1]} 100%)`;

      return `<button class="product-thumb ${index === 0 ? "active" : ""}" type="button" data-index="${index}" style="${style}"></button>`;
    })
    .join("");

  renderMainPhoto(gallery[0]);
  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
}

function closeProductDetail() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
}

function buildOrderMessage(customerData) {
  const lines = [
    "Nuevo pedido BestsFut World Cup 2026",
    "",
    `Nombre: ${customerData.name}`,
    `Direccion: ${customerData.address}`,
    `Telefono: ${customerData.phone}`,
    `Email: ${customerData.email}`,
    customerData.notes ? `Notas: ${customerData.notes}` : "",
    "",
    "Productos:",
    ...cart.map((item) => `- ${item.name} x${item.quantity} · Talla ${item.size}${item.customName || item.customNumber ? ` · ${item.customName || ""}${item.customName && item.customNumber ? " " : ""}${item.customNumber ? `#${item.customNumber}` : ""}` : ""} (${formatPrice(PRICE)})`),
    "",
    `Total: ${formatPrice(cart.reduce((sum, item) => sum + item.quantity * PRICE, 0))}`,
  ].filter(Boolean);

  return lines.join("\n");
}

function updateWhatsAppLinks(customerData = null) {
  const message = customerData
    ? buildOrderMessage(customerData)
    : `Hola, quiero confirmar mi pedido de BestsFut World Cup 2026. Total actual: ${cartSubtotal.textContent}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  floatingWhatsApp.href = url;
  whatsAppConfirm.href = url;
  summaryWhatsApp.href = url;
}

function validateForm(formData) {
  if (!cart.length) return "El carrito esta vacio. Anade al menos una camiseta antes de enviar el pedido.";
  if (!formData.name.trim()) return "Introduce tu nombre.";
  if (!formData.address.trim()) return "Introduce tu direccion.";
  if (!formData.phone.trim()) return "Introduce tu telefono.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) return "Introduce un email valido.";
  return "";
}

function renderOrderSummary(customerData) {
  const total = cart.reduce((sum, item) => sum + item.quantity * PRICE, 0);
  const itemsHtml = cart
    .map((item) => `<li>${item.name} x${item.quantity} · Talla ${item.size}${item.customName || item.customNumber ? ` · ${item.customName || ""}${item.customName && item.customNumber ? " " : ""}${item.customNumber ? `#${item.customNumber}` : ""}` : ""} - ${formatPrice(item.quantity * PRICE)}</li>`)
    .join("");

  orderSummaryContent.innerHTML = `
    <div class="summary-block">
      <h3>Cliente</h3>
      <p><strong>Nombre:</strong> ${customerData.name}</p>
      <p><strong>Direccion:</strong> ${customerData.address}</p>
      <p><strong>Telefono:</strong> ${customerData.phone}</p>
      <p><strong>Email:</strong> ${customerData.email}</p>
      ${customerData.notes ? `<p><strong>Notas:</strong> ${customerData.notes}</p>` : ""}
    </div>
    <div class="summary-block">
      <h3>Productos</h3>
      <ul>${itemsHtml}</ul>
      <p><strong>Total:</strong> ${formatPrice(total)}</p>
      <p><strong>Estado:</strong> Pedido simulado correctamente. Listo para confirmar por WhatsApp o email.</p>
    </div>
  `;

  const message = buildOrderMessage(customerData);
  summaryEmail.href = `mailto:pedidos@bestsfut.com?subject=${encodeURIComponent("Pedido BestsFut World Cup 2026")}&body=${encodeURIComponent(message)}`;
  updateWhatsAppLinks(customerData);
}

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

productsGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add-to-cart");
  const viewButton = event.target.closest(".view-product");

  if (addButton) {
    const product = PRODUCTS.find((item) => item.id === Number(addButton.dataset.id));
    if (!product) return;
    animateButton(addButton);
    addToCart(product, { size: DEFAULT_SIZE });
    return;
  }

  if (viewButton) {
    openProductModal(viewButton.dataset.id);
  }
});

productThumbs.addEventListener("click", (event) => {
  const thumb = event.target.closest(".product-thumb");
  if (!thumb || !currentProduct) return;
  const gallery = getGallery(currentProduct);
  productThumbs.querySelectorAll(".product-thumb").forEach((item) => item.classList.remove("active"));
  thumb.classList.add("active");
  renderMainPhoto(gallery[Number(thumb.dataset.index)]);
});

sizeSelector.addEventListener("click", (event) => {
  const button = event.target.closest(".size-btn");
  if (!button) return;
  selectedSize = button.dataset.size;
  sizeSelector.querySelectorAll(".size-btn").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
});

productModalAdd.addEventListener("click", () => {
  if (!currentProduct) return;
  animateButton(productModalAdd);
  addToCart(currentProduct, {
    size: selectedSize,
    customName: customName.value,
    customNumber: customNumber.value,
  });
});

closeProductModal.addEventListener("click", closeProductDetail);
productModalCloseSecondary.addEventListener("click", closeProductDetail);
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) closeProductDetail();
});

cartItems.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  updateQuantity(target.dataset.id, target.dataset.action);
});

clearCartButton.addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

cartToggle.addEventListener("click", () => {
  cartPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = {
    name: document.querySelector("#customerName").value,
    address: document.querySelector("#customerAddress").value,
    phone: document.querySelector("#customerPhone").value,
    email: document.querySelector("#customerEmail").value,
    notes: document.querySelector("#customerNotes").value,
  };

  const validationError = validateForm(formData);
  if (validationError) {
    formStatus.textContent = validationError;
    formStatus.className = "form-status error";
    return;
  }

  formStatus.textContent = "Pedido simulado correctamente. Revisa el resumen y confirma por WhatsApp o email.";
  formStatus.className = "form-status success";

  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify({ customer: formData, cart }));
  renderOrderSummary(formData);
  orderModal.classList.add("open");
  orderModal.setAttribute("aria-hidden", "false");
});

closeOrderModal.addEventListener("click", () => {
  orderModal.classList.remove("open");
  orderModal.setAttribute("aria-hidden", "true");
});

orderModal.addEventListener("click", (event) => {
  if (event.target === orderModal) {
    orderModal.classList.remove("open");
    orderModal.setAttribute("aria-hidden", "true");
  }
});

renderProducts();
renderCart();
updateWhatsAppLinks();

