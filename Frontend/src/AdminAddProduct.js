import { useState } from "react";

function AdminAddProduct() {

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
    ratingRate: "",
    ratingCount: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    const response = await fetch("https://localhost:7271/api/Products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      alert("Product added successfully");
    }

  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
      padding: "40px",
      color: "#e5e7eb"
    }}>

      <div style={{
        maxWidth: "500px",
        margin: "auto",
        background: "rgba(15,23,42,0.95)",
        padding: "40px",
        borderRadius: "20px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
        border: "1px solid rgba(255,255,255,0.08)"
      }}>

        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Add Product
        </h2>

        <input name="title" placeholder="Title" onChange={handleChange} style={inputStyle} />
        <br /><br />

        <input name="price" placeholder="Price" onChange={handleChange} style={inputStyle} />
        <br /><br />

        <textarea name="description" placeholder="Description" onChange={handleChange} style={inputStyle} />
        <br /><br />

        <input name="category" placeholder="Category" onChange={handleChange} style={inputStyle} />
        <br /><br />

        <input name="image" placeholder="Image URL" onChange={handleChange} style={inputStyle} />
        <br /><br />

        <button onClick={handleSubmit} style={buttonStyle}>
          Add Product
        </button>

      </div>

    </div>
  );
}

export default AdminAddProduct;

const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "#0f172a",
    color: "#fff",
    outline: "none"
};

const buttonStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "30px",
    border: "none",
    background: "linear-gradient(90deg,#38bdf8,#0ea5e9)",
    color: "#020617",
    fontWeight: "600",
    cursor: "pointer"
};