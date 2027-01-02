import React from 'react'

const ProductCard = ({ title, price, description, category, image }) => {
  return (
    <div className="max-w-sm rounded-lg border border-gray-200 bg-white p-5 shadow-md">
      <img
        src={image}
        alt={title}
        className="mb-4 h-48 w-full object-contain"
      />
      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-800">
        {category}
      </span>
      <h2 className="mt-3 text-lg font-bold text-gray-900 line-clamp-1">
        {title}
      </h2>
      <p className="mt-2 text-sm text-gray-600 line-clamp-3">
        {description}
      </p>
      <div className="mt-4">
        <span className="text-xl font-bold text-gray-900">
          ${price}
        </span>
      </div>
    </div>
  )
}

export default ProductCard
