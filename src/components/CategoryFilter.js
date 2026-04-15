import React from "react";

function CategoryFilter({ setCategory }) {
  return (
    <div className="filters">
      <button onClick={() => setCategory("All")}>All</button>
      <button onClick={() => setCategory("Articles")}>Articles</button>
      <button onClick={() => setCategory("Whitepapers")}>Whitepapers</button>
      <button onClick={() => setCategory("Case Studies")}>Case Studies</button>
      <button onClick={() => setCategory("Strategy Papers")}>Strategy Papers</button>
      <button onClick={() => setCategory("News and Media")}>News & Media</button>
      <button onClick={() => setCategory("Newsletter")}>Newsletter</button>
    </div>
  );
}

export default CategoryFilter;