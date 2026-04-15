import React from "react";
import products from "../data/products";

import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import ProductList from "./ProductList";

function LatestContent({
  search,
  setSearch,
  category,
  setCategory,
  loading,
}) {
  const searchText = search.toLowerCase().trim();

  const filteredProducts = products.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText);

    const matchCategory =
      category === "All" || item.category === category;

    return searchText ? matchSearch : matchCategory;
  });

  return (
    <div>

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter setCategory={setCategory} />

      <div className="content">
        {loading ? (
          <p className="state">Loading...</p>
        ) : filteredProducts.length > 0 ? (
          <ProductList products={filteredProducts} />
        ) : (
          <p className="state">No results found</p>
        )}
      </div>

    </div>
  );
}

export default LatestContent;