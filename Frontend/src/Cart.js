import { useCart } from "./CartContext";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";

function Cart() {

    const {
        cartItems,
        removeFromCart,
        increaseQty,
        decreaseQty,
        totalAmount
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <div style={{
                minHeight: "80vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                background: "#020617",
                color: "#e5e7eb"
            }}>
                <h2>Your Cart is Empty 🛒</h2>
                <NavLink to="/" style={{ color: "#38bdf8", marginTop: "15px" }}>
                    Continue Shopping
                </NavLink>
            </div>
        );
    }

    return (
        <div style={{
            background: "linear-gradient(180deg,#020617,#000)",
            minHeight: "100vh",
            padding: "50px",
            color: "#e5e7eb"
        }}>

            <h2 style={{ marginBottom: "30px" }}>Your Cart</h2>

            {cartItems.map(item => (
                <div
                    key={item.id}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        background: "#111827",
                        padding: "20px",
                        borderRadius: "15px",
                        marginBottom: "20px"
                    }}
                >

                    {/* Product Info */}
                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                        <img
                            src={item.image}
                            alt={item.title}
                            style={{
                                width: "80px",
                                height: "80px",
                                objectFit: "contain",
                                background: "#1f2937",
                                padding: "10px",
                                borderRadius: "10px"
                            }}
                        />

                        <div>
                            <h4>{item.title}</h4>
                            <p>₹ {item.price}</p>
                        </div>
                    </div>

                    {/* Quantity Controls */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px"
                    }}>
                        <button
                            onClick={() => decreaseQty(item.id)}
                            style={qtyButtonStyle}
                        >
                            -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                            onClick={() => increaseQty(item.id)}
                            style={qtyButtonStyle}
                        >
                            +
                        </button>
                    </div>

                    {/* Subtotal */}
                    <div>
                        ₹ {(item.price * item.quantity).toFixed(0)}
                    </div>

                    {/* Remove Button */}
                    <button
                        onClick={() => {
                            removeFromCart(item.id);
                            toast.error("Item removed from cart ❌");
                        }}
                        style={{
                            background: "red",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: "8px",
                            color: "white",
                            cursor: "pointer"
                        }}
                    >
                        Remove
                    </button>

                </div>
            ))}

            {/* Total Section */}
            <div style={{
                marginTop: "40px",
                textAlign: "right"
            }}>
                <h3>Total: ₹ {totalAmount.toFixed(0)}</h3>

                <button style={{
                    marginTop: "15px",
                    padding: "12px 25px",
                    borderRadius: "30px",
                    border: "none",
                    background: "linear-gradient(90deg,#38bdf8,#0ea5e9)",
                    color: "#020617",
                    fontWeight: "600",
                    cursor: "pointer"
                }}>
                    Proceed to Checkout
                </button>
            </div>

        </div>
    );
}

const qtyButtonStyle = {
    background: "#38bdf8",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    color: "#020617",
    cursor: "pointer",
    fontWeight: "bold"
};

export default Cart;