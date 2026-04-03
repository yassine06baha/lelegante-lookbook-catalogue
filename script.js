const products = [
  { name: "Robe Satin Beige", category: "robe", size: "S/M/L", price: "49€" },
  { name: "Ensemble Élégance Noire", category: "ensemble", size: "M/L", price: "65€" },
  { name: "Sac Minimal Chic", category: "accessoire", size: "Unique", price: "29€" },
  { name: "Robe Longue Rose Nude", category: "robe", size: "S/M", price: "55€" },
  { name: "Ensemble Lin Ivoire", category: "ensemble", size: "M/L/XL", price: "59€" },
  { name: "Ceinture Dorée Fine", category: "accessoire", size: "Unique", price: "15€" }
];

const productsContainer = document.getElementById("products");
const buttons = document.querySelectorAll(".filter-btn");

function renderProducts(filter = "all") {
  productsContainer.innerHTML = "";

  const filtered = filter === "all"
    ? products
    : products.filter(product => product.category === filter);

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="image"></div>
      <div class="content">
        <h3>${product.name}</h3>
        <div class="meta">Catégorie : ${product.category} | Tailles : ${product.size}</div>
        <div class="price">${product.price}</div>
      </div>
    `;
    productsContainer.appendChild(card);
  });
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

renderProducts();
