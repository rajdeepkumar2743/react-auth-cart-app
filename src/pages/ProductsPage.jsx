import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12 drop-shadow-md">🛍 Explore Top Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="relative bg-white rounded-xl shadow-xl hover:shadow-2xl transform transition duration-300 hover:-translate-y-1 p-5 flex flex-col justify-between group"
          >
            <div>
              <div className="relative overflow-hidden rounded-md bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-40 mx-auto object-contain transition-transform duration-300 ease-in-out group-hover:scale-110"
                />
                <div className="absolute top-2 right-2 bg-yellow-300 text-xs font-bold px-2 py-1 rounded-full">⭐ {product.rating?.rate}</div>
              </div>

              <div className="mt-4">
                <h2
                  className="text-lg font-bold text-gray-900 truncate"
                  title={product.title}
                >
                  {product.title}
                </h2>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">{product.description}</p>
                <p className="mt-2 text-green-600 font-bold text-xl">${product.price}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                onClick={() => addToCart(product)}
                className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-semibold py-2 rounded-lg transition duration-300"
              >
                Add to Cart
              </button>
              <button
                className="text-sm text-blue-600 hover:underline text-center"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
