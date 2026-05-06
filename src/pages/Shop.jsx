import React from "react";
import Navbar from "../components/Navbar";
import "../styles/Shop.css";
import videoshapeone from "../assets/images/video_shape01.avif";
import videoshapetwo from "../assets/images/video_shape02.avif";
import postthumbone from "../assets/images/post_thumb06.avif";
import postthumbtwo from "../assets/images/post_thumb02.avif";
import postthumbthree from "../assets/images/post_thumb05.avif";
import innershopthumbone from "../assets/images/inner_shop_thumb01.avif";
import innershopthumbtwo from "../assets/images/inner_shop_thumb02.avif";
import innershopthumbthree from "../assets/images/inner_shop_thumb03.avif";
import innershopthumbfour from "../assets/images/inner_shop_thumb04.avif";
import innershopthumbfive from "../assets/images/inner_shop_thumb05.avif";
import innershopthumbsix from "../assets/images/inner_shop_thumb02 (1).avif";
import innershopthumbseven from "../assets/images/inner_shop_thumb03(1).avif";
import innershopthumbeight from "../assets/images/inner_shop_thumb06.avif";

function Shop() {
    return (

        <main>
            <section className="breadcrumb-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-10">
                            <div className="breadcrumb-content">
                                <h2 className="breadcrumb-title">Our Shop</h2>
                                <nav className="breadcrumb-trail">
                                    <ul className="breadcumb">
                                        <li className="breadcrumb-item">
                                            <a href="">
                                                <span>Home</span>
                                            </a>
                                        </li>
                                        <li className="breadcrumb-item">
                                            <span>Our Shop</span>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="video-shape-one">
                    <img src={videoshapeone} className="video-shape-one" alt="" />
                </div>
                <div className="video-shape-two">
                    <img src={videoshapetwo} className="video-shape-two" alt="" />
                </div>

            </section>
            <div className="inner-shop-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-9 shop-sidebar-pad order-first">
                            <div className="shop-top-wrap">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="shop-top-left">
                                            <p className="shop-show-result">Showing 1-8 of 8 results</p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="shop-top-right">
                                            <form className="woocommerce-ordering" method="get" action="/collections/all">
                                                <div className="shop-sorting-wrapper">
                                                    <select id="SortBy" name="sort_by" className="orderby">
                                                        <option value="manual">Featured</option>
                                                        <option value="most-relevant">Most Relevant</option>
                                                        <option value="best-selling">Best Selling</option>
                                                        <option value="title-ascending">Alphabetically, A-Z</option>
                                                        <option value="title-descending">Alphabetically, Z-A</option>
                                                        <option value="price-ascending">Price, low to high</option>
                                                        <option value="price-descending">Price, high to low</option>
                                                        <option value="creating-ascending">Date, old to new</option>
                                                        <option value="creating-descending">Date, new to old</option>
                                                    </select>
                                                    <input type="hidden" name="view" value="grid" />
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="suxnix-shop-product-main">
                                <div className="row">
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbone} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">
                                                    <a href="">Fat Burners</a>
                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Amino Energy Health 2kg</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 59.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">
                                                        Buy Now
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbtwo} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">
                                                    <a href="">Nutrition</a>
                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Antiaging and Longevity</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 49.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">Buy Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbthree} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">
                                                    <a href="">Burners</a>
                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Box Full Of Muscles</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 49.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">Buy Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbfour} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">
                                                    <a href="">Medicine</a>
                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Protein Powder 2kg</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 49.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">Buy Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbfive} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">
                                                    <a href="">Fat Burners</a>
                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Seriour Mass 2kg</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 49.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">Buy Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbsix} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">
                                                    <a href="">Nutrition</a>
                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Seriour Mass 2kg</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 49.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">Buy Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbseven} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">

                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Suxnix Natural Vitamin Supplement</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 29.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">Buy Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="inner-shop-item">
                                            <div className="inner-shop-thumb">
                                                <a href="">
                                                    <img src={innershopthumbeight} className="inner-shop-thumb" alt="" />
                                                </a>
                                            </div>
                                            <div className="inner-shop-content">
                                                <div className="shop-item-cat">
                                                    <a href="">Nutrition</a>
                                                </div>
                                                <h4 className="inner-shop-title">
                                                    <a href="">Whey Protein Powder</a>
                                                </h4>
                                                <span className="inner-shop-price">Tk 49.99</span>
                                                <div className="inner-shop-rating"></div>
                                                <div className="shop-content-bottom">
                                                    <form className="add-to-cart-rendom">
                                                        <input type="hidden" name="id" value="44232253898809" />
                                                        <input type="hidden" name="quantity" value="1" />
                                                        <button type="submit" className="shop-cart" style={{ border: "none" }}>
                                                            <i className="flaticon-shopping-cart-1">

                                                            </i>
                                                        </button>
                                                    </form>
                                                    <a href="" className="btn2 btn">Buy Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3">
                            <aside className="shop-sidebar">
                                <div className="widget">
                                    <h4 className="sidebar-title">
                                        Filter By Price
                                    </h4>
                                    <div className="price-filter">
                                        <div className="ui-slider">
                                            <div className="ui-slider-range"></div>
                                            <span className="ui-slider-handle"></span>
                                            <span className="ui-state-default" style={{ left: "100%" }}></span>
                                        </div>
                                        <div className="price_slider_amount">
                                            <span>Price:</span>
                                            <input type="text" id="amount" name="price" placeholder="Add Your Price" />
                                            <input type="submit" className="button" value="Filter" />
                                        </div>
                                    </div>
                                </div>
                                <div className="widget">
                                    <h4 className="sidebar-title">Categories</h4>
                                    <ul className="categories-list">
                                        <li>
                                            <a href="">Burners
                                                <i className="fas fa-angle-double-right">

                                                </i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="">Fat Burners
                                                <i className="fas fa-angle-double-right">

                                                </i>
                                            </a>

                                        </li>
                                        <li>
                                            <a href="">Medicine
                                                <i className="fas fa-angle-double-right">

                                                </i>
                                            </a>

                                        </li>
                                        <li>
                                            <a href="">Nutrition
                                                <i className="fas fa-angle-double-right">

                                                </i>
                                            </a>

                                        </li>
                                        <li>
                                            <a href="">Protein
                                                <i className="fas fa-angle-double-right">

                                                </i>
                                            </a>

                                        </li>
                                    </ul>
                                </div>
                                <div className="widget">
                                    <h4 className="sidebar-title">LATEST PRODUCTS</h4>
                                    <div className="lp-post-list">
                                        <ul className="lp-post-item">
                                            <li>
                                                <div className="lp-post-thumb">
                                                    <a href="">
                                                        <img src={postthumbone} className="post-thumb" alt="SERIOUR MASS 2kg" />
                                                    </a>
                                                </div>
                                                <div className="lp-post-content">
                                                    <ul className="lp-post-rating">
                                                        <li>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                        </li>
                                                    </ul>
                                                    <h4 className="lp-post-title">
                                                        <a href="">SERIOUR MASS 2kg</a>
                                                    </h4>
                                                    <span className="post-price">Tk 49.99</span>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="lp-post-thumb">
                                                    <a href="">
                                                        <img src={postthumbtwo} className="post-thumb" alt="SERIOUR MASS 2kg" />
                                                    </a>
                                                </div>
                                                <div className="lp-post-content">
                                                    <ul className="lp-post-rating">
                                                        <li>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                        </li>
                                                    </ul>
                                                    <h4 className="lp-post-title">
                                                        <a href="">Whey Protein Powder</a>
                                                    </h4>
                                                    <span className="post-price">Tk 49.99</span>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="lp-post-thumb">
                                                    <a href="">
                                                        <img src={postthumbthree} className="post-thumb" alt="SERIOUR MASS 2kg" />
                                                    </a>
                                                </div>
                                                <div className="lp-post-content">
                                                    <ul className="lp-post-rating">
                                                        <li>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                            <i className="fas fa-star"></i>
                                                        </li>
                                                    </ul>
                                                    <h4 className="lp-post-title">
                                                        <a href="">SERIOUR MASS 2kg</a>
                                                    </h4>
                                                    <span className="post-price">Tk 49.99</span>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="widget">
                                    <h4 className="sidebar-title">Product tags</h4>
                                    <ul className="Product-tag-list">
                                        <li>
                                            <a href="">medicine</a>
                                        </li>
                                        <li>
                                            <a href="">Protein</a>
                                        </li>
                                        <li>
                                            <a href="">Supplement</a>
                                        </li>
                                    </ul>
                                </div>
                            </aside>
                        </div>
                    </div>
                </div>
            </div>
        </main>


    );
}
export default Shop;