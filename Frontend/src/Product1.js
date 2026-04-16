import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";

function Product1() {

    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        fetch(`https://localhost:7271/api/Products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [id]);

    if (!product) {
        return (
            <div style={{
                minHeight: "80vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#020617",
                color: "#e5e7eb",
                fontSize: "20px"
            }}>
                Loading product...
            </div>
        );
    }

    return (
        <div style={{
            background: "linear-gradient(180deg,#020617,#000)",
            minHeight: "100vh",
            padding: "60px 40px",
            color: "#e5e7eb"
        }}>

            <div style={{
                maxWidth: "1100px",
                margin: "auto",
                display: "flex",
                gap: "60px",
                flexWrap: "wrap"
            }}>

                {/* IMAGE SECTION */}
                <div style={{
                    flex: "1",
                    minWidth: "320px",
                    background: "linear-gradient(180deg,#1f2937,#020617)",
                    borderRadius: "24px",
                    padding: "30px",
                    boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
                    border: "1px solid rgba(255,255,255,0.08)"
                }}>
                    <div style={{
                        height: "420px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                    }}>
                        <img
                            src={product.image}
                            alt={product.title}
                            style={{
                                maxHeight: "380px",
                                maxWidth: "100%",
                                objectFit: "contain"
                            }}
                        />
                    </div>
                </div>

                {/* DETAILS SECTION */}
                <div style={{ flex: "1", minWidth: "320px" }}>

                    <h2 style={{
                        fontSize: "26px",
                        fontWeight: "600",
                        marginBottom: "15px",
                        lineHeight: "1.3"
                    }}>
                        {product.title}
                    </h2>

                    <p style={{
                        opacity: 0.75,
                        marginBottom: "10px",
                        textTransform: "uppercase",
                        fontSize: "13px",
                        letterSpacing: "1px"
                    }}>
                        {product.category}
                    </p>

                    {/* PRICE */}
                    <h3 style={{
                        color: "#38bdf8",
                        fontSize: "28px",
                        margin: "20px 0"
                    }}>
                        ₹ {(product.price).toFixed(0)}
                    </h3>

                    {/* RATING */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "25px"
                    }}>
                        <span style={{
                            background: "#16a34a",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            fontSize: "14px",
                            fontWeight: "500"
                        }}>
                            ⭐ {product.ratingRate}
                        </span>
                        <span style={{ opacity: 0.7 }}>
                            ({product.ratingCount} reviews)
                        </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p style={{
                        lineHeight: "1.8",
                        opacity: 0.85,
                        marginBottom: "35px"
                    }}>
                        {product.description}
                    </p>

                    {/* ACTION BUTTONS */}
                    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                        <button
                            onClick={() => addToCart(product)}
                            style={{
                                padding: "14px 30px",
                                borderRadius: "30px",
                                border: "none",
                                background: "linear-gradient(90deg,#38bdf8,#0ea5e9)",
                                color: "#020617",
                                fontSize: "15px",
                                fontWeight: "600",
                                cursor: "pointer",
                                boxShadow: "0 8px 20px rgba(56,189,248,0.4)"
                            }}>
                            Add to Cart
                        </button>

                        <button style={{
                            padding: "14px 30px",
                            borderRadius: "30px",
                            background: "transparent",
                            color: "#e5e7eb",
                            border: "1px solid rgba(255,255,255,0.3)",
                            fontSize: "15px",
                            cursor: "pointer"
                        }}>
                            Buy Now
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Product1;

