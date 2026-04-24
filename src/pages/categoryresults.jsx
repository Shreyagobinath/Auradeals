import ProductCard from "../components/productcard";

function CategoryResults({ products, addToCart }) {
  return (
    <div className="p-6 bg-black text-white min-h-screen">
      <h2 className="text-2xl text-pink-400 mb-4">
        Results
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default CategoryResults;