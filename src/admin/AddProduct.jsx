import React, { useEffect, useState } from "react";

const AddProduct = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image1: "",
    image2: "",
  });

  // Fetch all products
  const fetchProducts = () => {
    fetch("http://localhost:8080/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setProducts(data.data);
        }
      })
      .catch((err) => console.error("Error fetching products:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8080/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        price: parseFloat(formData.price), // ensure price is number
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFormData({
            name: "",
            price: "",
            description: "",
            category: "",
            image1: "",
            image2: "",
          });
          fetchProducts(); 
        } else {
          alert("Failed to add product: " + data.message);
        }
      })
      .catch((err) => console.error("Error creating product:", err));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-8">Product Manager</h1>

      {/* Add Product Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-6 max-w-xl mx-auto mb-10"
      >
        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>

        <div className="grid gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Product Name"
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="number"
            name="price"
            value={formData.price}
            placeholder="Price"
            onChange={handleChange}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            name="description"
            value={formData.description}
            placeholder="Description"
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="category"
            value={formData.category}
            placeholder="Category"
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="image1"
            value={formData.image1}
            placeholder="Image 1 URL"
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="image2"
            value={formData.image2}
            placeholder="Image 2 URL"
            onChange={handleChange}
            className="border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-4 bg-pink-600 text-white py-2 rounded hover:bg-pink-500"
        >
          Add Product
        </button>
      </form>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-lg p-4 flex flex-col"
          >
            <div className="flex justify-center gap-2 mb-4">
              {product.image1 && (
                <img
                  src={product.image1}
                  alt={product.name}
                  className="w-28 h-28 object-cover rounded-lg border"
                />
              )}
              {product.image2 && (
                <img
                  src={product.image2}
                  alt={product.name}
                  className="w-28 h-28 object-cover rounded-lg border"
                />
              )}
            </div>
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-500 text-sm">{product.description}</p>
            <p className="mt-2 font-bold text-pink-600">${product.price}</p>
            <p className="text-xs text-gray-400">
              Category: {product.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddProduct;
