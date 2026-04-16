import MenClo from './MenClo.png';
import WomenClo from './WomenClo.png';
import Jewelery from './Jewelery.png';
import Electronics from './Electronics.png';
import AllCate from './AllCate.png';

import { useCart } from "./CartContext";
import { useState, useEffect } from 'react';
import { NavLink, useOutletContext } from "react-router-dom";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { toast } from "react-toastify";

function Home2new() {

    const { addToCart } = useCart();
    const { searchTerm } = useOutletContext();

    const [data, setData] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 10;

    const settings = {
        dots: false,
        infinite: true,
        speed: 1200,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 1 } }
        ]
    };

    useEffect(() => {
        fetch("https://localhost:7271/api/Products")
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch data");
                return res.json();
            })
            .then(result => {
                setData(result);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const filteredData = data
        .filter(item =>
            selectedCategory === "all"
                ? true
                : item.category?.toLowerCase() === selectedCategory.toLowerCase()
        )
        .filter(item => {
            const search = searchTerm?.toLowerCase() || "";
            return (
                item.title?.toLowerCase().includes(search) ||
                item.description?.toLowerCase().includes(search) ||
                item.category?.toLowerCase().includes(search)
            );
        });

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentProducts = filteredData.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

    const totalPages = Math.ceil(filteredData.length / productsPerPage);

    const cardStyle = {
        width: "220px",
        height: "370px",
        margin: "18px",
        borderRadius: "18px",
        background: "linear-gradient(180deg,#111827,#020617)",
        padding: "15px",
        boxShadow: "0 10px 35px rgba(0,0,0,0.55)",
        border: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
    };

    const renderCard = (item) => (
        <div key={item.id} style={cardStyle}>
            <NavLink
                to={`/product/${item.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
            >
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
                        src={item.image}
                        alt={item.title}
                        style={{
                            maxWidth: "100%",
                            maxHeight: "100%",
                            objectFit: "contain"
                        }}
                    />
                </div>

                <p style={{
                    fontSize: "13px",
                    color: "#e5e7eb",
                    textAlign: "center",
                    marginTop: "12px"
                }}>
                    <b>{item.title}</b><br />
                    {item.description?.slice(0, 40)}...
                </p>

                <p style={{
                    color: "#38bdf8",
                    fontWeight: "bold",
                    textAlign: "center"
                }}>
                    ₹{item.price}
                </p>

                <p style={{
                    fontSize: "12px",
                    textAlign: "center",
                    color: "#facc15"
                }}>
                    ⭐ {item.ratingRate || 0} ({item.ratingCount || 0})
                </p>
            </NavLink>

            <button
                onClick={() => {
                    addToCart(item);
                    toast.success("Product added to cart 🛒");
                }}
                style={{
                    background: "linear-gradient(90deg,#38bdf8,#0ea5e9)",
                    border: "none",
                    padding: "8px",
                    borderRadius: "8px",
                    color: "white",
                    fontSize: "13px",
                    cursor: "pointer"
                }}
            >
                Add to Cart
            </button>
        </div>
    );

    return (
        <>
            {/* CATEGORY BAR */}
            <div style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                background: "linear-gradient(90deg,#0f2027,#203a43,#2c5364)",
                color: "white",
                height: "120px"
            }}>
                {[
                    { img: AllCate, name: "All", value: "all" },
                    { img: MenClo, name: "Men's Clothing", value: "men's clothing" },
                    { img: WomenClo, name: "Women's Clothing", value: "women's clothing" },
                    { img: Jewelery, name: "Jewelery", value: "jewelery" },
                    { img: Electronics, name: "Electronics", value: "electronics" },
                ].map((c, i) => (
                    <div
                        key={i}
                        onClick={() => setSelectedCategory(c.value)}
                        style={{
                            textAlign: "center",
                            cursor: "pointer",
                            padding: "10px",
                            borderRadius: "12px",
                            background:
                                selectedCategory === c.value
                                    ? "rgba(255,255,255,0.15)"
                                    : "transparent"
                        }}
                    >
                        <img src={c.img} alt={c.name} style={{ height: "60px" }} />
                        <p style={{ marginTop: "6px", fontWeight: "600" }}>{c.name}</p>
                    </div>
                ))}
            </div>

            {/* SLIDER */}
            <div style={{ background: "#020617", padding: "35px" }}>
                {loading && <h3 style={{ color: "white" }}>Loading...</h3>}
                {error && <h3 style={{ color: "red" }}>{error}</h3>}

                {!loading && !error &&
                    <Slider {...settings}>
                        {filteredData.slice(0, 12).map(item => (
                            <div key={item.id}>
                                {renderCard(item)}
                            </div>
                        ))}
                    </Slider>
                }
            </div>

            {/* PRODUCT GRID */}
            <div style={{
                background: "linear-gradient(180deg,#020617,#000)",
                padding: "50px",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center"
            }}>
                {currentProducts.map(item => renderCard(item))}

                <br />
                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "40px",
                    gap: "10px"
                }}>
                    {[...Array(totalPages)].map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentPage(index + 1)}
                            style={{
                                padding: "8px 14px",
                                borderRadius: "6px",
                                border: "none",
                                cursor: "pointer",
                                background: currentPage === index + 1 ? "#38bdf8" : "#1e293b",
                                color: "white"
                            }}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
            </div>


            {filteredData.length === 0 && (
                <h3 style={{ color: "#e5e7eb", textAlign: "center" }}>
                    No products found 😔
                </h3>
            )}
        </>
    );
}

export default Home2new;