import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar({ cartCount }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  return (
   <nav className="flex items-center px-6 py-2 bg-white border-b border-gray-200">

  {/* LEFT - LOGO */}
  <div className="flex-1 flex justify-start">
    <div
      onClick={() => navigate("/")}
      className="flex flex-col items-center cursor-pointer leading-none"
    >
      
      <span className="text-xs font-bold tracking-widest text-gray-600 uppercase">
        AURA
      </span>
      <span className="text-[10px] italic text-pink-500 -mt-1">
        deals
      </span>
    </div>
  </div>

  {/* 🔍 CENTER - SEARCH */}
  <div className="flex-1 flex justify-center">
    <div className="w-full max-w-xl relative">
      <input
        type="text"
        placeholder="Search for products..."
        className="w-full px-4 py-1 placeholder-pink-400 bg-transparent rounded border border-pink-300 focus:outline-none focus:ring-1 focus:ring-pink-400"
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
    🔍
  </span>
    </div>
  </div>

  {/* RIGHT - CART */}
  <div className="flex-1 flex justify-end">
    <div className="relative">
      <button
        className="bg-black text-white px-4 py-1 rounded"
        onClick={() => navigate("/cart")}
      >
        Cart
      </button>

      <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-2 rounded">
        {cartCount}
      </span>
    </div>
  </div>

</nav>
  );
}

export default Navbar;