import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-wrapper">
      <input
        type="text"
        placeholder="Search articles, whitepapers...."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;