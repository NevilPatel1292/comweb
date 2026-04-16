import { useCart } from "./CartContext";
import { useState, useEffect } from "react";
import Logo from './Logo.png';
import { FcSearch } from "react-icons/fc";
import { MdAccountCircle } from "react-icons/md";
import { FaCartArrowDown } from "react-icons/fa";
import { RiAdminFill } from "react-icons/ri";
import { RiArrowDropDownLine } from "react-icons/ri";

import { NavLink } from "react-router-dom";
//import Home2new from "./Home2new";


function Home1({ searchTerm, setSearchTerm }) {

    const [user, setUser] = useState(null);
    const [showMenu, setShowMenu] = useState(false);


    const { cartItems } = useCart();

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        setUser(storedUser);
    }, []);

    const handleLogout = () => {

        localStorage.removeItem("user");

        setUser(null);

        window.location.href = "/";
    };
    
    return (
        <>
            <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "linear-gradient(90deg,#0f2027,#203a43,#2c5364)",
                height: "65px",
                padding: "0 20px",
                margin: "5px",
                borderRadius: "12px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.6)",
                color: "#e5e7eb"
            }}>


                <NavLink to={"/"}>
                    {/* LOGO */}
                    <div className="col-2" style={{ display: "flex", alignItems: "center" }}>
                        <img
                            src={Logo}
                            alt="Logo"
                            style={{ height: "100px", padding: "5px", cursor: "pointer" }}
                        />
                    </div>

                </NavLink>


                {/* SEARCH */}
                <div className="col-6" style={{ display: "flex", justifyContent: "center" }}>
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        background: "rgba(255,255,255,0.12)",
                        borderRadius: "30px",
                        padding: "6px 14px",
                        width: "420px",
                        boxShadow: "inset 0 0 8px rgba(0,0,0,0.4)"
                    }}>
                        <FcSearch size={20} />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: "100%",
                                height: "35px",
                                background: "transparent",
                                border: "none",
                                outline: "none",
                                color: "white",
                                marginLeft: "8px",
                                fontSize: "14px"
                            }}
                        />
                    </div>
                </div>

                {/* MENU */}
                <div className="col-4">
                    <ul style={{
                        listStyle: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-around",
                        margin: 0,
                        padding: 0
                    }}>
                        <li style={menuItemStyle}>

                            {
                                user ? (

                                    <li style={{ ...menuItemStyle, position: "relative" }}>

                                        <div
                                            onClick={() => setShowMenu(!showMenu)}
                                            style={{ display: "flex", alignItems: "center", cursor: "pointer" }}
                                        >
                                            <MdAccountCircle size={35} />
                                            <span style={{ marginLeft: "6px" }}>{user.name}<RiArrowDropDownLine style={{fontSize:'25px'}} /></span>
                                        </div>

                                        {showMenu && (

                                            <div style={{
                                                position: "absolute",
                                                top: "40px",
                                                right: "0",
                                                background: "#0f172a",
                                                padding: "10px",
                                                borderRadius: "8px",
                                                boxShadow: "0 5px 20px rgba(0,0,0,0.5)"
                                            }}>

                                                <button
                                                    onClick={handleLogout}
                                                    style={{
                                                        background: "none",
                                                        border: "none",
                                                        color: "white",
                                                        cursor: "pointer"
                                                    }}
                                                >
                                                    Logout
                                                </button>

                                            </div>

                                        )}

                                    </li>

                                ) : (

                                    <li style={menuItemStyle}>
                                        <NavLink
                                            to="/login"
                                            style={{ textDecoration: "none", color: "white", marginLeft: "20px" }}
                                        >
                                            <MdAccountCircle size={35} /> Login
                                        </NavLink>
                                    </li>

                                )
                            }
                        </li>

                        <li style={menuItemStyle}>
                            <NavLink
                                to="/cart"
                                style={{ textDecoration: "none", color: "white", position: "relative" }}
                            >
                                <FaCartArrowDown size={25} /> Cart

                                {cartItems.length > 0 && (
                                    <span style={{
                                        position: "absolute",
                                        top: "-8px",
                                        right: "-12px",
                                        background: "red",
                                        borderRadius: "50%",
                                        padding: "2px 7px",
                                        fontSize: "11px",
                                        fontWeight: "bold"
                                    }}>
                                        {cartItems.length}
                                    </span>
                                )}
                            </NavLink>
                        </li>

                        <li style={menuItemStyle}>

                            <NavLink
                                to="/admin-login"
                                style={{ textDecoration: "none", color: "white", marginLeft: "20px" }}
                            >
                                <RiAdminFill size={18} /> admin
                            </NavLink>
                        </li>
                    </ul>
                </div>

            </div>
        </>
    );
}

const menuItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    cursor: "pointer",
    padding: "8px 14px",
    borderRadius: "20px",
    transition: "0.3s",
    fontSize: "14px"
};

export default Home1;
