const API_URL = "https://fakestoreapi.com/products";

const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const resetButton = document.getElementById("reset");
const loading = document.getElementById("loading");

let allProducts = [];
let filteredProducts = [];

const fetchProducts = () => {
  loading.style.display = "block";

  fetch(API_URL)
    .then((response) => response.json())
    .then((data) => {
      allProducts = data;
      filteredProducts = [...allProducts];
      displayProducts(filteredProducts);
      loadCategories(allProducts);
      updateChart(filteredProducts);
      loading.style.display = "none";
    })
    .catch((error) => {
      console.error(error);
      loading.innerHTML =
        "<h3 class='text-danger'>Failed to Load Products</h3>";
    });
};

const displayProducts = (products) => {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    productsContainer.innerHTML =
      "<div class='col-12'><div class='alert alert-danger'>No Products Found</div></div>";
    return;
  }

  products.forEach((product) => {
    productsContainer.innerHTML += `
<div class="col-lg-3 col-md-4 col-sm-6 mb-4">
<div class="card shadow h-100">

<img src="${product.image}" class="card-img-top" alt="${product.title}">

<div class="card-body">

<h5 class="card-title">
${product.title.length > 40 ? product.title.substring(0, 40) + "..." : product.title}
</h5>

<p class="category">${product.category}</p>

<p class="description">
${product.description.length > 100 ? product.description.substring(0, 100) + "..." : product.description}
</p>

<h4 class="price">$${product.price}</h4>

<p class="rating">
⭐ ${product.rating.rate} (${product.rating.count} Reviews)
</p>

</div>

</div>
</div>
`;
  });
};

const loadCategories = (products) => {
  const categories = [...new Set(products.map((product) => product.category))];

  categories.forEach((category) => {
    categorySelect.innerHTML += `
<option value="${category}">
${category}
</option>
`;
  });
};

const applyFilters = () => {
  const keyword = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  filteredProducts = [...allProducts];

  if (keyword !== "") {
    filteredProducts = filteredProducts.filter((product) =>
      product.title.toLowerCase().includes(keyword),
    );
  }

  if (category !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category,
    );
  }

  if (sortSelect.value === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortSelect.value === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  displayProducts(filteredProducts);
  updateChart(filteredProducts);
};

searchInput.addEventListener("keyup", applyFilters);
categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

resetButton.addEventListener("click", () => {
  searchInput.value = "";
  categorySelect.value = "all";
  sortSelect.value = "default";

  filteredProducts = [...allProducts];

  displayProducts(filteredProducts);
  updateChart(filteredProducts);
});

fetchProducts();
