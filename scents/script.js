const familyOrder = [
  "Bakery & Gourmand",
  "Fruit & Berry",
  "Citrus & Tropical",
  "Floral",
  "Fresh, Clean & Linen",
  "Herbal, Green & Spa",
  "Woods, Earth & Leather",
  "Water, Beach & Air",
  "Amber, Musk & Cologne",
  "Spice, Smoke & Fireside"
];

const familyCopy = {
  "Bakery & Gourmand": "Bakery treats, creamy comforts, vanilla, sugar, coffee, and dessert-inspired scents.",
  "Fruit & Berry": "Orchard fruit, ripe berries, juicy blends, and bright fruit-forward favorites.",
  "Citrus & Tropical": "Sunlit citrus, island fruit, coconut, and cheerful tropical escapes.",
  "Floral": "Garden blooms, delicate petals, romantic bouquets, and softly botanical fragrances.",
  "Fresh, Clean & Linen": "Crisp cotton, airy freshness, laundry-inspired comfort, and clean everyday scents.",
  "Herbal, Green & Spa": "Herbs, tea, leafy greens, cooling botanicals, and peaceful spa-like blends.",
  "Woods, Earth & Leather": "Forest woods, moss, cedar, sandalwood, leather, and grounded earthy notes.",
  "Water, Beach & Air": "Ocean air, rain, sea salt, cool water, and breezy coastal fragrances.",
  "Amber, Musk & Cologne": "Polished perfume styles, glowing amber, soft musk, and refined cologne blends.",
  "Spice, Smoke & Fireside": "Warm spices, incense, smoky woods, embers, and nostalgic fireside scents."
};

const products = [
  {
    id: "incense",
    name: "Incense Sticks",
    description: "Hand-dipped in your chosen scent",
    choiceLabel: "Choose quantity",
    options: ["10 sticks", "25 sticks", "50 sticks", "100 sticks"],
    priceByOption: {
      "10 sticks": 3,
      "25 sticks": 7,
      "50 sticks": 12,
      "100 sticks": 20
    },
    visible: true
  },
  {
    id: "mini-diffuser",
    name: "Mini Car Diffuser",
    description: "A petite diffuser for the car or a small space",
    choiceLabel: "Choose bottle style",
    options: ["Standard Bottle", "Obsidian Round", "Black Skull", "Clear Skull"],
    styleOptions: [
      {
        name: "Standard Bottle",
        price: "$6 each · 2+ for $5 each",
        singlePrice: 6,
        multiUnitPrice: 5,
        image: "assets/mini-diffuser-standard-forest-approved.png"
      },
      {
        name: "Obsidian Round",
        price: "$6 each · 2+ for $5 each",
        singlePrice: 6,
        multiUnitPrice: 5,
        image: "assets/mini-diffuser-obsidian-round-forest-approved.png"
      },
      {
        name: "Crystal Faceted",
        price: "$7 each · 2+ for $6 each",
        singlePrice: 7,
        multiUnitPrice: 6,
        available: false,
        image: "assets/mini-diffuser-crystal-faceted-forest-approved.png"
      },
      {
        name: "Black Skull",
        price: "$7 each · 2+ for $6 each",
        singlePrice: 7,
        multiUnitPrice: 6,
        image: "assets/mini-diffuser-black-skull-forest-approved.png"
      },
      {
        name: "Clear Skull",
        price: "$7 each · 2+ for $6 each",
        singlePrice: 7,
        multiUnitPrice: 6,
        image: "assets/mini-diffuser-clear-skull-forest-approved.png"
      }
    ],
    visible: true
  },
  {
    id: "room-linen-spray",
    name: "Room & Linen Spray",
    description: "A quick, refreshing scent mist",
    choiceLabel: "Choose size",
    options: ["4 oz", "8 oz"],
    visible: true,
    comingSoon: true
  },
  {
    id: "reed-diffuser-oil",
    name: "Reed Diffuser Oil",
    description: "Long-lasting, flameless fragrance",
    choiceLabel: "Choose size",
    options: ["4 oz", "8 oz"],
    visible: true,
    comingSoon: true
  },
  {
    id: "candle",
    name: "Candle",
    description: "Reserved for a future collection release",
    choiceLabel: "Choose size",
    options: [],
    visible: false
  }
];

const productTerms = products.map((product) => `${product.name} ${product.description}`).join(" ").toLowerCase();
// Approved scent photography remains stored in assets for the later photo launch.
// Keep the initial catalog photo-free so unfinished imagery cannot delay publishing.
const imageById = {};

const items = window.FRAGRANCES.filter((item) => window.FRAGRANCE_ORGANIZATION[item.id]).map((item) => {
  const organization = window.FRAGRANCE_ORGANIZATION[item.id];
  return {
    ...item,
    family: organization.family,
    keywords: organization.keywords,
    searchText: [item.name, item.description, organization.family, organization.keywords, productTerms].join(" ").toLowerCase()
  };
});

const collectionView = document.querySelector("#collection-view");
const seriesView = document.querySelector("#series-view");
const familyGrid = document.querySelector("#family-grid");
const grid = document.querySelector("#fragrance-grid");
const seriesSearch = document.querySelector("#series-search");
const sortOrder = document.querySelector("#sort-order");
const resultCount = document.querySelector("#result-count");
const pagination = document.querySelector("#pagination");
const empty = document.querySelector("#empty");
const seriesTitle = document.querySelector("#series-title");
const fragranceDialog = document.querySelector("#fragrance-dialog");
const detail = document.querySelector("#fragrance-detail");
const collectionSearchDialog = document.querySelector("#collection-search-dialog");
const collectionSearch = document.querySelector("#collection-search");
const collectionSearchResults = document.querySelector("#collection-search-results");
const siteSearchDialog = document.querySelector("#site-search-dialog");
const siteSearch = document.querySelector("#site-search");
const siteSearchResults = document.querySelector("#site-search-results");

const pageSize = 24;
let currentFamily = "";
let currentPage = 1;

function isLimited(item) {
  return item.availability.toLowerCase().startsWith("limited");
}

function matches(item, value) {
  const words = value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((word) => item.searchText.includes(word));
}

function renderFamilies() {
  familyGrid.innerHTML = "";
  familyOrder.forEach((family, index) => {
    const familyItems = items.filter((item) => item.family === family);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "family-card";
    button.innerHTML = `
      <span class="family-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="family-name">${family}</span>
      <span class="family-description">${familyCopy[family]}</span>
      <span class="family-count">${familyItems.length} scents</span>
      <span class="family-open">Open Series →</span>
    `;
    button.addEventListener("click", () => openSeries(family));
    familyGrid.append(button);
  });
}

function openSeries(family) {
  currentFamily = family;
  currentPage = 1;
  seriesSearch.value = "";
  seriesTitle.textContent = family;
  collectionView.hidden = true;
  seriesView.hidden = false;
  renderSeries();
  window.scrollTo({ top: 120, behavior: "smooth" });
}

function closeSeries() {
  currentFamily = "";
  seriesView.hidden = true;
  collectionView.hidden = false;
  window.scrollTo({ top: 120, behavior: "smooth" });
}

function filteredSeriesItems() {
  const familyItems = items.filter((item) => item.family === currentFamily && matches(item, seriesSearch.value));
  if (sortOrder.value === "catalog") return familyItems;
  return familyItems.sort((a, b) => sortOrder.value === "za"
    ? b.name.localeCompare(a.name)
    : a.name.localeCompare(b.name));
}

function openDetail(item) {
  const image = imageById[item.id];
  const visibleProducts = products.filter((product) => product.visible);
  const productRows = visibleProducts.map((product, index) => {
    const options = product.options.map((option) => `<option value="${option}">${option}</option>`).join("");
    return `
      <article class="product-option ${product.comingSoon ? "coming-soon" : ""}" data-product="${product.id}">
        <label class="product-picker">
          <input type="radio" name="product" value="${product.id}" ${product.comingSoon ? "disabled" : ""} />
          <span class="product-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <span class="sr-only">Select ${product.name}</span>
        </label>
        <div class="product-name"><strong>${product.name}</strong><span>${product.description}</span></div>
        <label class="product-choice"><span class="sr-only">${product.choiceLabel} for ${product.name}</span><select disabled><option value="">${product.comingSoon ? "Coming soon" : product.choiceLabel}</option>${product.comingSoon ? "" : options}</select></label>
        <span class="product-price">${product.comingSoon ? "Coming soon" : "Select options"}</span>
      </article>
    `;
  }).join("");
  const diffuserProduct = products.find((product) => product.id === "mini-diffuser");
  const bottleChoices = diffuserProduct.styleOptions.map((style) => `
    <button class="bottle-choice" type="button" data-bottle="${style.name}" data-price="${style.price}" ${style.available === false ? "disabled" : ""}>
      <img src="${style.image}" alt="${style.name} car diffuser bottle" />
      <span><strong>${style.name}</strong><small>${style.available === false ? "Temporarily out of stock" : style.price}</small></span>
    </button>
  `).join("");
  detail.innerHTML = `
    <header class="scent-card-header">
      <div class="postcard-photo ${image ? "" : "placeholder"}">
        ${image ? `<img src="${image}" alt="${item.name} fragrance inspiration" />` : "<span class=\"photo-coming-soon\">Photo Coming Soon</span>"}
      </div>
      <div class="postcard-copy">
        <div class="detail-eyebrow">
          <span class="detail-family">${item.family}</span>
        </div>
        <h2>${item.name}</h2>
        <p>${item.description}</p>
        <span class="detail-status">${isLimited(item) ? "Limited Availability" : "Available to Order"}</span>
      </div>
    </header>

    <section class="scent-shop" aria-labelledby="product-heading">
      <div class="product-heading" id="product-heading">Choose Your Product</div>
      <p class="product-intro">Select one product, its size, and how many you would like.</p>
      <div class="product-options">
        ${productRows}
      </div>
      <section class="bottle-style-panel" hidden aria-label="Choose your mini car diffuser bottle style">
        <div class="bottle-style-heading"><strong>Choose Your Bottle Style</strong><span>Standard & Obsidian: $6 or 2 for $10 · Other specialty styles: $7 or 2 for $12 · additional bottles stay at the sale price</span></div>
        <div class="bottle-choices">${bottleChoices}</div>
      </section>
      <div class="card-actions">
        <p>* Candle choices will be added in a future release.</p>
        <label class="item-quantity"><span>Item Qty.</span><select disabled>${Array.from({ length: 10 }, (_, index) => `<option>${index + 1}</option>`).join("")}</select></label>
        <button class="add-to-cart" type="button" disabled>Add Selected Item</button>
      </div>
      <p class="selection-message" aria-live="polite">Choose a product to continue.</p>
    </section>
  `;

  const rows = [...detail.querySelectorAll(".product-option")];
  const itemQuantity = detail.querySelector(".item-quantity select");
  const addButton = detail.querySelector(".card-actions button");
  const selectionMessage = detail.querySelector(".selection-message");
  const bottlePanel = detail.querySelector(".bottle-style-panel");
  const bottleButtons = [...detail.querySelectorAll(".bottle-choice")];
  detail.querySelector('[data-product="mini-diffuser"]').after(bottlePanel);

  function updateSelection() {
    const selectedRadio = detail.querySelector('input[name="product"]:checked');
    rows.forEach((row) => {
      const isSelected = selectedRadio && row.dataset.product === selectedRadio.value;
      row.classList.toggle("selected", Boolean(isSelected));
      const select = row.querySelector("select");
      select.disabled = !isSelected;
      if (!isSelected) select.value = "";
    });
    itemQuantity.disabled = !selectedRadio;
    bottlePanel.hidden = selectedRadio?.value !== "mini-diffuser";
    if (bottlePanel.hidden) bottleButtons.forEach((button) => button.classList.remove("selected"));
    addButton.disabled = true;
    selectionMessage.textContent = selectedRadio
      ? "Choose a size or quantity to complete your selection."
      : "Choose a product to continue.";
  }

  rows.forEach((row) => {
    const radio = row.querySelector('input[type="radio"]');
    const select = row.querySelector("select");
    row.addEventListener("click", (event) => {
      if (radio.disabled) return;
      if (event.target.closest("select")) return;
      radio.checked = true;
      updateSelection();
      select.focus();
    });
    radio.addEventListener("change", updateSelection);
    select.addEventListener("change", () => {
      const isComplete = Boolean(select.value);
      addButton.disabled = !isComplete;
      if (row.dataset.product === "mini-diffuser") {
        const matchingStyle = diffuserProduct.styleOptions.find((style) => style.name === select.value);
        const quantity = Number(itemQuantity.value);
        const unitPrice = quantity >= 2 ? matchingStyle?.multiUnitPrice : matchingStyle?.singlePrice;
        const totalPrice = unitPrice ? unitPrice * quantity : 0;
        row.querySelector(".product-price").textContent = totalPrice ? `$${totalPrice.toFixed(2)} total` : "Coming soon";
        bottleButtons.forEach((button) => button.classList.toggle("selected", button.dataset.bottle === select.value));
      } else if (row.dataset.product === "incense") {
        const incenseProduct = products.find((product) => product.id === "incense");
        const totalPrice = (incenseProduct.priceByOption[select.value] || 0) * Number(itemQuantity.value);
        row.querySelector(".product-price").textContent = totalPrice ? `$${totalPrice.toFixed(2)} total` : "Coming soon";
      }
      const selectedProduct = products.find((product) => product.id === row.dataset.product);
      const selectedTotal = row.dataset.product === "mini-diffuser"
        ? (Number(itemQuantity.value) >= 2 ? diffuserProduct.styleOptions.find((style) => style.name === select.value)?.multiUnitPrice : diffuserProduct.styleOptions.find((style) => style.name === select.value)?.singlePrice) * Number(itemQuantity.value)
        : (selectedProduct?.priceByOption?.[select.value] || 0) * Number(itemQuantity.value);
      selectionMessage.textContent = isComplete
        ? `${row.querySelector("strong").textContent} · ${select.value} · Qty. ${itemQuantity.value}${selectedTotal ? ` · $${selectedTotal.toFixed(2)} total` : ""}`
        : "Choose a size or quantity to complete your selection.";
    });
  });

  bottleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const diffuserRow = detail.querySelector('[data-product="mini-diffuser"]');
      const diffuserSelect = diffuserRow.querySelector("select");
      diffuserSelect.value = button.dataset.bottle;
      diffuserSelect.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });

  itemQuantity.addEventListener("change", () => {
    const selectedRow = detail.querySelector(".product-option.selected");
    const selectedChoice = selectedRow?.querySelector("select").value;
    if (selectedRow && selectedChoice) {
      if (selectedRow.dataset.product === "mini-diffuser") {
        const matchingStyle = diffuserProduct.styleOptions.find((style) => style.name === selectedChoice);
        const quantity = Number(itemQuantity.value);
        const unitPrice = quantity >= 2 ? matchingStyle.multiUnitPrice : matchingStyle.singlePrice;
        const totalPrice = unitPrice * quantity;
        selectedRow.querySelector(".product-price").textContent = `$${totalPrice.toFixed(2)} total`;
        selectionMessage.textContent = `${selectedRow.querySelector("strong").textContent} · ${selectedChoice} · Qty. ${quantity} · $${totalPrice.toFixed(2)} total`;
      } else if (selectedRow.dataset.product === "incense") {
        const incenseProduct = products.find((product) => product.id === "incense");
        const quantity = Number(itemQuantity.value);
        const totalPrice = incenseProduct.priceByOption[selectedChoice] * quantity;
        selectedRow.querySelector(".product-price").textContent = `$${totalPrice.toFixed(2)} total`;
        selectionMessage.textContent = `${selectedRow.querySelector("strong").textContent} · ${selectedChoice} · Qty. ${quantity} · $${totalPrice.toFixed(2)} total`;
      } else {
        selectionMessage.textContent = `${selectedRow.querySelector("strong").textContent} · ${selectedChoice} · Qty. ${itemQuantity.value}`;
      }
    }
  });

  addButton.addEventListener("click", () => {
    const selectedRow = detail.querySelector(".product-option.selected");
    const selectedChoice = selectedRow?.querySelector("select").value;
    if (!selectedRow || !selectedChoice) return;
    const product = products.find((entry) => entry.id === selectedRow.dataset.product);
    const quantity = Number(itemQuantity.value);
    addButton.disabled = true;
    addButton.textContent = "Adding…";
    if (window.parent === window) {
      addButton.disabled = false;
      addButton.textContent = "Add Selected Item";
      selectionMessage.textContent = "Cart testing is available inside the Sugarplum Country website.";
      return;
    }
    const targetOrigin = document.referrer ? new URL(document.referrer).origin : "https://www.sugarplumcountry.com";
    window.parent.postMessage({
      type: "sugarplum:add-scent-to-cart",
      scentName: item.name,
      productId: product.id,
      productName: product.name,
      option: selectedChoice,
      quantity
    }, targetOrigin);
  });

  fragranceDialog.showModal();
}

window.addEventListener("message", (event) => {
  const parentOrigin = document.referrer ? new URL(document.referrer).origin : "https://www.sugarplumcountry.com";
  if (event.origin !== parentOrigin || !event.data?.type?.startsWith("sugarplum:scent-cart-")) return;
  const button = detail.querySelector(".add-to-cart");
  if (button) {
    button.disabled = false;
    button.textContent = "Add Selected Item";
  }
  const message = detail.querySelector(".selection-message");
  if (message) message.textContent = event.data.type === "sugarplum:scent-cart-success"
    ? `${event.data.scentName || "Your selection"} was added to your cart.`
    : (event.data.message || "We couldn't add that item. Please try again.");
});

function renderPagination(pageCount) {
  pagination.innerHTML = "";
  if (pageCount <= 1) return;
  for (let page = 1; page <= pageCount; page += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = page;
    button.setAttribute("aria-label", `Page ${page}`);
    if (page === currentPage) button.setAttribute("aria-current", "page");
    button.addEventListener("click", () => {
      currentPage = page;
      renderSeries();
      document.querySelector(".collection-rule").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    pagination.append(button);
  }
}

function renderScentCard(item) {
  const card = document.createElement("article");
  card.className = "fragrance-card";
  const image = imageById[item.id];
  card.innerHTML = `
    <div class="scent-image ${image ? "" : "placeholder"}">
      ${image ? `<img src="${image}" alt="${item.name} fragrance inspiration" />` : "<span class=\"photo-coming-soon\">Photo Coming Soon</span>"}
    </div>
    <h3>${item.name}</h3>
    <p>${item.description}</p>
    <span class="badge ${isLimited(item) ? "limited" : ""}">${isLimited(item) ? "Limited Availability" : "Available to Order"}</span>
    <button class="view-fragrance" type="button">View Fragrance</button>
  `;
  card.querySelector("button").addEventListener("click", () => openDetail(item));
  return card;
}

function renderSeries() {
  const filtered = filteredSeriesItems();
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  currentPage = Math.min(currentPage, pageCount);
  const start = (currentPage - 1) * pageSize;
  grid.innerHTML = "";
  filtered.slice(start, start + pageSize).forEach((item) => grid.append(renderScentCard(item)));
  resultCount.textContent = filtered.length;
  empty.hidden = filtered.length !== 0;
  renderPagination(pageCount);
}

function renderSearchResults(input, container, scopeLabel) {
  const term = input.value.trim();
  container.innerHTML = "";
  if (!term) {
    container.innerHTML = '<p class="search-prompt">Start typing to see recommendations.</p>';
    return;
  }
  const found = items.filter((item) => matches(item, term)).slice(0, 36);
  if (!found.length) {
    container.innerHTML = '<p class="search-prompt">No matches found. Try another scent, note, feeling, or product.</p>';
    return;
  }
  found.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "search-result";
    button.innerHTML = `
      <span><strong>${item.name}</strong><small>${scopeLabel === "site" ? "Scents · " : ""}${item.family}</small></span>
      <span aria-hidden="true">→</span>
    `;
    button.addEventListener("click", () => {
      if (scopeLabel === "collections") collectionSearchDialog.close();
      if (scopeLabel === "site") siteSearchDialog.close();
      openDetail(item);
    });
    container.append(button);
  });
}

document.querySelector("#search-collections-button").addEventListener("click", () => {
  collectionSearchDialog.showModal();
  renderSearchResults(collectionSearch, collectionSearchResults, "collections");
  setTimeout(() => collectionSearch.focus(), 0);
});

document.querySelector("#site-search-button").addEventListener("click", () => {
  siteSearchDialog.showModal();
  renderSearchResults(siteSearch, siteSearchResults, "site");
  setTimeout(() => siteSearch.focus(), 0);
});

document.querySelector("#back-to-collections").addEventListener("click", closeSeries);
seriesSearch.addEventListener("input", () => { currentPage = 1; renderSeries(); });
sortOrder.addEventListener("change", () => { currentPage = 1; renderSeries(); });
collectionSearch.addEventListener("input", () => renderSearchResults(collectionSearch, collectionSearchResults, "collections"));
siteSearch.addEventListener("input", () => renderSearchResults(siteSearch, siteSearchResults, "site"));

document.querySelectorAll("dialog").forEach((modal) => {
  modal.querySelector(".close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
});

renderFamilies();
