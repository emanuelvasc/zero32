/* ==========================================================================
   ZERO32 — script.js
   Aplicação independente em JavaScript puro: rotas por hash, catálogo,
   sacola (localStorage), pedidos locais e formulários.
   ========================================================================== */

/* ------------------------------------------------------------------ dados */

const LOGO_URL =
  "https://media.base44.com/images/public/user_6b1705c23a0eefa5e783354e/c3d1967a2f3778d135c2ac3093abf893_image.png";
const STORE_PHOTO_URL =
  "https://media.base44.com/images/public/user_6b1705c23a0eefa5e783354e/1bd85de743f60a397691a0a404d610cd_image.png";
const EDITORIAL_IMAGE =
  "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/cdae9bf54f302d6309310fdf12d06092_generated_83bff45c.png";

const STORE = {
  name: "ZERO32",
  city: "Muriaé",
  state: "MG",
  addressLine: "Rua Dr. Antônio Canedo, 20 — Loja 1",
  district: "Centro",
  cep: "36880-073",
  phone: "(32) 99865-3667",
  whatsapp: "5532998653667",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Doutor+Ant%C3%B4nio+Canedo%2C+20%2C+Centro%2C+Muria%C3%A9+-+MG",
  mapsEmbed:
    "https://www.google.com/maps?q=Rua%20Doutor%20Ant%C3%B4nio%20Canedo%2C%2020%2C%20Centro%2C%20Muria%C3%A9%20-%20MG&z=16&output=embed",
};

const HERO_SLIDES = [
  {
    eyebrow: "Nova coleção",
    title: "Estilo que marca presença.",
    subtitle: "A atitude da rua em cada detalhe.",
    ctaLabel: "Explorar agora",
    href: "#/colecao",
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/f98a0b9f1e6d6a51c9c5bd39df7f58a5_generated_81460ac6.png",
    alt: "Modelo com jaqueta streetwear preta em cenário urbano com grafite",
  },
  {
    eyebrow: "Coleção 32",
    title: "Sua identidade, seu estilo.",
    subtitle: "Descubra as novidades da ZERO32.",
    ctaLabel: "Ver coleção",
    href: "#/colecao?novo=1",
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/cdae9bf54f302d6309310fdf12d06092_generated_83bff45c.png",
    alt: "Editorial de moda urbana com camisetas, moletons e calças",
  },
  {
    eyebrow: "Peças selecionadas",
    title: "Não siga tendências. Crie seu estilo.",
    subtitle: "Peças selecionadas para quem tem personalidade.",
    ctaLabel: "Descobrir produtos",
    href: "#/colecao",
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/94cfffaa7a82739698e78d00ed15d486_generated_7390080e.png",
    alt: "Fotografia streetwear noturna com iluminação ciano",
  },
];

const CATEGORIES = [
  { id: "camisetas", label: "Camisetas" },
  { id: "moletons", label: "Moletons" },
  { id: "calcas", label: "Calças" },
  { id: "bermudas", label: "Bermudas" },
  { id: "bones", label: "Bonés" },
  { id: "jaquetas", label: "Jaquetas" },
];

const PRODUCTS = [
  {
    id: "camiseta-oversized",
    slug: "camiseta-oversized",
    name: "Camiseta Oversized",
    category: "camisetas",
    price: 89.9,
    comparePrice: null,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/806aef8dfb6d11152b55a7a7926d84ea_generated_f59297be.png",
    description:
      "Modelagem oversized com ombro caído e algodão pesado. A base do look streetwear, feita para durar lavagem após lavagem.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto"],
    stock: 14,
    isNew: true,
    isPromo: false,
    featured: true,
  },
  {
    id: "camiseta-estampada",
    slug: "camiseta-estampada",
    name: "Camiseta Estampada",
    category: "camisetas",
    price: 99.9,
    comparePrice: 119.9,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/693d2c66712a40d03074b021a130213d_generated_c9119d48.png",
    description:
      "Estampa autoral em silk de alta cobertura. Peça de tiragem curta, pensada para quem não quer passar despercebido.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto"],
    stock: 8,
    isNew: true,
    isPromo: true,
    featured: false,
  },
  {
    id: "moletom-street",
    slug: "moletom-street",
    name: "Moletom Street",
    category: "moletons",
    price: 149.9,
    comparePrice: null,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/2557455c1e316dd86c48da3b59f2e496_generated_5ac65b75.png",
    description:
      "Moletom com capuz em moletinho flanelado, caimento reto e capuz duplo. Aquece sem pesar, do treino ao rolê.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Cinza"],
    stock: 11,
    isNew: false,
    isPromo: false,
    featured: true,
  },
  {
    id: "calca-cargo",
    slug: "calca-cargo",
    name: "Calça Cargo",
    category: "calcas",
    price: 179.9,
    comparePrice: null,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/0954569e58d2eaaa3487b88aed71fe58_generated_c10f489e.png",
    description:
      "Sarja resistente com bolsos laterais e ajuste no tornozelo. Estrutura de verdade para acompanhar o dia inteiro na rua.",
    sizes: ["38", "40", "42", "44"],
    colors: ["Preto"],
    stock: 6,
    isNew: false,
    isPromo: false,
    featured: true,
  },
  {
    id: "bermuda-urbana",
    slug: "bermuda-urbana",
    name: "Bermuda Urbana",
    category: "bermudas",
    price: 89.9,
    comparePrice: null,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/ae6c5b9face900d729fa0a89bdd036da_generated_a3294783.png",
    description:
      "Bermuda com elástico e cordão, comprimento na altura do joelho. Conforto para os dias quentes de Muriaé.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto"],
    stock: 9,
    isNew: false,
    isPromo: false,
    featured: false,
  },
  {
    id: "bone-street",
    slug: "bone-street",
    name: "Boné Street",
    category: "bones",
    price: 69.9,
    comparePrice: null,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/1d4ff15309be1ae3d282652587163c9d_generated_a0fd3dac.png",
    description:
      "Boné de aba curva com bordado discreto e fecho ajustável. O detalhe que fecha qualquer produção.",
    sizes: ["Único"],
    colors: ["Preto"],
    stock: 3,
    isNew: true,
    isPromo: false,
    featured: false,
  },
  {
    id: "camiseta-premium",
    slug: "camiseta-premium",
    name: "Camiseta Premium",
    category: "camisetas",
    price: 79.9,
    comparePrice: null,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/a55ac7095a4be26799a0976ea43c70c7_generated_e43904a4.png",
    description:
      "Algodão penteado com toque macio e estampa em preto sobre branco. Básica só no nome.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Branco"],
    stock: 12,
    isNew: false,
    isPromo: false,
    featured: true,
  },
  {
    id: "jaqueta-urbana",
    slug: "jaqueta-urbana",
    name: "Jaqueta Urbana",
    category: "jaquetas",
    price: 259.9,
    comparePrice: 299.9,
    image:
      "https://media.base44.com/images/public/6b203f3e9dad1ccfc27c18c9/b655de5d9cd3d7795da1040e9b614f4b_generated_3f8822d1.png",
    description:
      "Jaqueta em tecido técnico com forro leve e detalhes refletivos. Peça de destaque para as noites na cidade.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto"],
    stock: 4,
    isNew: true,
    isPromo: true,
    featured: false,
  },
];

const STATUS_LABEL = {
  aguardando_confirmacao: "Aguardando confirmação",
  confirmado: "Confirmado",
  em_preparacao: "Em preparação",
  disponivel_retirada: "Disponível para retirada",
  enviado: "Enviado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

const PAYMENT_LABEL = {
  pix: "Pix",
  cartao_credito: "Cartão de crédito",
  cartao_debito: "Cartão de débito",
  dinheiro: "Dinheiro na retirada",
};

const DELIVERY_LABEL = { retirada: "Retirada na loja", entrega: "Entrega" };

/* ------------------------------------------------------------------ utils */

const CART_KEY = "zero32:cart";
const FAV_KEY = "zero32:fav";
const ORDER_KEY = "zero32:orders";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const brl = (value) =>
  Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
const categoryLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || id;
const lineKey = (item) => item.id + "|" + (item.size || "") + "|" + (item.color || "");

function stockLabel(stock) {
  if (stock <= 0) return "Esgotado";
  if (stock <= 4) return "Últimas unidades";
  return "Em estoque";
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : fallback;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (err) {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    /* armazenamento indisponível */
  }
}

function esc(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Sao_Paulo",
    });
  } catch (err) {
    return "";
  }
}

function whatsappLink(message) {
  return "https://wa.me/" + STORE.whatsapp + "?text=" + encodeURIComponent(message);
}

/* ------------------------------------------------------------------ estado */

let cart = read(CART_KEY, []);
let favorites = read(FAV_KEY, []);
let orders = read(ORDER_KEY, []);

const ui = {
  heroIndex: 0,
  heroTimer: null,
  cardSize: {},
  catalog: { cat: "todas", q: "", sort: "relevancia", novo: false, promo: false },
  product: { slug: null, size: "", color: "", qty: 1 },
};

/* ------------------------------------------------------------------ toasts */

function toast(message, type) {
  const stack = $("#toastStack");
  if (!stack) return;
  const node = document.createElement("div");
  node.className = "toast" + (type === "error" ? " error" : "");
  node.textContent = message;
  stack.appendChild(node);
  window.setTimeout(() => {
    node.classList.add("leaving");
    window.setTimeout(() => node.remove(), 260);
  }, 3200);
}

/* ------------------------------------------------------------------ sacola */

function cartCount() {
  return cart.reduce((total, item) => total + item.qty, 0);
}

function cartSubtotal() {
  return cart.reduce((total, item) => total + item.price * item.qty, 0);
}

function persistCart() {
  save(CART_KEY, cart);
  syncBadge();
}

function syncBadge() {
  const badge = $("#cartCount");
  if (badge) badge.textContent = String(cartCount());
}

function addToCart(product, size, color, qty) {
  if (!product) return;
  if (product.stock <= 0) {
    toast("Essa peça está esgotada.", "error");
    return;
  }
  if (!size) {
    toast("Selecione um tamanho primeiro.", "error");
    return;
  }
  const chosenColor = color || product.colors[0] || "";
  const line = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.image,
    size: size,
    color: chosenColor,
    qty: Math.max(1, Math.min(Number(qty) || 1, 20)),
  };
  const key = lineKey(line);
  const existing = cart.find((item) => lineKey(item) === key);
  if (existing) {
    existing.qty = Math.min(existing.qty + line.qty, 20);
  } else {
    cart.push(line);
  }
  persistCart();
  toast(product.name + " foi para a sacola.");
}

function setLineQty(key, qty) {
  const safe = Math.max(1, Math.min(Number(qty) || 1, 20));
  cart = cart.map((item) => (lineKey(item) === key ? Object.assign({}, item, { qty: safe }) : item));
  persistCart();
  renderCart();
}

function removeLine(key) {
  cart = cart.filter((item) => lineKey(item) !== key);
  persistCart();
  renderCart();
}

/* -------------------------------------------------------------- favoritos */

function isFavorite(id) {
  return favorites.indexOf(id) !== -1;
}

function toggleFavorite(id) {
  if (isFavorite(id)) {
    favorites = favorites.filter((item) => item !== id);
  } else {
    favorites = favorites.concat(id);
  }
  save(FAV_KEY, favorites);
}

/* ------------------------------------------------------------------ cards */

function productCard(product) {
  const size = ui.cardSize[product.id] || "";
  const old = product.comparePrice
    ? '<span class="card-old">' + brl(product.comparePrice) + "</span>"
    : "";
  const badges = [];
  if (product.isNew) badges.push('<span class="badge cyan">Novo</span>');
  if (product.isPromo) badges.push('<span class="badge promo">Promo</span>');
  if (product.stock <= 0) badges.push('<span class="badge">Esgotado</span>');

  const sizes = product.sizes
    .map(
      (s) =>
        '<button type="button" class="size-btn' +
        (s === size ? " is-selected" : "") +
        '" data-size="' +
        esc(s) +
        '" data-product="' +
        esc(product.id) +
        '">' +
        esc(s) +
        "</button>"
    )
    .join("");

  return (
    '<article class="product-card">' +
    '<a class="card-media" href="#/produto/' +
    esc(product.slug) +
    '" aria-label="' +
    esc(product.name) +
    '">' +
    '<img src="' +
    esc(product.image) +
    '" alt="' +
    esc(product.name) +
    '" loading="lazy">' +
    '<span class="card-badges">' +
    badges.join("") +
    "</span></a>" +
    '<button type="button" class="fav-btn' +
    (isFavorite(product.id) ? " is-fav" : "") +
    '" data-fav="' +
    esc(product.id) +
    '" aria-label="Favoritar ' +
    esc(product.name) +
    '">' +
    heartIcon() +
    "</button>" +
    '<div class="card-body">' +
    '<span class="card-cat">' +
    esc(categoryLabel(product.category)) +
    "</span>" +
    '<h3 class="card-name"><a href="#/produto/' +
    esc(product.slug) +
    '">' +
    esc(product.name) +
    "</a></h3>" +
    '<div class="card-prices"><span class="card-price">' +
    brl(product.price) +
    "</span>" +
    old +
    "</div>" +
    '<span class="card-stock' +
    (product.stock <= 4 ? " low" : "") +
    '">' +
    esc(stockLabel(product.stock)) +
    "</span>" +
    '<div class="card-sizes">' +
    sizes +
    "</div>" +
    '<button type="button" class="card-add" data-add="' +
    esc(product.id) +
    '"' +
    (product.stock <= 0 ? " disabled" : "") +
    ">" +
    (product.stock <= 0 ? "Esgotado" : "Adicionar à sacola") +
    "</button>" +
    "</div>" +
    "</article>"
  );
}

function heartIcon() {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
    '<path d="M12 20s-7-4.35-7-9.5A3.9 3.9 0 0 1 12 7a3.9 3.9 0 0 1 7 3.5c0 5.15-7 9.5-7 9.5Z"/></svg>'
  );
}

function arrowIcon() {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
    '<path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  );
}

/* ------------------------------------------------------------------ início */

function renderHero() {
  const slides = $("#heroSlides");
  const dots = $("#heroDots");
  if (!slides) return;

  slides.innerHTML = HERO_SLIDES.map((slide, index) => {
    return (
      '<div class="hero-slide' +
      (index === 0 ? " is-active" : "") +
      '">' +
      '<img src="' +
      esc(slide.image) +
      '" alt="' +
      esc(slide.alt) +
      '"' +
      (index === 0 ? "" : ' loading="lazy"') +
      ">" +
      "</div>"
    );
  }).join("");

  const content = document.createElement("div");
  content.className = "hero-content";
  content.id = "heroContent";
  slides.appendChild(content);

  dots.innerHTML = HERO_SLIDES.map(
    (slide, index) =>
      '<button type="button" class="hero-dot' +
      (index === 0 ? " is-active" : "") +
      '" data-slide="' +
      index +
      '" aria-label="Ir para o slide ' +
      (index + 1) +
      '"></button>'
  ).join("");

  paintHeroContent(0);
  startHeroAutoplay();
}

function paintHeroContent(index) {
  const slide = HERO_SLIDES[index];
  const content = $("#heroContent");
  if (!slide || !content) return;
  content.innerHTML =
    '<p class="eyebrow">' +
    esc(slide.eyebrow) +
    "</p>" +
    '<h1 class="hero-title">' +
    esc(slide.title) +
    "</h1>" +
    '<p class="hero-sub">' +
    esc(slide.subtitle) +
    "</p>" +
    '<a class="btn-cyan" href="' +
    esc(slide.href) +
    '">' +
    esc(slide.ctaLabel) +
    "</a>";
}

function goToSlide(index) {
  const total = HERO_SLIDES.length;
  ui.heroIndex = (index + total) % total;
  $$(".hero-slide").forEach((node, i) => node.classList.toggle("is-active", i === ui.heroIndex));
  $$(".hero-dot").forEach((node, i) => node.classList.toggle("is-active", i === ui.heroIndex));
  paintHeroContent(ui.heroIndex);
}

function startHeroAutoplay() {
  window.clearInterval(ui.heroTimer);
  ui.heroTimer = window.setInterval(() => goToSlide(ui.heroIndex + 1), 6500);
}

function renderMarquee() {
  const track = $("#marqueeTrack");
  if (!track) return;
  const words = ["ZERO32", "Muriaé — MG", "Streetwear", "Coleção 32", "Atitude na rua"];
  let html = "";
  for (let i = 0; i < 4; i += 1) {
    html += words.map((word) => "<span>" + esc(word) + "</span>").join("");
  }
  track.innerHTML = html;
}

function renderHome() {
  const featured = $("#featuredGrid");
  if (featured) {
    featured.innerHTML = PRODUCTS.filter((p) => p.featured)
      .slice(0, 4)
      .map(productCard)
      .join("");
  }

  const categories = $("#categoryGrid");
  if (categories) {
    categories.innerHTML = CATEGORIES.map(
      (cat) =>
        '<a class="category-card" href="#/colecao?cat=' +
        esc(cat.id) +
        '"><span>' +
        esc(cat.label) +
        "</span>" +
        arrowIcon() +
        "</a>"
    ).join("");
  }
}

/* ---------------------------------------------------------------- catálogo */

function syncCatalogUrl() {
  const c = ui.catalog;
  const params = new URLSearchParams();
  if (c.cat && c.cat !== "todas") params.set("cat", c.cat);
  if (c.novo) params.set("novo", "1");
  if (c.promo) params.set("promo", "1");
  if (c.q) params.set("q", c.q);
  if (c.sort && c.sort !== "relevancia") params.set("sort", c.sort);
  const query = params.toString();
  history.replaceState(null, "", "#/colecao" + (query ? "?" + query : ""));
}

function filteredProducts() {
  const c = ui.catalog;
  const term = c.q.trim().toLowerCase();
  let list = PRODUCTS.filter((product) => {
    if (c.cat !== "todas" && product.category !== c.cat) return false;
    if (c.novo && !product.isNew) return false;
    if (c.promo && !product.isPromo) return false;
    if (term) {
      const haystack = (product.name + " " + categoryLabel(product.category) + " " + product.description).toLowerCase();
      if (haystack.indexOf(term) === -1) return false;
    }
    return true;
  });

  if (c.sort === "menor") list = list.slice().sort((a, b) => a.price - b.price);
  if (c.sort === "maior") list = list.slice().sort((a, b) => b.price - a.price);
  if (c.sort === "novidades") list = list.slice().sort((a, b) => Number(b.isNew) - Number(a.isNew));
  return list;
}

function renderCatalog() {
  const chips = $("#categoryChips");
  if (chips) {
    const items = [{ id: "todas", label: "Todas" }].concat(CATEGORIES);
    chips.innerHTML = items
      .map(
        (cat) =>
          '<button type="button" class="chip' +
          (ui.catalog.cat === cat.id ? " is-active" : "") +
          '" data-cat="' +
          esc(cat.id) +
          '">' +
          esc(cat.label) +
          "</button>"
      )
      .join("");
  }

  const grid = $("#catalogGrid");
  const list = filteredProducts();
  if (grid) {
    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : '<div class="empty">Nenhuma peça encontrada com esses filtros.<br><button class="link-cyan" id="emptyReset" type="button">Ver todas as peças</button></div>';
  }

  const counter = $("#catalogCount");
  if (counter) counter.textContent = list.length + (list.length === 1 ? " peça" : " peças");

  const sort = $("#sortSelect");
  if (sort) sort.value = ui.catalog.sort;
  const onlyNew = $("#onlyNew");
  if (onlyNew) onlyNew.checked = ui.catalog.novo;
  const onlyPromo = $("#onlyPromo");
  if (onlyPromo) onlyPromo.checked = ui.catalog.promo;

  const reset = $("#emptyReset");
  if (reset) {
    reset.addEventListener("click", () => {
      ui.catalog = { cat: "todas", q: "", sort: "relevancia", novo: false, promo: false };
      syncCatalogUrl();
      renderCatalog();
    });
  }
}

/* ----------------------------------------------------------------- produto */

function renderProduct(slug) {
  const root = $("#produtoRoot");
  const product = productBySlug(slug);
  if (!root) return;

  if (!product) {
    root.innerHTML =
      '<div class="page-head"><h1 class="display">Peça não encontrada</h1><p class="muted">Talvez ela tenha saído do catálogo.</p><a class="btn-cyan" href="#/colecao">Ver a coleção</a></div>';
    return;
  }

  if (ui.product.slug !== slug) {
    ui.product = { slug: slug, size: "", color: product.colors[0] || "", qty: 1 };
  }

  const old = product.comparePrice
    ? '<span class="pd-old">' + brl(product.comparePrice) + "</span>"
    : "";
  const sizes = product.sizes
    .map(
      (size) =>
        '<button type="button" class="size-btn' +
        (size === ui.product.size ? " is-selected" : "") +
        '" data-pd-size="' +
        esc(size) +
        '">' +
        esc(size) +
        "</button>"
    )
    .join("");
  const colors = product.colors
    .map(
      (color) =>
        '<button type="button" class="color-btn' +
        (color === ui.product.color ? " is-selected" : "") +
        '" data-pd-color="' +
        esc(color) +
        '">' +
        esc(color) +
        "</button>"
    )
    .join("");

  root.innerHTML =
    '<div class="product-detail">' +
    '<div class="pd-media"><img src="' +
    esc(product.image) +
    '" alt="' +
    esc(product.name) +
    '"></div>' +
    "<div>" +
    '<p class="pd-crumb"><a href="#/colecao">Coleção</a> / ' +
    esc(categoryLabel(product.category)) +
    "</p>" +
    '<h1 class="pd-title">' +
    esc(product.name) +
    "</h1>" +
    '<div class="pd-prices"><span class="pd-price">' +
    brl(product.price) +
    "</span>" +
    old +
    "</div>" +
    '<p class="pd-installments">Em até 3x de ' +
    brl(product.price / 3) +
    " sem juros no cartão</p>" +
    '<p class="pd-desc">' +
    esc(product.description) +
    "</p>" +
    '<div class="option-block"><div class="option-label"><span>Tamanho</span><span class="value">' +
    (ui.product.size ? esc(ui.product.size) : "Selecione") +
    "</span></div>" +
    '<div class="size-options">' +
    sizes +
    "</div></div>" +
    '<div class="option-block"><div class="option-label"><span>Cor</span><span class="value">' +
    esc(ui.product.color || "—") +
    "</span></div>" +
    '<div class="color-options">' +
    colors +
    "</div></div>" +
    '<div class="option-block"><div class="option-label"><span>Quantidade</span></div>' +
    '<div class="qty-row"><div class="qty"><button type="button" data-pd-qty="-1" aria-label="Diminuir">−</button><span>' +
    ui.product.qty +
    '</span><button type="button" data-pd-qty="1" aria-label="Aumentar">+</button></div>' +
    '<span class="card-stock">' +
    esc(stockLabel(product.stock)) +
    "</span></div></div>" +
    '<div class="pd-actions"><button type="button" class="btn-cyan" id="pdAdd"' +
    (product.stock <= 0 ? " disabled" : "") +
    ">" +
    (product.stock <= 0 ? "Esgotado" : "Adicionar à sacola") +
    "</button></div>" +
    '<div class="pd-note"><div>' +
    pinIcon() +
    " Retirada na loja em Muriaé</div><div>" +
    chatIcon() +
    " Dúvida de tamanho no WhatsApp</div></div>" +
    "</div></div>";
}

function pinIcon() {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
    '<path d="M12 21s7-6.2 7-11a7 7 0 0 1-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  );
}

function chatIcon() {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
    '<path d="M21 12a8 8 0 0 1-8 8H7l-4 3 1.2-4.4A8 8 0 1 1 21 12Z"/></svg>'
  );
}

/* ---------------------------------------------------------------- carrinho */

function emptyState(title, text, cta) {
  return (
    '<div class="empty"><h2 class="display sm" style="margin-bottom:12px">' +
    esc(title) +
    "</h2><p class=\"muted\">" +
    esc(text) +
    '</p><a class="btn-cyan" href="' +
    esc(cta.href) +
    '">' +
    esc(cta.label) +
    "</a></div>"
  );
}

function renderCart() {
  const root = $("#carrinhoRoot");
  if (!root) return;

  if (!cart.length) {
    root.innerHTML =
      '<div class="cart-layout"><div>' +
      emptyState("Sua sacola está vazia", "Adicione peças na coleção para finalizar um pedido.", {
        href: "#/colecao",
        label: "Ver coleção",
      }) +
      "</div></div>";
    return;
  }

  const lines = cart
    .map((item) => {
      const key = lineKey(item);
      return (
        '<div class="cart-line">' +
        '<img src="' +
        esc(item.image) +
        '" alt="' +
        esc(item.name) +
        '">' +
        "<div>" +
        "<h3>" +
        esc(item.name) +
        "</h3>" +
        '<p class="cl-meta">Tam. ' +
        esc(item.size || "—") +
        " · " +
        esc(item.color || "—") +
        "</p>" +
        '<div class="qty"><button type="button" data-line-minus="' +
        esc(key) +
        '" aria-label="Diminuir">−</button><span>' +
        item.qty +
        '</span><button type="button" data-line-plus="' +
        esc(key) +
        '" aria-label="Aumentar">+</button></div>' +
        "</div>" +
        '<div class="cl-right"><span class="cl-price">' +
        brl(item.price * item.qty) +
        "</span>" +
        '<button type="button" class="cl-remove" data-line-remove="' +
        esc(key) +
        '">Remover</button></div>' +
        "</div>"
      );
    })
    .join("");

  root.innerHTML =
    '<div class="cart-layout"><div>' +
    lines +
    '<a class="link-cyan" href="#/colecao" style="display:inline-block;margin-top:22px">Continuar comprando</a>' +
    "</div>" +
    '<aside class="summary"><h2>Resumo</h2>' +
    '<div class="sum-row"><span>Subtotal</span><span>' +
    brl(cartSubtotal()) +
    "</span></div>" +
    '<div class="sum-row"><span>Frete</span><span>A combinar</span></div>' +
    '<div class="sum-row total"><span>Total</span><span>' +
    brl(cartSubtotal()) +
    "</span></div>" +
    '<a class="btn-cyan" href="#/finalizar">Finalizar pedido</a>' +
    '<p class="hint">Retirada na loja ou entrega combinada pelo WhatsApp.</p>' +
    "</aside></div>";
}

/* ---------------------------------------------------------------- checkout */

function renderCheckout() {
  const root = $("#finalizarRoot");
  if (!root) return;

  if (!cart.length) {
    root.innerHTML =
      '<div class="checkout-grid"><div>' +
      emptyState("Sua sacola está vazia", "Adicione peças na coleção para finalizar um pedido.", {
        href: "#/colecao",
        label: "Ver coleção",
      }) +
      "</div></div>";
    return;
  }

  root.innerHTML =
    '<div class="checkout-grid">' +
    '<form id="checkoutForm" novalidate>' +
    '<div class="form-block"><h2>Seus dados</h2>' +
    '<label class="field"><span>Nome completo</span><input class="input" id="coName" required maxlength="90" autocomplete="name"></label>' +
    '<div class="field-row">' +
    '<label class="field"><span>WhatsApp</span><input class="input" id="coPhone" required maxlength="20" placeholder="(32) 99999-9999" autocomplete="tel"></label>' +
    '<label class="field"><span>E-mail (opcional)</span><input class="input" id="coEmail" type="email" maxlength="90" autocomplete="email"></label>' +
    "</div></div>" +
    '<div class="form-block"><h2>Entrega</h2>' +
    '<div class="radio-list">' +
    '<label class="radio-option is-checked"><input type="radio" name="delivery" value="retirada" checked><span><strong>Retirada na loja</strong><small>' +
    esc(STORE.addressLine) +
    ", " +
    esc(STORE.district) +
    "</small></span></label>" +
    '<label class="radio-option"><input type="radio" name="delivery" value="entrega"><span><strong>Entrega</strong><small>Combinamos o frete e o prazo pelo WhatsApp.</small></span></label>' +
    "</div>" +
    '<label class="field" id="coAddressField" style="margin-top:16px;display:none"><span>Endereço para entrega</span><textarea class="input" id="coAddress" rows="2" maxlength="200" placeholder="Rua, número, bairro, cidade"></textarea></label>' +
    "</div>" +
    '<div class="form-block"><h2>Pagamento</h2>' +
    '<div class="radio-list">' +
    '<label class="radio-option is-checked"><input type="radio" name="payment" value="pix" checked><span><strong>Pix</strong><small>Chave enviada pelo WhatsApp após a confirmação.</small></span></label>' +
    '<label class="radio-option"><input type="radio" name="payment" value="cartao_credito"><span><strong>Cartão de crédito</strong><small>Pago na loja ou por link.</small></span></label>' +
    '<label class="radio-option"><input type="radio" name="payment" value="cartao_debito"><span><strong>Cartão de débito</strong><small>Pago na loja.</small></span></label>' +
    '<label class="radio-option"><input type="radio" name="payment" value="dinheiro"><span><strong>Dinheiro</strong><small>Na retirada.</small></span></label>' +
    "</div>" +
    '<label class="field" style="margin-top:16px"><span>Observações (opcional)</span><textarea class="input" id="coNotes" rows="2" maxlength="300" placeholder="Ex.: retiro no sábado pela manhã"></textarea></label>' +
    "</div>" +
    '<button class="btn-cyan" type="submit" style="width:100%;margin-top:18px">Confirmar pedido</button>' +
    "</form>" +
    '<aside class="summary"><h2>Seu pedido</h2>' +
    cart
      .map(
        (item) =>
          '<div class="sum-row"><span>' +
          item.qty +
          "× " +
          esc(item.name) +
          " (" +
          esc(item.size || "—") +
          ")</span><span>" +
          brl(item.price * item.qty) +
          "</span></div>"
      )
      .join("") +
    '<div class="sum-row total"><span>Total</span><span>' +
    brl(cartSubtotal()) +
    "</span></div>" +
    '<p class="hint">Nenhuma cobrança é feita neste site. O pagamento é combinado com a loja.</p>' +
    "</aside></div>";

  const form = $("#checkoutForm");
  const addressField = $("#coAddressField");
  $$('input[name="delivery"]', form).forEach((input) => {
    input.addEventListener("change", () => {
      $$(".radio-option", form).forEach((option) => {
        const radio = option.querySelector('input[type="radio"]');
        option.classList.toggle("is-checked", radio.checked);
      });
      addressField.style.display = input.value === "entrega" && input.checked ? "block" : "none";
    });
  });
  $$('input[name="payment"]', form).forEach((input) => {
    input.addEventListener("change", () => {
      $$(".radio-option", form).forEach((option) => {
        const radio = option.querySelector('input[type="radio"]');
        option.classList.toggle("is-checked", radio.checked);
      });
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#coName").value.trim();
    const phone = $("#coPhone").value.trim();
    const email = $("#coEmail").value.trim();
    const delivery = form.querySelector('input[name="delivery"]:checked').value;
    const payment = form.querySelector('input[name="payment"]:checked').value;
    const address = $("#coAddress").value.trim();
    const notes = $("#coNotes").value.trim();

    const existingError = $(".form-error", form);
    if (existingError) existingError.remove();

    let error = "";
    if (name.length < 3) error = "Informe seu nome completo.";
    else if (phone.replace(/\D/g, "").length < 10) error = "Informe um WhatsApp válido com DDD.";
    else if (delivery === "entrega" && address.length < 8) error = "Informe o endereço para entrega.";

    if (error) {
      const box = document.createElement("p");
      box.className = "form-error";
      box.textContent = error;
      form.insertBefore(box, form.firstChild);
      return;
    }

    const order = {
      id: "ord_" + Date.now(),
      order_number: "Z32-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      created_date: new Date().toISOString(),
      customer_name: name,
      customer_phone: phone,
      customer_email: email,
      delivery_method: delivery,
      payment_method: payment,
      address: address,
      notes: notes,
      items: cart.map((item) => ({
        product_id: item.id,
        name: item.name,
        size: item.size,
        color: item.color,
        qty: item.qty,
        price: item.price,
        image: item.image,
      })),
      subtotal: cartSubtotal(),
      shipping_fee: 0,
      total: cartSubtotal(),
      status: "aguardando_confirmacao",
    };

    orders = [order].concat(orders);
    save(ORDER_KEY, orders);
    cart = [];
    persistCart();

    root.innerHTML =
      '<div class="checkout-grid"><div class="form-block" style="max-width:640px">' +
      '<p class="eyebrow">Pedido registrado</p>' +
      '<h2 class="display sm" style="margin-bottom:12px">Pedido ' +
      esc(order.order_number) +
      "</h2>" +
      '<p class="muted">Recebemos seus dados. O status inicial é <strong>' +
      esc(STATUS_LABEL[order.status]) +
      "</strong>. Envie o resumo pelo WhatsApp para a loja confirmar estoque, frete e pagamento.</p>" +
      '<div class="pd-actions" style="margin-top:20px">' +
      '<a class="btn-cyan" href="' +
      esc(whatsappLink(orderMessage(order))) +
      '" target="_blank" rel="noreferrer">Enviar pedido no WhatsApp</a>' +
      '<a class="btn-outline" href="#/pedidos">Ver meus pedidos</a>' +
      "</div></div></div>";

    toast("Pedido " + order.order_number + " registrado.");
  });
}

function orderMessage(order) {
  const lines = order.items.map(
    (item) => "• " + item.qty + "x " + item.name + " (" + item.size + "/" + item.color + ")"
  );
  return (
    "Olá! Acabei de fazer o pedido " +
    order.order_number +
    " no site da ZERO32.\n\n" +
    lines.join("\n") +
    "\n\nTotal: " +
    brl(order.total) +
    "\nEntrega: " +
    DELIVERY_LABEL[order.delivery_method] +
    "\nPagamento: " +
    PAYMENT_LABEL[order.payment_method] +
    "\nNome: " +
    order.customer_name +
    "\nWhatsApp: " +
    order.customer_phone +
    (order.address ? "\nEndereço: " + order.address : "") +
    (order.notes ? "\nObs.: " + order.notes : "")
  );
}

/* ------------------------------------------------------------------ pedidos */

function renderOrders() {
  const root = $("#pedidosRoot");
  if (!root) return;

  if (!orders.length) {
    root.innerHTML = emptyState(
      "Nenhum pedido ainda",
      "Quando você finalizar um pedido, ele aparece aqui com número e status.",
      { href: "#/colecao", label: "Ver coleção" }
    );
    return;
  }

  root.innerHTML = orders
    .map((order) => {
      const items = order.items
        .map(
          (item) =>
            '<div class="order-item"><img src="' +
            esc(item.image) +
            '" alt="' +
            esc(item.name) +
            '"><div><strong>' +
            esc(item.name) +
            '</strong><div class="oi-meta">' +
            item.qty +
            "× · Tam. " +
            esc(item.size || "—") +
            " · " +
            esc(item.color || "—") +
            '</div></div><span class="cl-price">' +
            brl(item.price * item.qty) +
            "</span></div>"
        )
        .join("");

      return (
        '<article class="order-card">' +
        '<div class="order-head">' +
        '<div><div class="order-num">Pedido ' +
        esc(order.order_number) +
        '</div><div class="order-date">' +
        esc(formatDate(order.created_date)) +
        "</div></div>" +
        '<span class="status-chip">' +
        esc(STATUS_LABEL[order.status] || order.status) +
        "</span></div>" +
        '<div class="order-body">' +
        items +
        '<div class="order-foot">' +
        "<span>" +
        esc(DELIVERY_LABEL[order.delivery_method] || "") +
        " · " +
        esc(PAYMENT_LABEL[order.payment_method] || "") +
        "</span>" +
        '<span class="order-total">' +
        brl(order.total) +
        "</span></div>" +
        '<div class="pd-actions" style="margin-top:16px"><a class="btn-outline sm" href="' +
        esc(whatsappLink(orderMessage(order))) +
        '" target="_blank" rel="noreferrer">Acompanhar no WhatsApp</a></div>' +
        "</div></article>"
      );
    })
    .join("");
}

/* ------------------------------------------------------------------ rotas */

function parseRoute() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const parts = raw.split("?");
  return { path: parts[0] || "/", params: new URLSearchParams(parts[1] || "") };
}

function setActivePage(name) {
  $$(".page").forEach((page) => page.classList.toggle("is-active", page.dataset.page === name));
}

function setActiveNav(route) {
  const { path, params } = route;
  let key = "home";
  if (path.indexOf("/colecao") === 0) key = params.get("novo") === "1" ? "novidades" : "colecao";
  else if (path.indexOf("/sobre") === 0) key = "sobre";
  else if (path.indexOf("/contato") === 0) key = "contato";
  else if (path.indexOf("/pedidos") === 0) key = "pedidos";
  else if (path.indexOf("/carrinho") === 0) key = "carrinho";
  else if (path.indexOf("/finalizar") === 0) key = "finalizar";

  $$("[data-nav]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === key);
  });
}

const TITLES = {
  home: "ZERO32 — Streetwear em Muriaé",
  colecao: "Coleção — ZERO32",
  produto: "Produto — ZERO32",
  carrinho: "Sacola — ZERO32",
  finalizar: "Finalizar pedido — ZERO32",
  pedidos: "Meus pedidos — ZERO32",
  sobre: "Sobre a ZERO32",
  contato: "Contato — ZERO32",
};

function route() {
  const parsed = parseRoute();
  const segments = parsed.path.split("/").filter(Boolean);
  let page = "home";

  if (segments[0] === "produto" && segments[1]) page = "produto";
  else if (["colecao", "carrinho", "finalizar", "pedidos", "sobre", "contato"].indexOf(segments[0]) !== -1) {
    page = segments[0];
  }

  setActivePage(page);
  setActiveNav(parsed);
  document.title = TITLES[page] || TITLES.home;
  closeOverlays();

  if (page === "home") renderHome();
  if (page === "colecao") {
    const c = ui.catalog;
    c.cat = parsed.params.get("cat") || "todas";
    c.q = parsed.params.get("q") || "";
    c.sort = parsed.params.get("sort") || "relevancia";
    c.novo = parsed.params.get("novo") === "1";
    c.promo = parsed.params.get("promo") === "1";
    renderCatalog();
  }
  if (page === "produto") renderProduct(segments[1]);
  if (page === "carrinho") renderCart();
  if (page === "finalizar") renderCheckout();
  if (page === "pedidos") renderOrders();

  window.scrollTo({ top: 0, behavior: "auto" });
}

/* ------------------------------------------------------------------ overlay */

function closeOverlays() {
  const panel = $("#searchPanel");
  if (panel) panel.hidden = true;
  const menu = $("#mobileMenu");
  if (menu) menu.hidden = true;
  const menuBtn = $("#menuToggle");
  if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  const searchBtn = $("#searchToggle");
  if (searchBtn) searchBtn.setAttribute("aria-expanded", "false");
}

/* -------------------------------------------------------------------- busca */

function renderSearchResults(term) {
  const box = $("#searchResults");
  if (!box) return;
  const query = term.trim().toLowerCase();
  if (!query) {
    box.innerHTML = "";
    return;
  }
  const results = PRODUCTS.filter((product) => {
    return (product.name + " " + categoryLabel(product.category)).toLowerCase().indexOf(query) !== -1;
  }).slice(0, 5);

  box.innerHTML = results.length
    ? results
        .map(
          (product) =>
            '<a class="search-result" href="#/produto/' +
            esc(product.slug) +
            '"><img src="' +
            esc(product.image) +
            '" alt="' +
            esc(product.name) +
            '"><span><span class="sr-name">' +
            esc(product.name) +
            '</span><br><span class="sr-price">' +
            brl(product.price) +
            "</span></span></a>"
        )
        .join("")
    : '<p class="muted small">Nada encontrado para "' + esc(term) + '".</p>';
}

/* ------------------------------------------------------------------ contato */

function fillStoreInfo() {
  const addressFull =
    STORE.addressLine +
    " · " +
    STORE.district +
    ", " +
    STORE.city +
    " — " +
    STORE.state +
    " · CEP " +
    STORE.cep;

  const setText = (selector, value) => {
    const node = $(selector);
    if (node) node.textContent = value;
  };

  setText("#visitAddress", addressFull);
  setText("#contactAddress", addressFull);
  setText("#footerAddress", addressFull + "\nAtendimento de segunda a sábado");

  const whatsHref = whatsappLink("Olá! Vim pelo site da ZERO32 e quero saber mais sobre as peças.");
  ["#visitWhats", "#aboutWhats", "#footerWhats", "#mobileWhats"].forEach((selector) => {
    const node = $(selector);
    if (node) node.href = whatsHref;
  });

  ["#visitMaps", "#contactMaps"].forEach((selector) => {
    const node = $(selector);
    if (node) node.href = STORE.mapsUrl;
  });

  const phoneLink = $("#contactPhone");
  if (phoneLink) {
    phoneLink.href = "tel:+" + STORE.whatsapp;
    phoneLink.textContent = STORE.phone;
  }
  const footerPhone = $("#footerPhone");
  if (footerPhone) {
    footerPhone.href = "tel:+" + STORE.whatsapp;
    footerPhone.textContent = STORE.phone;
  }

  const map = $("#contactMap");
  if (map) map.src = STORE.mapsEmbed;

  ["#brandMark", "#footerMark"].forEach((selector) => {
    const node = $(selector);
    if (node) node.src = LOGO_URL;
  });

  const manifesto = $("#manifestoImg");
  if (manifesto) manifesto.src = EDITORIAL_IMAGE;
  const about = $("#aboutImg");
  if (about) about.src = STORE_PHOTO_URL;
}

/* ------------------------------------------------------------------ eventos */

function bindEvents() {
  // sacola e favoritos (delegação global)
  document.addEventListener("click", (event) => {
    const sizeBtn = event.target.closest("[data-size]");
    if (sizeBtn) {
      const id = sizeBtn.dataset.product;
      ui.cardSize[id] = sizeBtn.dataset.size;
      const card = sizeBtn.closest(".product-card");
      $$(".size-btn", card).forEach((btn) => btn.classList.toggle("is-selected", btn === sizeBtn));
      return;
    }

    const addBtn = event.target.closest("[data-add]");
    if (addBtn) {
      const product = PRODUCTS.find((p) => p.id === addBtn.dataset.add);
      addToCart(product, ui.cardSize[addBtn.dataset.add] || "", product ? product.colors[0] : "", 1);
      return;
    }

    const favBtn = event.target.closest("[data-fav]");
    if (favBtn) {
      const id = favBtn.dataset.fav;
      toggleFavorite(id);
      favBtn.classList.toggle("is-fav", isFavorite(id));
      toast(isFavorite(id) ? "Salvo nos favoritos." : "Removido dos favoritos.");
      return;
    }

    const lineMinus = event.target.closest("[data-line-minus]");
    if (lineMinus) {
      const key = lineMinus.dataset.lineMinus;
      const item = cart.find((line) => lineKey(line) === key);
      if (item) setLineQty(key, item.qty - 1);
      return;
    }
    const linePlus = event.target.closest("[data-line-plus]");
    if (linePlus) {
      const key = linePlus.dataset.linePlus;
      const item = cart.find((line) => lineKey(line) === key);
      if (item) setLineQty(key, item.qty + 1);
      return;
    }
    const lineRemove = event.target.closest("[data-line-remove]");
    if (lineRemove) {
      removeLine(lineRemove.dataset.lineRemove);
      return;
    }

    // página de produto
    const pdSize = event.target.closest("[data-pd-size]");
    if (pdSize) {
      ui.product.size = pdSize.dataset.pdSize;
      $$("[data-pd-size]").forEach((btn) => btn.classList.toggle("is-selected", btn === pdSize));
      const label = $(".option-label .value");
      if (label) label.textContent = ui.product.size;
      return;
    }
    const pdColor = event.target.closest("[data-pd-color]");
    if (pdColor) {
      ui.product.color = pdColor.dataset.pdColor;
      $$("[data-pd-color]").forEach((btn) => btn.classList.toggle("is-selected", btn === pdColor));
      return;
    }
    const pdQty = event.target.closest("[data-pd-qty]");
    if (pdQty) {
      const delta = Number(pdQty.dataset.pdQty);
      ui.product.qty = Math.max(1, Math.min(ui.product.qty + delta, 20));
      const value = $(".qty-row .qty span");
      if (value) value.textContent = String(ui.product.qty);
      return;
    }
    if (event.target.closest("#pdAdd")) {
      const product = productBySlug(ui.product.slug);
      addToCart(product, ui.product.size, ui.product.color, ui.product.qty);
      return;
    }

    // filtros do catálogo
    const chip = event.target.closest("[data-cat]");
    if (chip) {
      ui.catalog.cat = chip.dataset.cat;
      syncCatalogUrl();
      renderCatalog();
      return;
    }

    // carrossel
    const dot = event.target.closest("[data-slide]");
    if (dot) {
      goToSlide(Number(dot.dataset.slide));
      startHeroAutoplay();
    }
  });

  const prev = $("#heroPrev");
  if (prev) {
    prev.addEventListener("click", () => {
      goToSlide(ui.heroIndex - 1);
      startHeroAutoplay();
    });
  }
  const next = $("#heroNext");
  if (next) {
    next.addEventListener("click", () => {
      goToSlide(ui.heroIndex + 1);
      startHeroAutoplay();
    });
  }
  const hero = $(".hero");
  if (hero) {
    hero.addEventListener("mouseenter", () => window.clearInterval(ui.heroTimer));
    hero.addEventListener("mouseleave", startHeroAutoplay);
  }

  const sort = $("#sortSelect");
  if (sort) {
    sort.addEventListener("change", () => {
      ui.catalog.sort = sort.value;
      syncCatalogUrl();
      renderCatalog();
    });
  }
  const onlyNew = $("#onlyNew");
  if (onlyNew) {
    onlyNew.addEventListener("change", () => {
      ui.catalog.novo = onlyNew.checked;
      syncCatalogUrl();
      renderCatalog();
    });
  }
  const onlyPromo = $("#onlyPromo");
  if (onlyPromo) {
    onlyPromo.addEventListener("change", () => {
      ui.catalog.promo = onlyPromo.checked;
      syncCatalogUrl();
      renderCatalog();
    });
  }
  const clearFilters = $("#clearFilters");
  if (clearFilters) {
    clearFilters.addEventListener("click", () => {
      ui.catalog = { cat: "todas", q: "", sort: "relevancia", novo: false, promo: false };
      syncCatalogUrl();
      renderCatalog();
    });
  }

  // busca
  const searchToggle = $("#searchToggle");
  const searchPanel = $("#searchPanel");
  const searchInput = $("#searchInput");
  if (searchToggle && searchPanel) {
    searchToggle.addEventListener("click", () => {
      const willOpen = searchPanel.hidden;
      searchPanel.hidden = !willOpen;
      searchToggle.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && searchInput) searchInput.focus();
    });
  }
  const searchClose = $("#searchClose");
  if (searchClose) searchClose.addEventListener("click", closeOverlays);
  if (searchInput) {
    searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));
  }
  const searchForm = $("#searchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const term = searchInput.value.trim();
      ui.catalog.q = term;
      syncCatalogUrl();
      location.hash = "#/colecao?q=" + encodeURIComponent(term);
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeOverlays();
  });

  // menu do celular
  const menuToggle = $("#menuToggle");
  const mobileMenu = $("#mobileMenu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const willOpen = mobileMenu.hidden;
      mobileMenu.hidden = !willOpen;
      menuToggle.setAttribute("aria-expanded", String(willOpen));
    });
  }
  $$("#mobileMenu a").forEach((link) => link.addEventListener("click", closeOverlays));

  // formulário de contato
  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = $("#cName").value.trim();
      const phone = $("#cPhone").value.trim();
      const message = $("#cMsg").value.trim();
      if (name.length < 2 || message.length < 5) {
        toast("Preencha nome e mensagem.", "error");
        return;
      }
      const text =
        "Olá! Meu nome é " +
        name +
        (phone ? " (" + phone + ")" : "") +
        ".\n\n" +
        message;
      window.open(whatsappLink(text), "_blank");
      toast("Abrindo o WhatsApp da loja.");
      contactForm.reset();
    });
  }

  // header
  window.addEventListener("scroll", () => {
    const header = $("#siteHeader");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 400);
  });
}

/* -------------------------------------------------------------------- boot */

function init() {
  fillStoreInfo();
  renderHero();
  renderMarquee();
  bindEvents();
  syncBadge();
  route();
  window.addEventListener("hashchange", route);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}