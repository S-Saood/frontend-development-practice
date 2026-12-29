function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-gray-200 p-4">
      {/* Product image */}
      <div className="h-48 w-full rounded-lg bg-gray-200"></div>

      {/* Product title */}
      <div className="mt-4 h-5 w-3/4 rounded bg-gray-200"></div>

      {/* Product price */}
      <div className="mt-3 h-5 w-1/3 rounded bg-gray-200"></div>

      {/* Product rating */}
      <div className="mt-3 h-4 w-1/2 rounded bg-gray-200"></div>

      {/* Add to cart button */}
      <div className="mt-4 h-10 w-full rounded-lg bg-gray-200"></div>
    </div>
  );
}

export default ProductSkeleton;