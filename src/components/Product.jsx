import React from "react";

const Product = ({ product }) => {
  const placeholderImage = `https://placehold.co/400x300/png || 'Product')}`;

  const imageUrl =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images[0]
      : placeholderImage;

  const categoryName = product.category?.name || product.category || "General";
  return (
    <div className="bg-white rounded-xl shadow-xl border  border-gray-100 overflow-hidden transform transition duration-500 hover:shadow-gray-400 hover:-translate-y-1 p-1">
      <img
        className="w-full h-50 object-cover p-4"
        src={imageUrl}
        alt={product.title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = placeholderImage;
        }}
      />

      <div className="w-full px-4 pb-4">
        <h3 className="text-md text-gray-600 font-bold truncate mb-2 text-left">
          {product.title}
        </h3>
        <p className="text-2xl text-blue-600 font-bold  text-left">
          ${product.price !== undefined ? product.price.toFixed(2) : "N/A"}
        </p>
        <div className="flex justify-start items-center text-sm mt-4">
          <span className="bg-gray-200 text-indigo-600 px-3 py-1 rounded-2xl font-medium">
            {categoryName}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product;
