"use client";

import { useState } from "react";

const INITIAL_FORM = {
  name: "",
  category: "",
  price: "",
  inStock: true,
};

function AddProductForm({ onAddProduct }) {
  const [form, setForm] = useState(INITIAL_FORM);

  function updateField(field, value) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = form.name.trim();
    const category = form.category.trim();
    const price = Number(form.price);

    if (!name || !category || Number.isNaN(price) || price < 0) {
      return;
    }

    onAddProduct({
      name,
      category,
      price,
      inStock: form.inStock,
    });
    setForm(INITIAL_FORM);
  }

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      <h2>Add Product</h2>

      <div className="form-grid">
        <label>
          Name
          <input
            type="text"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Pear"
            required
          />
        </label>

        <label>
          Category
          <input
            type="text"
            value={form.category}
            onChange={(event) => updateField("category", event.target.value)}
            placeholder="Fruits"
            required
          />
        </label>

        <label>
          Price
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(event) => updateField("price", event.target.value)}
            placeholder="1.25"
            required
          />
        </label>
      </div>

      <div className="form-actions">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={form.inStock}
            onChange={(event) => updateField("inStock", event.target.checked)}
          />
          In stock
        </label>

        <button type="submit">Add product</button>
      </div>
    </form>
  );
}

export default AddProductForm;
