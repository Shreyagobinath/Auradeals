import React from "react";

function Cart({ cart, setCart }) {

  // ➕ Increase quantity
  const increaseQty = (index) => {
    const updated = [...cart];
    updated[index].qty += 1;
    setCart(updated);
  };

  // ➖ Decrease quantity
  const decreaseQty = (index) => {
    const updated = [...cart];
    if (updated[index].qty > 1) {
      updated[index].qty -= 1;
      setCart(updated);
    }
  };

  // ❌ Remove item
  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };

  // 💰 Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-3xl text-pink-400 mb-6">
        Your Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <p className="text-gray-400">Your cart is empty</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {/* 🛍️ ITEMS */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-gray-900 p-4 rounded-xl"
              >
                <img
                  src={item.image}
                  className="w-20 h-20 object-cover rounded"
                />

                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-pink-400">₹{item.price}</p>

                  {/* 🔢 QUANTITY */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(index)}
                      className="px-2 bg-gray-700 rounded"
                    >
                      -
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => increaseQty(index)}
                      className="px-2 bg-gray-700 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* ❌ REMOVE */}
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 hover:text-red-400"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* 💳 SUMMARY */}
          <div className="bg-gray-900 p-6 rounded-xl h-fit">
            <h2 className="text-xl mb-4 text-pink-400">
              Order Summary
            </h2>

            <div className="flex justify-between mb-2">
              <span>Total Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between mb-4">
              <span>Total Price</span>
              <span>₹{total}</span>
            </div>

            <button className="w-full bg-pink-500 py-2 rounded hover:bg-pink-600">
              Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;