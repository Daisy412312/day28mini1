import React from "react";
import { Link } from "react-router-dom";

function ProductList() {
  return (
    <div>
      <h2>Product List</h2>

      <ul>
        <li><Link to="/products/1">Product 1</Link></li>
        <li><Link to="/products/2">Product 2</Link></li>
        <li><Link to="/products/3">Product 3</Link></li>
      </ul>

      <Link to="/checkout">Go to Checkout</Link>
    </div>
  );
}

export default ProductList;