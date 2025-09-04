import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiShoppingCart, FiLogOut, FiBox } from 'react-icons/fi';

function Navbar() {
  const { cartItems } = useCart();
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Left Side - Brand + Links */}
        <div className="flex items-center gap-6 text-lg font-medium">
          <Link
            to="/products"
            className="text-2xl font-extrabold hover:text-yellow-300 transition duration-300"
          >
            🛍️ ShopEase
          </Link>

          {isAuthenticated && (
            <>
              <Link
                to="/products"
                className="flex items-center gap-1 hover:text-yellow-300 transition duration-200"
              >
                <FiBox /> Products
              </Link>
              <Link
                to="/cart"
                className="flex items-center gap-1 relative hover:text-yellow-300 transition duration-200"
              >
                <FiShoppingCart />
                Cart
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-xs rounded-full px-2 py-0.5 animate-pulse">
                    {cartItems.length}
                  </span>
                )}
              </Link>
            </>
          )}
        </div>

        {/* Right Side - Logout */}
        {isAuthenticated && (
          <button
            onClick={logout}
            className="flex items-center gap-1 bg-red-500 hover:bg-red-600 transition px-3 py-1.5 rounded-lg text-sm font-semibold"
          >
            <FiLogOut />
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
