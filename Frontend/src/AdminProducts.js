import { useEffect, useState } from "react";

function AdminProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://localhost:7271/api/Products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const deleteProduct = async (id) => {

    const response = await fetch(`https://localhost:7271/api/Products/${id}`, {
      method: "DELETE"
    });

    if (response.ok) {
      setProducts(products.filter(p => p.id !== id));
    }

  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
      padding: "40px",
      color: "#e5e7eb"
    }}>

      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Manage Products
      </h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>

        {products.map(p => (

          <div key={p.id} style={{
            width: "220px",
            margin: "15px",
            padding: "20px",
            background: "rgba(15,23,42,0.95)",
            borderRadius: "15px",
            border: "1px solid rgba(255,255,255,0.08)",
            textAlign: "center"
          }}>

            <div style={{
              height: "150px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.03)",
              borderRadius: "12px",
              padding: "10px"
            }}>
              <img
                src={p.image}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain"
                }}
              />
            </div>
            <p>{p.title}</p>
            <p style={{ color: "#38bdf8" }}>₹ {p.price}</p>

            <button
              onClick={() => deleteProduct(p.id)}
              style={buttonStyle}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminProducts;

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