document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Wireless Headphones", category: "Electronics", price: 59.99, rating: 4.4, img: "https://picsum.photos/seed/1/400/300" },
    { id: 2, name: "Coffee Mug", category: "Home", price: 9.99, rating: 4.1, img: "https://picsum.photos/seed/2/400/300" },
    { id: 3, name: "Mechanical Keyboard", category: "Electronics", price: 129.99, rating: 4.8, img: "https://picsum.photos/seed/3/400/300" },
    { id: 4, name: "Running Shoes", category: "Fashion", price: 79.99, rating: 4.2, img: "https://picsum.photos/seed/4/400/300" },
    { id: 5, name: "Notebook Pack", category: "Stationery", price: 12.49, rating: 4.0, img: "https://picsum.photos/seed/5/400/300" },
    { id: 6, name: "Bluetooth Speaker", category: "Electronics", price: 39.99, rating: 4.3, img: "https://picsum.photos/seed/6/400/300" },
    { id: 7, name: "T-Shirt", category: "Fashion", price: 19.99, rating: 4.0, img: "https://picsum.photos/seed/7/400/300" },
    { id: 8, name: "Desk Lamp", category: "Home", price: 24.99, rating: 4.5, img: "https://picsum.photos/seed/8/400/300" }
  ];

  const categorySelect = document.getElementById("category");
  const sortSelect = document.getElementById("sort");
  const searchInput = document.getElementById("search");
  const grid = document.getElementById("productGrid");

  // Populate categories
  const categories = ["all", ...Array.from(new Set(products.map(p => p.category)))];
  categories.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c[0].toUpperCase() + c.slice(1);
    categorySelect.appendChild(opt);
  });

  function render(list) {
    grid.innerHTML = "";
    if (list.length === 0) {
      grid.innerHTML = "<p>No products found.</p>";
      return;
    }
    list.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${p.img}" alt="${escapeHtml(p.name)}">
        <h4>${escapeHtml(p.name)}</h4>
        <p>${escapeHtml(p.category)}</p>
        <div class="meta">
          <div class="price">$${p.price.toFixed(2)}</div>
          <div class="rating">${p.rating} ★</div>
        </div>
        <div class="actions">
          <button class="btn" data-id="${p.id}">Add</button>
          <button class="btn-outline" data-id="${p.id}">Details</button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c]));
  }

  function applyFilters() {
    const search = searchInput.value.trim().toLowerCase();
    const cat = categorySelect.value;
    let result = products.filter(p => {
      const matchesCat = cat === "all" ? true : p.category === cat;
      const matchesSearch = p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search);
      return matchesCat && matchesSearch;
    });

    // sorting
    const sort = sortSelect.value;
    if (sort === "price-asc") result.sort((a,b)=>a.price-b.price);
    else if (sort === "price-desc") result.sort((a,b)=>b.price-a.price);
    else if (sort === "rating-desc") result.sort((a,b)=>b.rating-a.rating);
    else if (sort === "name-asc") result.sort((a,b)=>a.name.localeCompare(b.name));

    render(result);
  }

  // events
  categorySelect.addEventListener("change", applyFilters);
  sortSelect.addEventListener("change", applyFilters);
  searchInput.addEventListener("input", debounce(applyFilters, 250));

  // initial render
  render(products);

  // helpers
  function debounce(fn, wait) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }
});
