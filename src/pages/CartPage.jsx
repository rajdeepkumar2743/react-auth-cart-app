import React from 'react';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-10">🛒 Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center mt-16">
          <img
            src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
            alt="Empty cart"
            className="w-40 h-40 mb-4 opacity-70"
          />
          <p className="text-lg text-gray-600">Your cart is empty. Go grab something! 🎁</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-xl rounded-xl p-5 flex flex-col justify-between hover:shadow-2xl transition duration-300"
            >
              <div className="flex items-start gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-24 w-24 object-contain rounded"
                />
                <div className="flex-1">
                  <h2 className="text-md font-bold text-gray-800 truncate" title={item.title}>
                    {item.title}
                  </h2>
                  <p className="text-green-600 font-semibold text-lg mt-1">${item.price.toFixed(2)}</p>
                  <p className="text-gray-500 text-sm mt-1">Qty: 1</p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="mt-4 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white font-semibold py-2 px-4 rounded transition duration-300"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CartPage;
