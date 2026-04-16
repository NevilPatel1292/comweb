import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {

  const admin = JSON.parse(localStorage.getItem("admin"));

  if (!admin) {
    return <h2 style={{ textAlign: "center" }}>Access Denied</h2>;
  }

  const handleLogout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/admin-login";
  };

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
      color: "#e5e7eb"
    }}>

      {/* Sidebar */}
      <div style={{
        width: "240px",
        background: "rgba(15,23,42,0.95)",
        padding: "25px",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
      }}>

        <h3 style={{ marginBottom: "30px" }}>
          Admin Panel
        </h3>

        <NavLink to="/admin" style={linkStyle}>
          Dashboard
        </NavLink>

        <NavLink to="/admin/add-product" style={linkStyle}>
          Add Product
        </NavLink>

        <NavLink to="/admin/products" style={linkStyle}>
          Manage Products
        </NavLink>

        <br /><br />

        <button onClick={handleLogout} style={logoutButton}>
          Logout
        </button>

      </div>

      {/* Content Area */}
      <div style={{
        flex: 1,
        padding: "40px"
      }}>
        <Outlet />
      </div>

    </div>
  );
}

const linkStyle = {
  display: "block",
  padding: "12px",
  borderRadius: "10px",
  marginBottom: "10px",
  textDecoration: "none",
  color: "#e5e7eb",
  background: "rgba(255,255,255,0.05)"
};

const logoutButton = {
  width: "100%",
  padding: "12px",
  borderRadius: "30px",
  border: "none",
  background: "linear-gradient(90deg,#38bdf8,#0ea5e9)",
  color: "#020617",
  fontWeight: "600",
  cursor: "pointer"
};

export default AdminLayout;