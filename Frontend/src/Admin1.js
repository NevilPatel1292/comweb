import { useState } from "react";

function Admin1() {

    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        rating: "",
        ratingCount: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            setMessage("");

            const response = await fetch("https://localhost:7271/api/Products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: formData.title,
                    price: Number(formData.price),
                    description: formData.description,
                    category: formData.category,
                    image: formData.image,
                    ratingRate: Number(formData.rating),     // ✅ MATCHES DB
                    ratingCount: Number(formData.ratingCount) // ✅ MATCHES DB
                })
            });

            if (!response.ok) {
                throw new Error("Failed to add product");
            }

            setMessage("✅ Product added successfully!");

            setFormData({
                title: "",
                price: "",
                description: "",
                category: "",
                image: "",
                rating: "",
                ratingCount: ""
            });

        } catch (error) {
            setMessage("❌ Error adding product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
            padding: "20px"
        }}>

            <div style={{
                width: "100%",
                maxWidth: "420px",
                background: "rgba(15,23,42,0.95)",
                padding: "40px",
                borderRadius: "20px",
                boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#e5e7eb"
            }}>

                <h2 style={{
                    textAlign: "center",
                    marginBottom: "30px",
                    fontWeight: "600"
                }}>
                    Add Items 🛒
                </h2>

                {["title","price","description","category","image","rating","ratingCount"].map((field) => (
                    <div key={field} style={{ marginBottom: "20px" }}>
                        <label style={{ fontSize: "14px", textTransform: "capitalize" }}>
                            {field}
                        </label>

                        {field === "description" ? (
                            <textarea
                                name={field}
                                value={formData[field]}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        ) : (
                            <input
                                type={field.includes("price") || field.includes("rating") ? "number" : "text"}
                                name={field}
                                value={formData[field]}
                                onChange={handleChange}
                                style={inputStyle}
                            />
                        )}
                    </div>
                ))}

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "14px",
                        borderRadius: "30px",
                        border: "none",
                        background: "linear-gradient(90deg,#38bdf8,#0ea5e9)",
                        color: "#020617",
                        fontWeight: "600",
                        fontSize: "15px",
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Adding..." : "Add Item"}
                </button>

                {message && (
                    <p style={{ marginTop: "15px", textAlign: "center" }}>
                        {message}
                    </p>
                )}

            </div>
        </div>
    );
}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "#0f172a",
    color: "#fff",
    outline: "none"
};

export default Admin1;