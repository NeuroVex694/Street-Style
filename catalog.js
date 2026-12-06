

const products = [
  {
    id: 1,
    brand: "Nike",
    name: "Sudadera Nike Sportswear",
    category: "hoodies",
    price: "Precio por verificar",
    store: "Nike",
    productUrl: "https://www.nike.com/t/sportswear-club-fleece-pullover-hoodie-Gw4Nwq/BV2654-100",
    image: "./images/nike-hoodie.jpg",
    isDemo: true
  },
  {
    id: 2,
    brand: "Adidas",
    name: "Sudadera Adidas Originals", 
    category: "hoodies",
    price: "Precio por verificar",
    store: "adidas",
    productUrl: "https://www.adidas.com/us/essentials-feelcozy-fleece-hoodie/JE3809.html",
    image: "./images/adidas-hoodie.jpg",
    isDemo: true
  },
  {
    id: 3,
    brand: "New Era",
    name: "Gorra New Era",
    category: "caps",
    price: "Precio por verificar",
    store: "New Era",
    productUrl: "https://neweracap.pe/mlb/5112-18542-gorra-59fifty-mlb-new-york-yankees-floral-pack-beige-60916322.html",
    image: "./images/new-era-cap.jpg",
    isDemo: true
  },
  {
    id: 4,
    brand: "Nike",
    name: "Tenis Nike Air",
    category: "sneakers",
    price: "Precio por verificar",
    store: "Nike",
    productUrl: "https://www.nike.com/us/es/t/tenis-para-hombre-nike-air-force-1-07-DZejrQoC",
    image: "./images/nike-air-force.jpg",
    isDemo: true
  },
  {
    id: 5,
    brand: "Puma",
    name: "Playera Puma",
    category: "clothing",
    price: "Precio por verificar",
    store: "Puma",
    productUrl: "https://mx.puma.com/mx/en/pd/essentials-no.-1-logo-tee-men/682532.html",
    image: "./images/puma-shirt.jpg",
    isDemo: true
  },
  {
    id: 6,
    brand: "Adidas",
    name: "Tenis Adidas Originals",
    category: "sneakers",
    price: "Precio por verificar",
    store: "adidas",
    productUrl: "https://www.adidas.mx/tenis-superstar/EG4958.html",
    image: "./images/adidas-superstar.jpg",
    isDemo: true
  },
  {
    id: 7,
    brand: "New Era",
    name: "Gorra New Era 9FORTY",
    category: "caps",
    price: "Precio por verificar",
    store: "New Era",
    productUrl: "https://www.newera.mx/collections/gorras-sultanes-de-monterrey",
    image: "./images/new-era-cap-blue.jpg",
    isDemo: true
  },
  {
    id: 8,
    brand: "Nike",
    name: "Playera Nike Sportswear",
    category: "clothing",
    price: "Precio por verificar",
    store: "Nike",
    productUrl: "https://www.nike.com/mx/t/playera-dri-fit-para-hombre-nike-p4J6KmqV",
    image: "./images/nike-shirt.jpg",
    isDemo: true
  }
];

const productsGrid = document.querySelector("#products-grid");
const searchInput = document.querySelector("#search-input");
const catalogStatus = document.querySelector("#catalog-status");
const categoryControls = document.querySelectorAll("[data-category]");
const exploreButton = document.querySelector("#explore-button");

let activeCategory = "all";
let searchTerm = "";

function getFilteredProducts() {
  return products.filter(product => {
    const matchesCategory =
      activeCategory === "all" ||
      product.category === activeCategory;

    const text = `${product.brand} ${product.name}`.toLowerCase();
    const matchesSearch = text.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  if (!productsGrid) return;

  const filteredProducts = getFilteredProducts();
  productsGrid.innerHTML = "";

  if (filteredProducts.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No encontramos productos</h3>
        <p>Prueba con otra búsqueda o categoría.</p>
      </div>
    `;
  } else {
    filteredProducts.forEach(product => {
      const card = document.createElement("article");
      card.className = "product-card";

      card.innerHTML = `
        <div class="product-image-wrap">
          ${
            product.image
              ? `<img
                  src="${product.image}"
                  alt="${product.name}"
                  class="product-image"
                  loading="lazy"
                >`
              : `<div class="image-fallback is-visible">
                  <span class="image-fallback-icon">✦</span>
                  <span class="image-fallback-text">
                    Imagen próximamente
                  </span>
                </div>`
          }
        </div>

        <div class="product-info">
          <span class="product-demo-label">
            Producto de demostración
          </span>

          <p class="product-brand">${product.brand}</p>
          <h3 class="product-name">${product.name}</h3>

          <div class="product-price">
            <span class="price">${product.price}</span>
            <span class="store">${product.store}</span>
          </div>

          <button
            class="store-toggle"
            type="button"
            aria-expanded="false"
          >
            Consultar dónde comprar
          </button>

          <p class="store-note" hidden>
            Esta es una ficha de demostración.
            Todavía no hay una tienda ni un enlace de compra verificados.
          </p>
        </div>
      `;

     const toggle = card.querySelector(".store-toggle");
     const note = card.querySelector(".store-note");

     if (product.productUrl) {
     toggle.textContent = `Comprar en ${product.store}`;
     toggle.addEventListener("click", () => {
     window.open(product.productUrl, "_blank", "noopener,noreferrer");
     });
    } else {
    toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    note.hidden = isOpen;
    });
    }

      productsGrid.appendChild(card);
    });
  }

  if (catalogStatus) {
    catalogStatus.textContent =
      `${filteredProducts.length} productos encontrados`;
  }
}

function setCategory(category) {
  activeCategory = category;

  categoryControls.forEach(control => {
    const isActive = control.dataset.category === category;

    if (control.classList.contains("category-card")) {
      control.setAttribute("aria-pressed", String(isActive));
    }

    control.classList.toggle("active", isActive);
  });

  renderProducts();
}

categoryControls.forEach(control => {
  control.addEventListener("click", event => {
    if (control.tagName === "A") {
      event.preventDefault();
    }

    setCategory(control.dataset.category);
  });
});

if (searchInput) {
  searchInput.addEventListener("input", event => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderProducts();
  });
}

if (exploreButton) {
  exploreButton.addEventListener("click", () => {
    document.querySelector("#productos")?.scrollIntoView({
      behavior: "smooth"
    });
  });
}

renderProducts();
