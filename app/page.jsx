"use client";

import { useMemo, useState } from "react";
import AddProductForm from "../components/AddProductForm";
import ProductTable from "../components/ProductTable";
import SearchBar from "../components/SearchBar";

const INITIAL_PRODUCTS = [
  { id: 1, name: "Apple", category: "Fruits", price: 1.0, inStock: true },
  { id: 2, name: "Dragonfruit", category: "Fruits", price: 3.5, inStock: true },
  {
    id: 3,
    name: "Passionfruit",
    category: "Fruits",
    price: 2.75,
    inStock: false,
  },
  { id: 4, name: "Spinach", category: "Vegetables", price: 1.5, inStock: true },
  {
    id: 5,
    name: "Pumpkin",
    category: "Vegetables",
    price: 4.0,
    inStock: false,
  },
  { id: 6, name: "Peas", category: "Vegetables", price: 0.99, inStock: true },
];

function getVisibleProducts(products, filterText, inStockOnly, sortDirection) {
  const normalizedFilter = filterText.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(normalizedFilter);
    const matchesStock = !inStockOnly || product.inStock;

    return matchesName && matchesStock;
  });

  if (sortDirection === "default") {
    return filteredProducts;
  }

  return [...filteredProducts].sort((a, b) => {
    if (sortDirection === "asc") {
      return a.price - b.price;
    }

    return b.price - a.price;
  });
}

export default function Home() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortDirection, setSortDirection] = useState("default");

  const visibleProducts = useMemo(
    () => getVisibleProducts(products, filterText, inStockOnly, sortDirection),
    [products, filterText, inStockOnly, sortDirection],
  );

  function handleAddProduct(product) {
    setProducts((currentProducts) => [
      ...currentProducts,
      {
        ...product,
        id: Date.now(),
      },
    ]);
  }

  function handleSortToggle() {
    setSortDirection((currentDirection) => {
      if (currentDirection === "default") {
        return "asc";
      }

      if (currentDirection === "asc") {
        return "desc";
      }

      return "default";
    });
  }

  const sortLabel =
    sortDirection === "default"
      ? "Default order"
      : sortDirection === "asc"
        ? "Price: low to high"
        : "Price: high to low";

  return (
    <main className="page">
      <section className="product-panel" aria-labelledby="page-title">
        <header className="page-header">
          <div>
            <p className="eyebrow">Lab 7.08</p>
            <h1 id="page-title">Product Table</h1>
          </div>
          <button className="sort-button" type="button" onClick={handleSortToggle}>
            {sortLabel}
          </button>
        </header>

        <SearchBar
          filterText={filterText}
          inStockOnly={inStockOnly}
          onFilterTextChange={setFilterText}
          onInStockOnlyChange={setInStockOnly}
        />

        <ProductTable products={visibleProducts} />

        <p className="product-count">
          Showing {visibleProducts.length} of {products.length} products
        </p>

        <AddProductForm onAddProduct={handleAddProduct} />
      </section>
    </main>
  );
}
