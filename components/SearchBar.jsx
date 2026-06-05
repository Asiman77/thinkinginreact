"use client";

function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange,
}) {
  return (
    <form className="search-bar">
      <label className="field-label" htmlFor="product-search">
        Search
      </label>
      <input
        id="product-search"
        type="text"
        value={filterText}
        onChange={(event) => onFilterTextChange(event.target.value)}
        placeholder="Search..."
      />

      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(event) => onInStockOnlyChange(event.target.checked)}
        />
        Only show products in stock
      </label>
    </form>
  );
}

export default SearchBar;
