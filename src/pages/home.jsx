import React from "react";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹1999",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹2999",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 3,
    name: "Sneakers",
    price: "₹1499",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 4,
    name: "Backpack",
    price: "₹999",
    image: "https://via.placeholder.com/200",
  },
];

function Home({ products , addToCart}) {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white min-h-screen">

      {/* 🔥 HERO SECTION */}
      <div className="bg-gradient-to-r from-black via-purple-900 to-black p-10 text-center">
        <h1 className="text-4xl font-bold text-pink-400">
          Big Deals Today 🔥
        </h1>
        <p className="text-gray-300 mt-2">
          Up to 70% OFF on top products
        </p>
        <button className="mt-4 px-6 py-2 bg-pink-500 rounded-full hover:bg-pink-600">
          Shop Now
        </button>
      </div>

      {/* 🛒 MOST BOUGHT */}
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4 text-pink-400">
          Most Bought Products
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-gray-900 rounded-xl p-4 shadow hover:shadow-pink-500/30 transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-cover rounded"
              />

              <h3 className="mt-2 font-semibold">{item.name}</h3>
              <p className="text-pink-400">{item.price}</p>

              <button 
                className="mt-2 w-full bg-pink-500 py-1 rounded hover:bg-pink-600"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Home;