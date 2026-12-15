import { PRODUCTS } from "../data/products";

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProducts(category = "") {
  await delay(350);
  if (!category || category === "all") {
    return PRODUCTS;
  }
  return PRODUCTS.filter(
    (item) =>
      item.category && item.category.toLowerCase() === category.toLowerCase(),
  );
}

export async function fetchProductById(id) {
  await delay(250);
  const product = PRODUCTS.find((item) => String(item.id) === String(id));
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
}

export async function searchProducts(query = "") {
  await delay(250);
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(
    (item) =>
      item.name?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q) ||
      item.tailText?.toLowerCase().includes(q) ||
      item.handleStyle?.toLowerCase().includes(q),
  );
}

export async function fetchCategories() {
  await delay(150);
  const uniqueCategories = [
    ...new Set(PRODUCTS.map((item) => item.category).filter(Boolean)),
  ];
  return uniqueCategories;
}
