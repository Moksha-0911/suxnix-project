import React from 'react'
import suxnixlogo from "../assets/images/white_suxnix_logo.webp";
import footershapeone from "../assets/images/footer_shape01.avif";
import footershapetwo from "../assets/images/footer_shape02.avif";
import paymentcard from "../assets/images/payment-card_img.avif";
import instapost1 from "../assets/images/instagram_post01.avif";
import instapost2 from "../assets/images/instagram_post02.avif";
import instapost3 from "../assets/images/instagram_post03.avif";
import instapost4 from "../assets/images/instagram_post04.avif";
import instapost5 from "../assets/images/instagram_post05.avif";
import instapost6 from "../assets/images/instagram_post06.avif";
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';


import "../styles/Hero.css";
const Footer = () => {
    return (
        <main>
            <footer className="footer-area">
                <div className="footer-instagram">
                    <div className="container">
                        <div className="row">
                            <div className="insta-swiper">
                                <Swiper
                                    spaceBetween={10}
                                    slidesPerView={5}
                                    speed={3000}
                                    centeredSlides={true}
                                    // loopAdditionalSlides={10}
                                    loop={true}
                                    autoplay={{
                                        delay: 0,
                                        disableOnInteraction: false,
                                    }}
                                    modules={[Autoplay]}
                                    className="mySwiper instagramSwiper"
                                >
                                    <SwiperSlide>
                                        <div className="container">
                                            <div className="row">
                                                <div className="col-2">
                                                    <div className="footer-insta-item">
                                                        <img src={instapost1} className='insta-post' alt="" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost2} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost3} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost4} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost5} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost6} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="container">
                                            <div className="row">
                                                <div className="col-2">
                                                    <div className="footer-insta-item">
                                                        <img src={instapost1} className='insta-post' alt="" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost2} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost3} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost4} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost5} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="col-2">
                                            <div className="footer-insta-item">
                                                <img src={instapost6} className='insta-post' alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-top-wrap">
                    <div className="container">
                        <div className="footer-widgets-wrap">
                            <div className="row">
                                <div className="col-lg-4 col-md-7">
                                    <div className="footer-widget">
                                        <div className="footer-about">
                                            <div className="footer-logo">
                                                <a href="">
                                                    <img src={suxnixlogo} className="suxnix-logo" alt="" />
                                                </a>
                                            </div>
                                            <div className="footer-text">
                                                <p>
                                                    Making beauty especially relating complot especial common questions tend to recur through posts or queries standards vary orem donor command tei.
                                                </p>

                                            </div>
                                            <div className="footer-social">
                                                <a href="">
                                                    <i className="fab fa-facebook-f">

                                                    </i>
                                                </a>
                                                <a href="">
                                                    <i className="fab fa-twitter">

                                                    </i>
                                                </a>
                                                <a href="">
                                                    <i className="fab fa-pinterest-p">

                                                    </i>
                                                </a>
                                                <a href="">
                                                    <i className="fab fa-linkedin-in">

                                                    </i>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-5 col-sm-6">
                                    <div className="footer-widget">
                                        <h4 className="fw-title">About Us</h4>
                                        <ul className="list-wrap2">
                                            <li>
                                                <a href="/collections">Shop</a>
                                            </li>
                                            <li>
                                                <a href="/pages/contact">Contact</a>
                                            </li>
                                            <li>
                                                <a href="/blogs/news">Blogs
                                                </a>
                                            </li>
                                            <li>
                                                <a href="">Product</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-2 col-md-5 col-sm-6">
                                    <div className="footer-widget">
                                        <h4 className="fw-title">
                                            Support
                                        </h4>
                                        <ul className="list-wrap2">
                                            <li>
                                                <a href="">Home</a>
                                            </li>
                                            <li>
                                                <a href="">Blogs</a>
                                            </li>
                                            <li>
                                                <a href="">Blog Post</a>
                                            </li>
                                            <li>
                                                <a href="">Contact</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-5">
                                    <div className="footer-widget">
                                        <h4 className="fw-title">Contact</h4>
                                        <div className="footer-contact-wrap">
                                            <p>
                                                4140 Parker Rd. Allentown, New Mexico 31134
                                            </p>
                                            <ul className="list-wrap2">
                                                <li className="phone">
                                                    <i className="fas fa-phone"></i>
                                                    +1 31-6555-0116

                                                </li>
                                                <li className="mail">
                                                    <i className="fas fa-envelope"></i>
                                                    Suxnix@example.com
                                                </li>
                                                <li className="website">
                                                    <i className="fas fa-globe"></i>
                                                    www.suxnixdomain.com
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-shape one">
                        <img src={footershapeone} className="footer-shape-one" alt="" />
                    </div>
                    <div className="footer-shape two">
                        <img src={footershapetwo} className="footer-shape-two" alt="" />
                    </div>
                    <div className="copyright-wrap">
                        <div className="container">
                            <div className="row">
                                <div className="col-md-7">
                                    <div className="copyright-text">
                                        <p></p>
                                        <p>
                                            Copyright © 2025 Suxnix All Rights Reserved.
                                        </p>
                                        <p></p>
                                    </div>
                                </div>
                                <div className="col-md-5">
                                    <div className="payment-card">
                                        <img src={paymentcard} className="payment-card" alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    )
}

export default Footer
