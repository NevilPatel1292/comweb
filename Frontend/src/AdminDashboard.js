import { useState, useEffect } from "react";

function AdminDashboard() {

    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        ratingRate: "",
        ratingCount: ""
    });

    const [products, setProducts] = useState([]);

    const admin = JSON.parse(localStorage.getItem("admin"));

    useEffect(() => {
        fetch("https://localhost:7271/api/Products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    if (!admin) {
        return <h2 style={{ textAlign: "center" }}>Access Denied</h2>;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {

        const response = await fetch("https://localhost:7271/api/Admin/add-product", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            alert("Product added");

            setFormData({
                title: "",
                price: "",
                description: "",
                category: "",
                image: "",
                ratingRate: "",
                ratingCount: ""
            });
        }
    };

    const deleteProduct = async (id) => {

        const response = await fetch(`https://localhost:7271/api/Products/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            setProducts(products.filter(p => p.id !== id));
        }

    };

    const handleLogout = () => {
        localStorage.removeItem("admin");
        window.location.href = "/admin-login";
    };

    return (
        <div style={{ padding: "40px" }}>

            <h2>Admin Dashboard</h2>

            <button onClick={handleLogout}>Logout</button>

            <h3>Add Product</h3>

            <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
            <br /><br />

            <input name="price" placeholder="Price" value={formData.price} onChange={handleChange} />
            <br /><br />

            <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
            <br /><br />

            <input name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} />
            <br /><br />

            <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
            <br /><br />

            <button onClick={handleSubmit}>Add Product</button>

            <h3>Products</h3>

            {products.map(p => (
                <div key={p.id} style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>

                    <p>{p.title}</p>
                    <p>₹ {p.price}</p>

                    <button onClick={() => deleteProduct(p.id)}>
                        Delete
                    </button>

                </div>
            ))}

        </div>
    );
}

export default AdminDashboard;