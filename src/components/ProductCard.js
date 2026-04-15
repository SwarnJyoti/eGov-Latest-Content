import React from "react";

function ProductCard({ product }) {
  return (
    <div className="card">

      <img src={product.image} alt={product.name} />

      <div className="card-body">

        <span className="tag">{product.category}</span>

        <h3>{product.name}</h3>

        <div className="card-bottom">
          <span className="price">{product.price}</span>
          <button>View</button>
        </div>

      </div>

    </div>
  );
}

export default ProductCard;





