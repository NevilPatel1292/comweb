import Phones from './Phones1.png';
import Fashion from './Fashion1.png';
import Furniture from './Furniture1.png';
import Electronics from './Electronics1.png';
import Appliances from './Appliances1.png';

import Carousel from 'react-bootstrap/Carousel';
import { useState } from 'react';
import { useEffect } from 'react';
import { NavLink } from "react-router-dom";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";




function Home2old() {

    var settings = {
        dots: true,
        infinite: true,
        speed: 1500,
        slidesToShow: 4,     // Show 1 slide at a time
        slidesToScroll: 1,   // Scroll 1 at a time
        autoplay: true,
        autoplaySpeed: 500,

        responsive: [
            {
                breakpoint: 1024,   // width <= 1024px
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,    // width <= 768px (tablet)
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 480,    // width <= 480px (mobile)
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };

    const [data, setData] = useState([]);

    const fetchdata = () => {

        fetch("https://localhost:7271/api/Products")
            .then((res) => res.json())
            .then((result) => setData(result))

    };

    useEffect(() => {


        fetchdata();
    }, [])


    return <>
        <div style={{ display: "flex", justifyContent: 'space-around', background: "#000000ff", color: "Gold", height: "120px", margin: "5px" }}>
            <div><img src={Phones} style={{ height: "80px", marginTop: "7px" }} /> <p align="center"><b>Mobiles</b></p></div>
            <div><img src={Fashion} style={{ height: "80px", marginTop: "7px" }} /><p align="center"><b>Fashion</b></p></div>
            <div><img src={Furniture} style={{ height: "80px", marginTop: "7px" }} /><p align="center"><b>Furniture</b></p></div>
            <div><img src={Electronics} style={{ height: "80px", marginTop: "7px" }} /><p align="center"><b>Electronics</b></p></div>
            <div><img src={Appliances} style={{ height: "80px", marginTop: "7px" }} /><p align="center"><b>Appliances</b></p></div>
        </div>



        <Carousel fade style={{ margin: "5px" }}>
            <Carousel.Item>
                <img src='https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/b1317a13ec02a499.jpg?q=60' style={{ height: "200px" }} className='col-12' />
            </Carousel.Item>
            <Carousel.Item>
                <img src='https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/66faf3950cda0b7a.png?q=60' style={{ height: "200px" }} className='col-12' />
            </Carousel.Item>
            <Carousel.Item>
                <img src='https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/1338bd4fc60390d8.jpg?q=60' style={{ height: "200px" }} className='col-12' />
            </Carousel.Item>
        </Carousel>


        <div className='row' style={{ background: "black", margin: "5px" }}>
            <div className='col-9'>
                <div style={{ margin: "20px" }}>
                    <Slider {...settings}>

                        {data.slice(0, 10).map((item) => {
                            return (
                                <NavLink
                                    to={`/product/${item.id}`}
                                    key={item.id}
                                    style={{ textDecoration: "none" }}
                                >
                                    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
                                        <img src={item.image} alt="thumbnail" width="150px" height="180px" />
                                        <p style={{ color: "gold" }}>{item.title}</p>
                                    </div>
                                </NavLink>
                            );
                        })}


                    </Slider>
                </div>

                <div style={{ margin: "20px" }}>
                    <Slider {...settings}>

                        {data.slice(11, 20).map((item) => {
                            return (
                                <NavLink to={`/product/${item.id}`} key={item.id} style={{ textDecoration: "none" }}>
                                    <div style={{ border: "5px groove silver", padding: "10px", margin: "20px", borderRadius: "20px" }}>
                                        <img src={item.image} width="180px" height="220px" />
                                        <p style={{ width: "180px", color: "gold" }}>{item.title}</p>
                                    </div>
                                </NavLink>
                            );
                        })}
                    </Slider>
                </div>

            </div>

            <div className='col-3 p-2'>
                <img src='https://images.squarespace-cdn.com/content/v1/5a1fac7e914e6b30d737146f/1744640757127-O9GVN8AMEMJJYP6JZK8A/Creative-table-top-product-photography-for-DeFabulous1X0A0957.jpg' width="100%" />
            </div>

        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', background: "black", margin: "5px" }} className='justify-content-center'>
            {data.slice(0, 18).map((item) => {
                return (
                    <NavLink
                        to={`/product/${item.id}`}
                        key={item.id}
                        style={{ textDecoration: "none" }}
                    >
                        <div style={{ border: "5px groove silver", padding: "10px", margin: "20px", borderRadius: "20px" }}>
                            <img src={item.image} alt="thumbnail" width="180px" height="220px" />
                            <p style={{ width: "180px", color: "gold" }}>{item.title}</p>
                        </div>
                    </NavLink>
                );
            })}

        </div>

        <div style={{ display: 'flex', justifyContent: "space-around" }}>

            <div>
                <h3 style={{ alignContent: "center" }}>Free Shipping on all ordres</h3>
                <p className='w-50 align-items-center'>Get Free Shipping on all orders over $75 and free returns to our UK returns centre! Items are dispatched from the US and will arrive in 5-8 days.</p>
            </div>
            <div>
                <h3>Amazing customer service</h3>
                <p className='w-50'>Get Free Shipping on all orders over $75 and free returns to our UK returns centre! Items are dispatched from the US and will arrive in 5-8 days.</p>
            </div>
            <div>
                <h3>No Customs or Duty Fees!</h3>
                <p className='w-50'>We pay these fees so you don’t have to! The total billed at checkout is the final amount you pay, inclusive of VAT, with no additional charges at the time of delivery!</p>
            </div>

        </div>




    </>
}

export default Home2old;

