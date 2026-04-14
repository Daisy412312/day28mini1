import React from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();

  return (
    <div>
      <h2>Product Detail Page</h2>
      <h3>Product ID: {id}</h3>

      <Link to="/checkout">Go to Checkout</Link>
    </div>
  );
}

export default ProductDetail;