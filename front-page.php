<?php
if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>
<div class="site-shell">
    <header class="topbar">
      <p>Oferta Mundial 2026: todas las camisetas a 29,90 EUR</p>
      <p>20 por ciento de descuento por tiempo limitado</p>
    </header>

    <header class="navbar">
      <a class="brand" href="#inicio" aria-label="BestsFut inicio">
        <span class="brand-mark">BF</span>
        <span class="brand-text">BestsFut</span>
      </a>

      <nav class="nav-links">
        <a href="#catalogo">Catalogo</a>
        <a href="#colecciones">Colecciones</a>
        <a href="#ventajas">Ventajas</a>
        <a href="#opiniones">Opiniones</a>
      </nav>

      <div class="nav-actions">
        <button class="ghost-btn" id="searchToggle" type="button">Buscar</button>
        <button class="cart-btn" id="cartToggle" type="button" aria-label="Abrir carrito">
          Carrito
          <span id="cartCount">0</span>
        </button>
      </div>
    </header>

    <section class="quick-strip">
      <button class="quick-chip" type="button" data-quick-filter="club">Clubes top</button>
      <button class="quick-chip" type="button" data-quick-filter="seleccion">Mundial 2026</button>
      <button class="quick-chip" type="button" data-quick-filter="prestigio">Prestigio global</button>
      <button class="quick-chip" type="button" data-scope="premier-league">Premier League</button>
      <button class="quick-chip" type="button" data-scope="la-liga">La Liga</button>
      <button class="quick-chip" type="button" data-scope="serie-a">Serie A</button>
      <button class="quick-chip" type="button" data-scope="bundesliga">Bundesliga</button>
      <button class="quick-chip" type="button" data-scope="ligue-1">Ligue 1</button>
      <button class="quick-chip" type="button" data-open-product-code="brasil-corteiz-amarilla">Brasil x Corteiz</button>
      <a class="quick-chip quick-link" href="#ventajas">Compra segura</a>
    </section>

    <main>
      <section class="hero" id="inicio">
        <div class="hero-copy">
          <span class="eyebrow">BestsFut selection</span>
          <h1>BestsFut viste el futbol con estilo de grada.</h1>
          <p>
            Descubre en BestsFut camisetas de clubes europeos, selecciones historicas y piezas retro
            con acabado premium, parches opcionales y entrega rapida.
          </p>
          <div class="hero-actions">
            <a class="primary-btn" href="#catalogo">Comprar ahora</a>
            <a class="secondary-btn" href="#colecciones">Ver colecciones</a>
          </div>
          <ul class="hero-stats">
            <li><strong>+4.800</strong><span>clientes satisfechos</span></li>
            <li><strong>24/48h</strong><span>preparacion express</span></li>
            <li><strong>30 dias</strong><span>de devolucion</span></li>
          </ul>
        </div>

        <div class="hero-showcase">
          <article class="feature-card card-main">
            <span class="tag">Top ventas</span>
            <h2>Real Madrid 24/25</h2>
            <p>Version aficionado con tejido transpirable y dorsal personalizable.</p>
            <div class="price-row">
              <strong>29,90 EUR</strong>
              <span>Antes 37,38 EUR</span>
            </div>
          </article>
          <article class="feature-card card-secondary">
            <span class="tag alt">Retro</span>
            <h2>AC Milan 06/07</h2>
            <p>Un clasico europeo con corte vintage y detalles bordados.</p>
          </article>
          <article class="feature-card card-accent">
            <span class="badge-live">Nuevas equipaciones</span>
            <p>Colecciones actualizadas cada semana con stock limitado.</p>
          </article>
        </div>
      </section>

      <section class="collections" id="colecciones">
        <div class="section-heading">
          <span class="eyebrow">Selecciones destacadas</span>
          <h2>Compra por estilo de juego</h2>
        </div>

        <div class="collection-grid">
          <article class="collection-card" data-collection-filter="club">
            <h3>Clubes top 25/26</h3>
            <p>Premier League, La Liga, Serie A, Bundesliga y Ligue 1 en un solo catalogo.</p>
          </article>
          <article class="collection-card" data-collection-filter="retro">
            <h3>Retro iconicas</h3>
            <p>Camisetas que marcaron epoca en Champions, ligas y mundiales.</p>
          </article>
          <article class="collection-card" data-collection-filter="seleccion">
            <h3>Selecciones top</h3>
            <p>Camisetas de paises y ediciones especiales con mucho tiron visual.</p>
          </article>
        </div>
      </section>

      <section class="catalog" id="catalogo">
        <div class="section-heading heading-row">
          <div>
          <span class="eyebrow">Catalogo BestsFut</span>
            <h2>Camisetas listas para entrar al carrito</h2>
          </div>
          <div class="filters">
            <button class="filter-btn active" data-filter="all" type="button">Todas</button>
            <button class="filter-btn" data-filter="club" type="button">Clubes</button>
            <button class="filter-btn" data-filter="seleccion" type="button">Selecciones</button>
            <button class="filter-btn" data-filter="prestigio" type="button">Prestigio</button>
            <button class="filter-btn" data-filter="retro" type="button">Retro</button>
          </div>
        </div>

        <div class="search-panel hidden" id="searchPanel">
          <label for="searchInput">Busca por club, pais, liga o temporada</label>
          <input id="searchInput" type="search" placeholder="Ej. Barcelona, Argentina, Premier League, 1998">
        </div>

        <div class="catalog-toolbar">
          <p class="results-copy" id="resultsCopy">6 productos disponibles</p>
          <div class="trust-pills">
            <span>Oferta 20 por ciento</span>
            <span>Pago seguro</span>
            <span>Stock real</span>
            <span>Cambios faciles</span>
          </div>
        </div>

        <div class="product-grid" id="productGrid"></div>
      </section>

      <section class="benefits" id="ventajas">
        <div class="section-heading">
          <span class="eyebrow">Por que elegir BestsFut</span>
          <h2>Una experiencia pensada para fans exigentes</h2>
        </div>

        <div class="benefit-grid">
          <article class="benefit-card">
            <h3>Calidad visual impecable</h3>
            <p>Tejidos suaves, escudos definidos y acabados con presencia premium.</p>
          </article>
          <article class="benefit-card">
            <h3>Personalizacion opcional</h3>
            <p>Anade nombre, numero y parches para replicar tu version favorita.</p>
          </article>
          <article class="benefit-card">
            <h3>Atencion directa</h3>
            <p>Soporte rapido para tallas, seguimiento del pedido y devoluciones.</p>
          </article>
        </div>
      </section>

      <section class="testimonials" id="opiniones">
        <div class="section-heading">
          <span class="eyebrow">Valoraciones reales</span>
          <h2>La grada habla por nosotros</h2>
        </div>

        <div class="testimonial-grid">
          <article class="testimonial-card">
            <p>"La camiseta llego con mejor acabado de lo que esperaba. El parche estaba perfecto."</p>
            <strong>Mario, Madrid</strong>
          </article>
          <article class="testimonial-card">
            <p>"Me pedi una retro del Milan y la presentacion parecia de tienda boutique."</p>
            <strong>Lucia, Valencia</strong>
          </article>
          <article class="testimonial-card">
            <p>"El carrito es super claro y el proceso de compra se entiende en segundos."</p>
            <strong>Alex, Sevilla</strong>
          </article>
        </div>
      </section>

      <section class="newsletter">
        <div>
          <span class="eyebrow">Acceso anticipado</span>
          <h2>Recibe nuevos drops y descuentos exclusivos</h2>
        </div>
        <form class="newsletter-form" id="newsletterForm">
          <input type="email" id="newsletterEmail" placeholder="Tu correo electronico" required>
          <button class="primary-btn" type="submit">Unirme</button>
        </form>
      </section>
    </main>
  </div>

  <aside class="cart-drawer" id="cartDrawer" aria-hidden="true">
    <div class="cart-header">
      <div>
        <span class="eyebrow">Tu seleccion BestsFut</span>
        <h2>Carrito</h2>
      </div>
      <button class="icon-btn" id="closeCart" type="button" aria-label="Cerrar carrito">x</button>
    </div>

    <div class="cart-items" id="cartItems">
      <p class="empty-state">Todavia no has anadido camisetas.</p>
    </div>

    <div class="cart-footer">
      <div class="summary-row">
        <span>Subtotal</span>
        <strong id="cartSubtotal">0,00 EUR</strong>
      </div>
      <button class="primary-btn full-width" type="button">Finalizar compra</button>
    </div>
  </aside>

  <section class="product-modal" id="productModal" aria-hidden="true">
    <div class="product-modal-card">
      <button class="icon-btn modal-close" id="closeProductModal" type="button" aria-label="Cerrar ficha">x</button>
      <div class="product-modal-media">
        <div class="product-modal-main" id="productModalMain"></div>
        <div class="product-modal-thumbs" id="productModalThumbs"></div>
      </div>
      <div class="product-modal-copy">
        <span class="eyebrow" id="productModalEyebrow"></span>
        <h2 id="productModalTitle"></h2>
        <p class="product-modal-team" id="productModalTeam"></p>
        <p class="product-modal-description" id="productModalDescription"></p>
        <ul class="product-modal-features" id="productModalFeatures"></ul>
        <div class="size-selector">
          <p class="selector-title">Elige talla</p>
          <div class="size-buttons" id="sizeButtons"></div>
        </div>
        <div class="purchase-notes">
          <span>Envio 24/48h</span>
          <span>Personalizacion opcional</span>
          <span>Devolucion 30 dias</span>
        </div>
        <div class="product-modal-bottom">
          <div class="modal-price-box">
            <span class="old-price" id="productModalOldPrice"></span>
            <strong id="productModalPrice"></strong>
            <span class="sale-badge">20% Mundial 2026</span>
          </div>
          <button class="primary-btn" id="productModalAdd" type="button">Anadir al carrito</button>
        </div>
      </div>
    </div>
  </section>

  <div class="overlay" id="overlay" hidden></div>
  <div class="toast" id="toast" aria-live="polite"></div>

  <template id="productTemplate">
    <article class="product-card">
      <div class="product-visual">
        <span class="product-label"></span>
      </div>
      <div class="product-content">
        <div class="product-meta">
          <span class="product-category"></span>
          <span class="product-rating">4.9</span>
        </div>
        <h3 class="product-title"></h3>
        <p class="product-description"></p>
        <div class="product-highlights">
          <span>Envio rapido</span>
          <span>Tallas S-XXL</span>
        </div>
        <div class="product-bottom">
          <div>
            <span class="old-price product-old-price"></span>
            <strong class="product-price"></strong>
            <span class="product-note">Oferta especial Mundial 2026</span>
          </div>
          <div class="product-actions">
            <button class="secondary-btn view-product" type="button">Ver</button>
            <button class="primary-btn add-to-cart" type="button">Anadir</button>
          </div>
        </div>
      </div>
    </article>
  </template>
<?php get_footer(); ?>

