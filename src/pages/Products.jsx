// src/pages/Products.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

function Products() {
  const [search, setSearch] = useState("");

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Products</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="products-grid">
        {filtered.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <Link to={`/product/${product.id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Products;