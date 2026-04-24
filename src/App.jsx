import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import CategoryBar from "./components/CategoryBar";

import Home from "./pages/home";
import ProductDetails from "./pages/productdetails";
import Cart from "./pages/cart";
import CategoryResults from "./pages/categoryresults";

import products from "./data/products";

function App() {
  const [cart, setCart] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");

  const categoryData = {
    Fashion: ["Tops", "Jeans", "Jackets", "Shirts", "Skirts"],
    Makeup: ["Eye makeup palette", "Lipstick", "Eyeliner", "Concealer", "Foundation", "Compact powder", "Lip liner", "highlighter", "setting spray"],
    Skincare: ["Toner", "exfoliating face wash", "moisturizer", "sunscreen", "lip balm", "face masks", "serums"],
    Bags: ["Clutches", "Handbags", "Shoulder bags", "Travel bags", "School bags"],
    Footwear: ["Heels", "Shoes & sneakers", "School shoes", "Sandals and house wear slippers"],
    Accessories: ["Earrings", "Rings", "Bracelets", "Anklets"],
    Toys: ["Soft plushies","Cars for boys","Barbie dolls","Stress relievers","Keychains"],
    Gadgets: ["Smartphones","Laptops","Tablets","Headphones","watches"],
    Groceries: ["Vegetables", "Fruits", "Cereals", "Snacks", "Container lids", "Spice powders", "Sugar", "Pancakes batter", "Imported snacks and frozen products", "Washing soap and powder"]
  };

  const addToCart = (product) => {
  setCart((prev) => {
    const existing = prev.find((item) => item.id === product.id);

    if (existing) {
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
    }

    return [...prev, { ...product, qty: 1 }];
  });
};

  // 🔥 FILTER LOGIC
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) =>
            p.category === selectedCategory &&
            (selectedSubCategory === "All" ||
              p.subcategory === selectedSubCategory)
        );

  return (
    <div className="w-full min-h-screen bg-black text-white">

      {/* 🔥 GLOBAL HEADER */}
      <div className="sticky top-0 z-50">
        <Navbar cartCount={cart.length} />

        <CategoryBar
          categoryData={categoryData}
          setSelectedCategory={setSelectedCategory}
          setSelectedSubCategory={setSelectedSubCategory}
        />
      </div>

      {/* 📄 ROUTES */}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={filteredProducts}
              addToCart={addToCart}
            />
          }
        />
        <Route
          path="/product/:id"
          element={<ProductDetails setCart={setCart} />}
        />
        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart}/>}
        />
        <Route
          path="/category"
          element={
            <CategoryResults
              products={filteredProducts}
              addToCart={addToCart}
            />
          }
        />
      </Routes>

    </div>
  );
}

export default App;