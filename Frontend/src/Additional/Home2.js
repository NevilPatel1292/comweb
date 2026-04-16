import Phones from './Phones1.png';
import Fashion from './Fashion1.png';
import Furniture from './Furniture1.png';
import Electronics from './Electronics1.png';
import Appliances from './Appliances1.png';

import Carousel from 'react-bootstrap/Carousel';
import { useState, useEffect } from 'react';
import { NavLink } from "react-router-dom";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Home2() {

    const settings = {
        dots: true,
        infinite: true,
        speed: 1500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 1 } }
        ]
    };

    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(result => setData(result));
    }, []);

    return (
        <>
            {/* CATEGORY BAR */}
            <div style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                background: "black",
                color: "gold",
                height: "120px",
                marginBottom: "10px"
            }}>
                {[{ img: Phones, name: "Mobiles" },
                { img: Fashion, name: "Fashion" },
                { img: Furniture, name: "Furniture" },
                { img: Electronics, name: "Electronics" },
                { img: Appliances, name: "Appliances" }
                ].map((c, i) => (
                    <div key={i} style={{ textAlign: "center" }}>
                        <img src={c.img} style={{ height: "80px" }} />
                        <p><b>{c.name}</b></p>
                    </div>
                ))}
            </div>

            {/* MAIN CAROUSEL */}
            <Carousel fade>
                <Carousel.Item>
                    <img className="d-block w-100"
                        src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/b1317a13ec02a499.jpg?q=60"
                        style={{ height: "220px", objectFit: "cover" }} />
                </Carousel.Item>
                <Carousel.Item>
                    <img className="d-block w-100"
                        src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/66faf3950cda0b7a.png?q=60"
                        style={{ height: "220px", objectFit: "cover" }} />
                </Carousel.Item>
            </Carousel>

            {/* SLIDERS + SIDE IMAGE */}
            <div className="row" style={{ background: "black", margin: "5px", padding: "20px" }}>
                <div className="col-9">

                    {/* SLIDER 1 */}
                    <Slider {...settings}>
                        {data.slice(0, 10).map(item => (
                            <div key={item.id}>
                                <NavLink to={`/product/${item.id}`} style={{ textDecoration: "none" }}>
                                    <div style={{
                                        width: "200px",
                                        height: "300px",
                                        border: "5px groove silver",
                                        borderRadius: "20px",
                                        padding: "10px",
                                        margin: "auto",
                                        textAlign: "center",
                                        background: "black"
                                    }}>
                                        <div
                                            style={{
                                                height: "180px",
                                                width: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }}
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                style={{
                                                    maxHeight: "170px",
                                                    maxWidth: "100%",
                                                    objectFit: "contain"
                                                }}
                                            />
                                        </div>

                                        <p style={{ color: "gold", fontSize: "14px" }}>{item.title}</p>
                                    </div>
                                </NavLink>
                            </div>
                        ))}
                    </Slider>

                    {/* SLIDER 2 */}
                    <div style={{ marginTop: "30px" }}>
                        <Slider {...settings}>
                            {data.slice(10, 20).map(item => (
                                <div key={item.id}>
                                    <NavLink to={`/product/${item.id}`} style={{ textDecoration: "none" }}>
                                        <div style={{
                                            width: "200px",
                                            height: "300px",
                                            border: "5px groove silver",
                                            borderRadius: "20px",
                                            padding: "10px",
                                            margin: "auto",
                                            textAlign: "center",
                                            background: "black"
                                        }}>
                                            <div
                                                style={{
                                                    height: "180px",
                                                    width: "100%",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center"
                                                }}
                                            >
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                    style={{
                                                        maxHeight: "170px",
                                                        maxWidth: "100%",
                                                        objectFit: "contain"
                                                    }}
                                                />
                                            </div>

                                            <p style={{ color: "gold", fontSize: "14px" }}>{item.title}</p>
                                        </div>
                                    </NavLink>
                                </div>
                            ))}
                        </Slider>
                    </div>

                </div>

                {/* SIDE IMAGE (NO height:100%) */}
                <div className="col-3">
                    <img
                        src="https://images.squarespace-cdn.com/content/v1/5a1fac7e914e6b30d737146f/1744640757127-O9GVN8AMEMJJYP6JZK8A/Creative-table-top-product-photography-for-DeFabulous1X0A0957.jpg"
                        style={{ width: "100%", borderRadius: "10px" }}
                    />
                </div>
            </div>

            {/* BOTTOM PRODUCT GRID */}
            <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                background: "black",
                padding: "20px"
            }}>
                {data.slice(0, 18).map(item => (
                    <NavLink key={item.id} to={`/product/${item.id}`} style={{ textDecoration: "none" }}>
                        <div style={{
                            width: "200px",
                            height: "320px",
                            border: "5px groove silver",
                            borderRadius: "20px",
                            padding: "10px",
                            margin: "15px",
                            background: "black",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "space-between"
                        }}>
                            <div
                                style={{
                                    height: "180px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "100%"
                                }}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    style={{
                                        maxHeight: "170px",
                                        maxWidth: "100%",
                                        objectFit: "contain"
                                    }}
                                />
                            </div>


                            <p style={{
                                color: "gold",
                                fontSize: "14px",
                                textAlign: "center",
                                height: "42px",          // 🔥 FIX
                                overflow: "hidden",      // 🔥 FIX
                                lineHeight: "1.4"
                            }}>
                                {item.title}
                            </p>
                        </div>

                    </NavLink>
                ))}
            </div>

            {/* INFO SECTION */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-around",
                    padding: "60px 40px",
                    background: "#111",
                    color: "#eee",
                    flexWrap: "wrap",
                    gap: "40px"
                }}
            >
                <div style={{ maxWidth: "320px" }}>
                    <h3 style={{ color: "gold", marginBottom: "12px" }}>Free Shipping</h3>
                    <p style={{ lineHeight: "1.7", color: "#ccc" }}>
                        Get Free Shipping on all orders over $75 and free returns to our UK returns centre! Items are dispatched from the US and will arrive in 5-8 days.
                    </p>
                </div>

                <div style={{ maxWidth: "320px" }}>
                    <h3 style={{ color: "gold", marginBottom: "12px" }}>Amazing Customer Service</h3>
                    <p style={{ lineHeight: "1.7", color: "#ccc" }}>
                        Get Free Shipping on all orders over $75 and free returns to our UK returns centre! Items are dispatched from the US and will arrive in 5-8 days.
                    </p>
                </div>

                <div style={{ maxWidth: "320px" }}>
                    <h3 style={{ color: "gold", marginBottom: "12px" }}>No Extra Fees</h3>
                    <p style={{ lineHeight: "1.7", color: "#ccc" }}>
                        We pay these fees so you don’t have to! The total billed at checkout is the final amount you pay, inclusive of VAT, with no additional charges at the time of delivery!
                    </p>
                </div>
            </div>


        </>
    );
}

export default Home2;
