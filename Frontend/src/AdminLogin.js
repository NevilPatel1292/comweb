import { useState } from "react";
import { useNavigate } from "react-router-dom";



function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {

            const response = await fetch("https://localhost:7271/api/Admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: "Nevil",
                    email: email,
                    password: password
                })
            });

            const data = await response.json();
            console.log(email, password);

            console.log("Response:", data);   // for debugging

            if (!response.ok) {
                alert(data.message || "Login failed");
                return;
            }

            localStorage.setItem("admin", JSON.stringify(data));

            alert("Admin login successful");

            navigate("/admin");

        } catch (error) {
            console.error(error);
            alert("Server error");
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
                    Admin Login 🔐
                </h2>

                {/* EMAIL */}
                <div style={{ marginBottom: "20px" }}>
                    <label style={{ fontSize: "14px" }}>Admin Email</label>

                    <input
                        type="email"
                        placeholder="Enter admin email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={inputStyle}
                    />
                </div>

                {/* PASSWORD */}
                <div style={{ marginBottom: "25px" }}>
                    <label style={{ fontSize: "14px" }}>Password</label>

                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={inputStyle}
                    />
                </div>

                <button
                    onClick={handleLogin}
                    style={{
                        width: "100%",
                        padding: "14px",
                        borderRadius: "30px",
                        border: "none",
                        background: "linear-gradient(90deg,#38bdf8,#0ea5e9)",
                        color: "#020617",
                        fontWeight: "600",
                        fontSize: "15px",
                        cursor: "pointer",
                        boxShadow: "0 8px 20px rgba(56,189,248,0.4)"
                    }}
                >
                    Login
                </button>

            </div>

        </div>
    );


};


export default AdminLogin;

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