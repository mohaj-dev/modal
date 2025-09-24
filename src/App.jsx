import React, { useState, useEffect } from "react";
import AddProductModal from "./components/AddProductModal";

export default function App() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("products");
    if (stored) {
      setProducts(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const deleteProduct = (index) => {
    const updated = [...products];
    updated.splice(index, 1);
    setProducts(updated);
  };

  const addProduct = (product) => {

    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = product;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts([...products, product]);
    }
  };

  return (
    <div className="p-5">
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => {
          setEditIndex(null); 
          setShowModal(true);
        }}
      >
        Add New Product
      </button>

      <table className="w-full mt-5 border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border text-black px-4 py-2">#</th>
            <th className="border text-black px-4 py-2">Phone Name</th>
            <th className="border text-black px-4 py-2">Phone Price</th>
            <th className="border text-black px-4 py-2">Phone Quantity</th>
            <th className="border text-black px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">{index + 1}</td>
              <td className="border px-4 py-2">{p.name}</td>
              <td className="border px-4 py-2">{p.price}</td>
              <td className="border px-4 py-2">{p.quantity}</td>
              <td className="border px-4 py-2 space-x-2">
                <button
                  onClick={() => {
                    setEditIndex(index);
                    setShowModal(true);
                  }}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(index)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <AddProductModal
          onClose={() => {
            setShowModal(false);
            setEditIndex(null);
          }}
          onSave={addProduct}
          existingProduct={editIndex !== null ? products[editIndex] : null} // new
        />
      )}
    </div>
  );
}