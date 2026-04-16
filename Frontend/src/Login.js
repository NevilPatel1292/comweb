import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
//import { toast } from "react-toastify";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {

            const response = await fetch("https://localhost:7271/api/Auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            // Save logged in user
            localStorage.setItem("user", JSON.stringify(data));
            window.location.href = "/";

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
                    Welcome 👋
                </h2>

                {/* NAME */}
                <div style={{ marginBottom: "20px" }}>
                    <label>Name</label>

                    <input
                        type="text"
                        placeholder="Enter your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={inputStyle}
                    />
                </div>

                {/* EMAIL */}
                <div style={{ marginBottom: "20px" }}>
                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={inputStyle}
                    />
                </div>

                {/* PASSWORD */}
                <div style={{ marginBottom: "15px" }}>
                    <label>Password</label>

                    <div style={{ position: "relative" }}>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={inputStyle}
                        />

                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            style={{
                                position: "absolute",
                                right: "15px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                cursor: "pointer",
                                color: "#38bdf8"
                            }}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </span>
                    </div>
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
                        cursor: "pointer"
                    }}
                >
                    Login
                </button>

                <p style={{
                    textAlign: "center",
                    marginTop: "25px",
                    fontSize: "14px"
                }}>
                    Don’t have an account?{" "}
                    <NavLink to="/register" style={{ color: "#38bdf8" }}>
                        Register
                    </NavLink>
                </p>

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

export default Login;