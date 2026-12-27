/* ==========================================================================
   BookNest – Online Bookstore
   Cart, Category Filtering, Modals & Form Validation
   ========================================================================== */

(() => {
  "use strict";

  const BOOKS = [
    {
      id: 1,
      title: "The Paper Lanterns",
      author: "Meera Krishnan",
      category: "Fiction",
      price: 449,
      originalPrice: 599,
      image: "assets/cover-paper-lanterns.svg",
      format: "Paperback",
      pages: 312,
      description: "Set in a quiet coastal town in Kerala, a former archivist pieces together a century-old correspondence hidden inside a bookshop attic."
    },
    {
      id: 2,
      title: "Clean Architecture in Practice",
      author: "Arjun Deshmukh",
      category: "Technology & Programming",
      price: 799,
      originalPrice: 999,
      image: "assets/cover-clean-architecture.svg",
      format: "Hardcover",
      pages: 428,
      description: "A pragmatic guide to modular software design, domain boundaries, and maintainable systems written for working engineers."
    },
    {
      id: 3,
      title: "The Compounding Mind",
      author: "Vikramaditya Rao",
      category: "Business & Finance",
      price: 549,
      originalPrice: 699,
      image: "assets/cover-compounding-mind.svg",
      format: "Hardcover",
      pages: 284,
      description: "Lessons on patient capital, decision-making under uncertainty, and building resilient institutions over decades."
    },
    {
      id: 4,
      title: "Stillness Before Dawn",
      author: "Ananya Sen",
      category: "Self-Help",
      price: 349,
      originalPrice: 450,
      image: "assets/cover-stillness-dawn.svg",
      format: "Paperback",
      pages: 216,
      description: "Short, grounded reflections on cultivating attention, unhurried mornings, and intentional living in a noisy world."
    },
    {
      id: 5,
      title: "A Brief History of Stars",
      author: "Dr. Kavita Nair",
      category: "Science & Education",
      price: 629,
      originalPrice: 799,
      image: "assets/cover-history-stars.svg",
      format: "Hardcover",
      pages: 356,
      description: "An accessible journey from ancient observatories to modern exoplanet telescopes, tracing how starlight shaped human curiosity."
    },
    {
      id: 6,
      title: "The Midnight Ledger",
      author: "Rohan Kulkarni",
      category: "Mystery & Thriller",
      price: 399,
      originalPrice: 499,
      image: "assets/cover-midnight-ledger.svg",
      format: "Paperback",
      pages: 340,
      description: "When a forensic accountant uncovers an erased entry in a heritage bank's vault ledger, a forty-year-old disappearance resurfaces."
    },
    {
      id: 7,
      title: "Letters from Shimla",
      author: "Ruskin Chatterjee",
      category: "Fiction",
      price: 379,
      originalPrice: null,
      image: "assets/cover-letters-shimla.svg",
      format: "Paperback",
      pages: 248,
      description: "An intimate epistolary novel capturing monsoon afternoons, mountain railways, and enduring friendships across three generations."
    },
    {
      id: 8,
      title: "Systems That Scale",
      author: "Priya Subramanian",
      category: "Technology & Programming",
      price: 849,
      originalPrice: 1099,
      image: "assets/cover-systems-scale.svg",
      format: "Hardcover",
      pages: 464,
      description: "Real-world patterns for distributed storage, observability, and graceful degradation when traffic grows tenfold."
    },
    {
      id: 9,
      title: "The Silent Archive",
      author: "Devika Menon",
      category: "Mystery & Thriller",
      price: 429,
      originalPrice: 499,
      image: "assets/cover-silent-archive.svg",
      format: "Paperback",
      pages: 318,
      description: "A librarian locked inside a snowbound university wing discovers that one missing manuscript holds the key to a vanished scholar."
    },
    {
      id: 10,
      title: "Capital & Conscience",
      author: "Siddharth Joshi",
      category: "Business & Finance",
      price: 599,
      originalPrice: null,
      image: "assets/cover-capital-conscience.svg",
      format: "Hardcover",
      pages: 296,
      description: "Examines how founder-led Indian enterprises balance profitable growth with long-term community stewardship."
    },
    {
      id: 11,
      title: "Habits of Focus",
      author: "Neha Kapoor",
      category: "Self-Help",
      price: 329,
      originalPrice: 399,
      image: "assets/cover-habits-focus.svg",
      format: "Paperback",
      pages: 198,
      description: "A practical framework for reclaiming deep work hours, simplifying daily routines, and finishing meaningful projects."
    },
    {
      id: 12,
      title: "The Living Cell",
      author: "Prof. R. Venkatesh",
      category: "Science & Education",
      price: 699,
      originalPrice: 850,
      image: "assets/cover-living-cell.svg",
      format: "Hardcover",
      pages: 388,
      description: "A richly illustrated introduction to cellular biology, genetics, and the microscopic choreography that sustains life."
    }
  ];

  const INFO_PAGES = {
    support: {
      title: "Customer Support",
      body: "Need help with an order, book recommendation, or damaged copy? Reach our team at hello@booknest.in (Mon – Sat, 9:30 AM – 6:30 PM IST). We respond to every reader inquiry within one business day."
    },
    shipping: {
      title: "Shipping Information",
      body: "Orders are dispatched within 24 hours in plastic-free kraft mailers. Standard delivery across India takes 3–5 business days. Shipping is ₹60 per order and completely free on orders above ₹999."
    },
    privacy: {
      title: "Privacy Policy",
      body: "BookNest respects your reading privacy. Your shopping cart is stored locally in your browser, and email addresses submitted to our newsletter are used solely for our weekly literary dispatch."
    },
    terms: {
      title: "Terms & Conditions",
      body: "All prices are listed in Indian Rupees (INR) inclusive of applicable taxes. Unread books may be returned within 14 days of delivery in their original condition."
    }
  };

  const STORAGE_KEY = "booknest_cart";
  const FREE_SHIPPING_THRESHOLD = 999;
  const SHIPPING_FEE = 60;

  let cart = loadCart();
  let toastTimer = null;

  // DOM Elements
  const cartToggleBtn = document.getElementById("cart-toggle");
  const cartCloseBtn = document.getElementById("cart-close");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartCountEl = document.getElementById("cart-count");
  const cartEmptyEl = document.getElementById("cart-empty");
  const cartItemsEl = document.getElementById("cart-items");
  const cartSummaryEl = document.getElementById("cart-summary");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const cartShippingEl = document.getElementById("cart-shipping");
  const shippingHintEl = document.getElementById("shipping-hint");
  const cartTotalEl = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const cartExploreLink = document.getElementById("cart-explore-link");

  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  const filterButtons = document.querySelectorAll(".category-filter-btn");
  const categoryCards = document.querySelectorAll(".category-card");
  const bestsellersCards = document.querySelectorAll("#bestsellers-grid .book-card");
  const activeFilterLabel = document.getElementById("active-filter-label");
  const resetFilterBtn = document.getElementById("reset-filter-btn");

  const bookModal = document.getElementById("book-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalAuthor = document.getElementById("modal-author");
  const modalDescription = document.getElementById("modal-description");
  const modalFormat = document.getElementById("modal-format");
  const modalPages = document.getElementById("modal-pages");
  const modalPrice = document.getElementById("modal-price");
  const modalOriginalPrice = document.getElementById("modal-original-price");
  const modalAddCartBtn = document.getElementById("modal-add-cart");

  const infoModal = document.getElementById("info-modal");
  const infoModalClose = document.getElementById("info-modal-close");
  const infoModalTitle = document.getElementById("info-modal-title");
  const infoModalBody = document.getElementById("info-modal-body");

  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterMessage = document.getElementById("newsletter-message");
  const toastEl = document.getElementById("toast");

  function formatINR(amount) {
    return "₹" + amount.toLocaleString("en-IN");
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function findBook(bookId) {
    return BOOKS.find((book) => book.id === Number(bookId));
  }

  function addToCart(bookId) {
    const book = findBook(bookId);
    if (!book) return;

    const existing = cart.find((item) => item.id === book.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id: book.id, quantity: 1 });
    }

    saveCart();
    renderCart();
    showToast(`Added "${book.title}" to your cart.`);
  }

  function updateQuantity(bookId, delta) {
    const item = cart.find((entry) => entry.id === Number(bookId));
    if (!item) return;

    // Prevent quantity from going below 1
    const nextQuantity = Math.max(1, item.quantity + delta);
    if (nextQuantity === item.quantity) return;

    item.quantity = nextQuantity;
    saveCart();
    renderCart();
  }

  function removeFromCart(bookId) {
    cart = cart.filter((entry) => entry.id !== Number(bookId));
    saveCart();
    renderCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = String(totalItems);

    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
      cartEmptyEl.hidden = false;
      cartSummaryEl.hidden = true;
      return;
    }

    cartEmptyEl.hidden = true;
    cartSummaryEl.hidden = false;

    let subtotal = 0;

    cart.forEach((entry) => {
      const book = findBook(entry.id);
      if (!book) return;

      const lineTotal = book.price * entry.quantity;
      subtotal += lineTotal;

      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        <img class="cart-item-img" src="${book.image}" alt="${book.title} cover">
        <div class="cart-item-info">
          <p class="cart-item-title">${book.title}</p>
          <p class="cart-item-price">${formatINR(book.price)} &times; ${entry.quantity} = <strong>${formatINR(lineTotal)}</strong></p>
          <div class="cart-item-controls">
            <div class="qty-controls" role="group" aria-label="Quantity for ${book.title}">
              <button type="button" class="qty-btn qty-decrease" data-id="${book.id}" aria-label="Decrease quantity" ${entry.quantity <= 1 ? "disabled" : ""}>&minus;</button>
              <span class="qty-value">${entry.quantity}</span>
              <button type="button" class="qty-btn qty-increase" data-id="${book.id}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-btn" data-id="${book.id}">Remove</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(li);
    });

    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const grandTotal = subtotal + shipping;

    cartSubtotalEl.textContent = formatINR(subtotal);
    cartShippingEl.textContent = shipping === 0 ? "Free" : formatINR(shipping);
    shippingHintEl.textContent = shipping === 0
      ? "You unlocked free shipping!"
      : `Add ${formatINR(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping.`;
    cartTotalEl.textContent = formatINR(grandTotal);
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    cartToggleBtn.setAttribute("aria-expanded", "true");
    cartBackdrop.hidden = false;
    cartCloseBtn.focus();
  }

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    cartToggleBtn.setAttribute("aria-expanded", "false");
    cartBackdrop.hidden = true;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function applyCategoryFilter(category) {
    const showAll = !category || category === "All";

    bestsellersCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      card.hidden = !showAll && cardCategory !== category;
    });

    categoryCards.forEach((card) => {
      const btn = card.querySelector(".category-filter-btn");
      card.classList.toggle("is-active", !showAll && btn && btn.dataset.category === category);
    });

    activeFilterLabel.textContent = showAll ? "Showing: All Categories" : `Showing: ${category}`;
    resetFilterBtn.hidden = showAll;
  }

  function openBookModal(bookId) {
    const book = findBook(bookId);
    if (!book) return;

    modalImg.src = book.image;
    modalImg.alt = `Book cover of ${book.title} by ${book.author}`;
    modalCategory.textContent = book.category;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = `by ${book.author}`;
    modalDescription.textContent = book.description;
    modalFormat.textContent = book.format;
    modalPages.textContent = String(book.pages);
    modalPrice.textContent = formatINR(book.price);

    if (book.originalPrice) {
      modalOriginalPrice.textContent = formatINR(book.originalPrice);
      modalOriginalPrice.hidden = false;
    } else {
      modalOriginalPrice.textContent = "";
      modalOriginalPrice.hidden = true;
    }

    modalAddCartBtn.dataset.id = String(book.id);
    bookModal.showModal();
  }

  // Event Listeners: Cart Drawer
  cartToggleBtn.addEventListener("click", openCart);
  cartCloseBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);
  cartExploreLink.addEventListener("click", closeCart);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) {
      closeCart();
    }
  });

  cartItemsEl.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const id = target.dataset.id;
    if (!id) return;

    if (target.classList.contains("qty-increase")) {
      updateQuantity(id, 1);
    } else if (target.classList.contains("qty-decrease")) {
      updateQuantity(id, -1);
    } else if (target.classList.contains("remove-btn")) {
      removeFromCart(id);
    }
  });

  clearCartBtn.addEventListener("click", () => {
    clearCart();
    showToast("Your cart has been cleared.");
  });

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    const total = cartTotalEl.textContent;
    clearCart();
    closeCart();
    showToast(`Order placed! Total: ${total}. Thank you for reading with BookNest.`);
  });

  // Event Listeners: Add to Cart & Book Details (event delegation)
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.classList.contains("btn-add-cart")) {
      addToCart(target.dataset.id);
    } else if (target.classList.contains("btn-details")) {
      openBookModal(target.dataset.id);
    }
  });

  modalAddCartBtn.addEventListener("click", () => {
    addToCart(modalAddCartBtn.dataset.id);
    bookModal.close();
  });

  modalCloseBtn.addEventListener("click", () => bookModal.close());
  bookModal.addEventListener("click", (event) => {
    if (event.target === bookModal) bookModal.close();
  });

  // Event Listeners: Category Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;
      applyCategoryFilter(category);
      document.getElementById("bestsellers").scrollIntoView({ behavior: "smooth" });
    });
  });

  resetFilterBtn.addEventListener("click", () => applyCategoryFilter("All"));

  // Event Listeners: Mobile Navigation
  mobileMenuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Event Listeners: Footer Info Links
  document.querySelectorAll("[data-info]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const key = link.getAttribute("data-info");
      const info = INFO_PAGES[key];
      if (!info) return;

      event.preventDefault();
      infoModalTitle.textContent = info.title;
      infoModalBody.textContent = info.body;
      infoModal.showModal();
    });
  });

  infoModalClose.addEventListener("click", () => infoModal.close());
  infoModal.addEventListener("click", (event) => {
    if (event.target === infoModal) infoModal.close();
  });

  // Event Listeners: Newsletter Form Validation
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = newsletterEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    newsletterMessage.classList.remove("is-error", "is-success");

    if (!email) {
      newsletterMessage.textContent = "Please enter your email address.";
      newsletterMessage.classList.add("is-error");
      newsletterEmail.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      newsletterMessage.textContent = "Please enter a valid email address (for example, reader@example.com).";
      newsletterMessage.classList.add("is-error");
      newsletterEmail.focus();
      return;
    }

    newsletterMessage.textContent = `Thank you for subscribing, ${email}. Look out for our next Sunday dispatch.`;
    newsletterMessage.classList.add("is-success");
    newsletterForm.reset();
  });

  // Initialize Cart on Page Load
  renderCart();
})();
