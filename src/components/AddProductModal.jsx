import React, { useState, useEffect } from "react";

export default function AddProductModal({ onClose, onSave, existingProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

 
  useEffect(() => {
    if (existingProduct) {
      setName(existingProduct.name);
      setPrice(existingProduct.price);
      setQuantity(existingProduct.quantity);
    }
  }, [existingProduct]);

  const handleSave = () => {
    if (!name || !price || !quantity) {
      alert("Please fill all fields");
      return;
    }
    onSave({
      name,
      price: Number(price),
      quantity: Number(quantity),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-xl mb-4 text-black ">
          {existingProduct ? "Edit Phone" : "Add New Phone"}
        </h2>

        <input
          type="text"
          placeholder="Enter Phone Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border placeholder-black text-black p-2 mb-3"
        />

        <input
          type="number"
          placeholder="Enter Phone Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-2 placeholder-black text-black mb-3"
        />

        <input
          type="number"
          placeholder="Enter Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full border p-2 placeholder-black text-black mb-3"
        />

        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 placeholder-black text-black bg-gray-300 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2  bg-blue-500 text-white rounded"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}