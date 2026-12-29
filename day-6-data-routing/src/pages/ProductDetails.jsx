import React from "react";
import { useParams } from "react-router";

const ProductDetails = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Product Details</h1>

      <p className="mt-4 text-gray-700">
        Product ID: <span className="font-semibold">{id}</span>
      </p>
    </div>
  );
};

export default ProductDetails;