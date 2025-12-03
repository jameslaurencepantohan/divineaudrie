import { useState, useEffect } from "react";
import Link from "next/link";

export default function InventoryPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", description: "" });

  // Load products
  useEffect(() => {
    fetch("/api/inventory")
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async () => {
    if (!form.name || !form.price) return alert("Please complete all fields");

    const res = await fetch("/api/inventory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) return alert(data.error || "Failed to add product");

    setProducts([...products, data.product]);
    setForm({ name: "", price: "", description: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Inventory</h1>

      <div style={{ marginTop: "20px", marginBottom: "30px" }}>
        <input
          name="name"
          placeholder="Product name"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          style={inputStyle}
        />
        <button onClick={handleAdd} style={btnStyle}>Add</button>
      </div>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th>ID</th>
            <th>Name</th>
            <th>Price (₱)</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.description}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Link href="/dashboard" style={backBtn}>Back to Dashboard</Link>
    </div>
  );
}

const inputStyle = {
  padding: "8px",
  marginRight: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const btnStyle = {
  padding: "8px 20px",
  background: "#ddd",
  borderRadius: "6px",
  cursor: "pointer",
  border: "none",
};

const backBtn = {
  display: "inline-block",
  marginTop: "20px",
  padding: "10px 20px",
  background: "#ddd",
  borderRadius: "6px",
  textDecoration: "none",
  color: "black",
};