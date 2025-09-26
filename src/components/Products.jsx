import React, { useEffect, useState } from 'react'

const Products = () => {
  const [products, setProducts] = useState([]);

  async function fetchData() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Grid Layout */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="card bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="flex items-center justify-center h-56 bg-gray-100">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 object-contain p-4"
              />
            </div>
            <div className="p-4 flex flex-col justify-between h-40">
              <h2 className="text-sm font-semibold line-clamp-2">{product.title}</h2>
              <p className="text-lg font-bold text-yellow-600">${product.price}</p>
              <button className="mt-2 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition-colors">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
