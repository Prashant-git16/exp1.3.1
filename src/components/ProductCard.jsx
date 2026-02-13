function ProductCard({ name, price, inStock }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 w-72 transition hover:shadow-xl hover:-translate-y-2">

      {/* Image Placeholder */}
      <div className="bg-gray-200 h-40 rounded-xl mb-4 flex items-center justify-center">
        <div className="w-20 h-20 bg-gray-300 rounded-lg"></div>
      </div>

      {/* Product Title */}
      <h2 className="text-xl font-semibold">{name}</h2>

      {/* Price */}
      <p className="text-lg font-bold mt-2">${price}</p>

      {/* Stock Status (Conditional Rendering) */}
      {inStock ? (
        <span className="inline-block mt-3 px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
          In Stock
        </span>
      ) : (
        <span className="inline-block mt-3 px-4 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
          Out of Stock
        </span>
      )}

    </div>
  );
}

export default ProductCard;
