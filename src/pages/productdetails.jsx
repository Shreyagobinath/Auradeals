import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import Navbar from "../components/navbar";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h1 className="p-10">Product not found</h1>;
  }

  return (
    <div className="p-8 max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

      {/* IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-80 object-cover rounded"
      />

      {/* DETAILS */}
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-gray-500">{product.category}</p>
        <p className="text-xl text-green-600 font-semibold">
          ₹{product.price}
        </p>

        <p className="text-gray-600">
          This is a detailed description of the product. You can customize this later.
        </p>

        <button 
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          onClick={() => navigate("/cart")}
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;