import { useNavigate } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      {/* IMAGE */}
      <div
      onClick={()=> navigate(`/product/${product.id}`)} 
      className="w-full h-40 sm:h-48 md:h-52 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
          onError={(e) => {
            e.target.src = "https://picsum.photos/300";
          }}
        />
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-sm sm:text-base text-pink-700 font-semibold line-clamp-1">
          {product.name}
        </h2>

        <p className="text-pink-600 text-xs sm:text-sm">
          {product.category}
        </p>

        <p className="text-lg font-semibold text-green-600">
          ₹{product.price}
        </p>

        <button
          onClick={(e) =>
            e.stopPropagation() ||
             addToCart(product)}
          className="mt-2 bg-pink-500 text-white text-sm sm:text-base py-1.5 rounded hover:bg-pink-400 transition"
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;