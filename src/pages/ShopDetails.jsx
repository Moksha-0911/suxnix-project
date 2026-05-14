import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import "../styles/Shop.css";
import "../styles/ShopDetails.css";
import videoshapeone from "../assets/images/video_shape01.avif";
import videoshapetwo from "../assets/images/video_shape02.avif";
import shopDetailsThumb03 from "../assets/images/shop-details-thumb03.webp";
import shopDetailsThumb04 from "../assets/images/shop-details-thumb04.webp";
import shopDetailsThumb06 from "../assets/images/shop-details-thumb06.webp";
import shopDetailsThumb07 from "../assets/images/shop-details-thumb07.webp";

const ShopDetails = () => {
    const { addToCart, updateQuantity, cartItems } = useCart();
    const navigate = useNavigate();
    const [mainImage, setMainImage] = useState(shopDetailsThumb03);
    const [quantity, setQuantity] = useState(1);

    const productData = {
        id: 7827143852089,
        title: "Antiaging and Longevity",
        price: 49.99,
        image: shopDetailsThumb03
    };

    const thumbnails = [
        shopDetailsThumb03,
        shopDetailsThumb04,
        shopDetailsThumb06,
        shopDetailsThumb07
    ];

    const handleThumbnailClick = (img) => {
        setMainImage(img);
    };

    const handleQuantityChange = (type) => {
        if (type === 'inc') setQuantity(prev => prev + 1);
        if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
    };

    const [activeTab, setActiveTab] = useState('description');

    return (
        <main>
            <section className="breadcrumb-area">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-10">
                            <div className="breadcrumb-content">
                                <h2 className="breadcrumb-title">SHOP DETAILS</h2>
                                <nav className="breadcrumb-trail">
                                    <ul className="breadcumb">
                                        <li className="breadcrumb-item">
                                            <a href="/">
                                                <span>Home</span>
                                            </a>
                                        </li>
                                        <li className="breadcrumb-item">
                                            <span>Shop Details</span>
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

            <section className="shop-details-area pt-120 pb-120">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="shop-details-thumb-wrap">
                                {/* Main Image */}
                                <div className="shop-details-main-img">
                                    <img src={mainImage} alt="Product Details" className="img-fluid" />
                                </div>
                                {/* Thumbnails */}
                                <div className="shop-details-thumbnails">
                                    {thumbnails.map((img, index) => (
                                        <div 
                                            key={index} 
                                            onClick={() => handleThumbnailClick(img)}
                                            className={`thumbnail-item ${mainImage === img ? 'active' : 'inactive'}`}
                                        >
                                            <img src={img} alt={`Thumbnail ${index + 1}`} className="img-fluid" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        <div className="col-lg-6">
                            <div className="shop-details-content-wrapper">
                                <h2 className="title" style={{fontFamily:"'Oswald',sans-serif",fontWeight:"500",fontSize:"40px",color:"#222222"}}>Antiaging and Longevity</h2>
                                
                                <div className="vendor-info">
                                    <span>Vendor: <strong>Fashion Shofy Ecommerce</strong></span>
                                    <span>|</span>
                                    <div className="shop-details-rating">
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star"></i>
                                        <i className="fas fa-star-half-alt"></i>
                                    </div>
                                    <span>(4.5)</span>
                                    <span>|</span>
                                </div>
                                
                                <div className="product-id">
                                    <p>Id : 7827143852089</p>
                                </div>

                                <div className="shop-details-price">
                                    <h3 className="price" style={{fontWeight:"500",fontSize:"35px",color:"#222222",letterSpacing:"1px"}}>TK 49.99</h3>
                                    <span className="instock-text">- INSTOCK</span>
                                </div>

                                <p className="content">
                                    The true strength of Suxnix : Whey Protein Isolates (WPIs) are the purest form of whey protein that currently exists. WPIs are costly to use, but rate among the best...
                                </p>

                                <ul className="product-features">
                                    <li>
                                        <i className="fas fa-arrow-alt-circle-right"></i> Title: Default Title
                                    </li>
                                    <li>
                                        <i className="fas fa-arrow-alt-circle-right"></i> Vendor: Fashion Shofy Ecommerce
                                    </li>
                                    <li>
                                        <i className="fas fa-arrow-alt-circle-right"></i> Type: Supplement
                                    </li>
                                </ul>

                                <div className="shop-details-qty-wrapper">
                                    <div className="cart-plus-minus">
                                        <div className="dec qtybutton" onClick={() => handleQuantityChange('dec')}>-</div>
                                        <input type="text" value={quantity} readOnly />
                                        <div className="inc qtybutton" onClick={() => handleQuantityChange('inc')}>+</div>
                                    </div>
                                    <button 
                                        className="add-to-cart-btn"
                                        onClick={() => {
                                            for(let i=0; i<quantity; i++) {
                                                addToCart(productData);
                                            }
                                        }}
                                    >
                                        ADD TO CART
                                    </button>
                                </div>
                                
                                <div className="product-meta-wrapper">
                                    <div className="meta-item">
                                        <span className="meta-label">Tags:</span> 
                                        <div className="meta-tags">
                                            <button>medicine</button>
                                            <button>Protin</button>
                                        </div>
                                    </div>
                                    <div className="meta-item">
                                        <span className="meta-label">Categories:</span> 
                                        <div className="meta-tags">
                                            <button>Nutrition</button>
                                            <button>Protein</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="product-desc-wrap">
                                <ul className="nav nav-tabs" id="myTab" role="tablist">
                                    <li className="nav-item" role="presentation">
                                        <button 
                                            className={`nav-link ${activeTab === 'description' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('description')}
                                        >
                                            Description
                                        </button>
                                    </li>
                                    <li className="nav-item" role="presentation">
                                        <button 
                                            className={`nav-link ${activeTab === 'info' ? 'active' : ''}`}
                                            onClick={() => setActiveTab('info')}
                                        >
                                            Additional Information
                                        </button>
                                    </li>
                                </ul>
                                <div className="tab-content" id="myTabContent">
                                    {activeTab === 'description' && (
                                        <div className="tab-pane fade show active" id="description" role="tabpanel">
                                            <div className="product-description">
                                                <h4 className="title" style={{fontFamily:"'Oswald',sans-serif",fontWeight:"500"}}>THE TRUE STRENGTH OF SUXNIX :</h4>
                                                <p style={{marginTop:"0"}}>Whey Protein Isolates (WPIs) are the purest form of whey protein that currently exists. WPIs are costly to use, but rate among the best proteins that money can buy. That's why they're the first ingredient you read on the Gold Standard 100% Whey™ label. By using WPI as the primary ingredient along with premium ultra-filtered whey protein concentrate (WPC), we're able to pack 24 grams of protein into every serving to support your muscle building needs after training. ON'attention to detail also extends to mixability. This superior quality powder has been instantized to mix easliy using a shaker cup or just a glass and spoon. There's no doubt that this is the standard by which all other whey proteins are measured.</p>
                                                <h4 className="title" style={{fontFamily:"'Oswald',sans-serif",fontWeight:"500"}}>SUXNIX THE BASICS :</h4>
                                                <ul>
                                                    <li>82% Protein by Weight (24g of Protein Per 31.5g Serving Size).</li>
                                                    <li>Whey Protein Isolates (WPI) Main Ingredient.</li>
                                                    <li>Whey Protein Micro-functions from Whey Protein Isolate and Ultra-Filtered Whey Protein Concentrate.</li>
                                                    <li>Over 4g of Naturally Occurring Glutamine & Glutamic Acid in Each Serving.</li>
                                                    <li>More than 5g of the Naturally Occurring Branched Chain Amino Acids (BCAAs) Leucine, Isoleucine, and Valine in Each Serving.</li>
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                    {activeTab === 'info' && (
                                        <div className="tab-pane fade show active" id="info" role="tabpanel">
                                            <div className="product-info-list">
                                                <h4 className="title">ADDITIONAL INFORMATION</h4>
                                                <table className="table">
                                                    <tbody>
                                                        <tr>
                                                            <th scope="row">Calories</th>
                                                            <td>110</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Total Fat</th>
                                                            <td>1kg</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Saturated Fat</th>
                                                            <td>0.5g</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Cholesterol</th>
                                                            <td>40mg</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Total Carbohydrate</th>
                                                            <td>2g</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Protein</th>
                                                            <td>24g</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Total Sugars</th>
                                                            <td>2g</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Sodium</th>
                                                            <td>100mg</td>
                                                        </tr>
                                                        <tr>
                                                            <th scope="row">Calcium</th>
                                                            <td>140mg</td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="related-products-area pb-120">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="section-title mb-50">
                                <h2 className="title" style={{textAlign:"left"}}>RELATED PRODUCTS</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-6">
                            <div className="related-product-item">
                                <div className="product-thumb">
                                    <img src={shopDetailsThumb03} alt="" />
                                </div>
                                <div className="product-content">
                                    <h4 className="title"><a href="#">SERIOUR MASS 2KG</a></h4>
                                    <span className="price"style={{marginTop:"0"}}>Tk 49.99</span>
                                    <div className="rating">
                                        <span>(0)</span>
                                    </div>
                                    <div className="product-action" style={{ display: 'flex', alignItems: 'center' }}>
                                        <button 
                                            className="cart-btn"
                                            onClick={() => addToCart({
                                                id: 1,
                                                title: "SERIOUR MASS 2KG",
                                                price: 49.99,
                                                image: shopDetailsThumb03
                                            })}
                                        >
                                            <i className="fas fa-shopping-basket"></i>
                                        </button>
                                        <button 
                                            className="buy-now-btn"
                                            onClick={() => {
                                                addToCart({
                                                    id: 1,
                                                    title: "SERIOUR MASS 2KG",
                                                    price: 49.99,
                                                    image: shopDetailsThumb03
                                                });
                                                navigate('/cart');
                                            }}
                                        >
                                            Buy Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="related-product-item">
                                <div className="product-thumb">
                                    <img src={shopDetailsThumb04} alt="" />
                                </div>
                                <div className="product-content">
                                    <h4 className="title"><a href="#">WHEY PROTEIN POWDER</a></h4>
                                    <span className="price"style={{marginTop:"0"}}>Tk 49.99</span>
                                    <div className="rating">
                                        <span>(0)</span>
                                    </div>
                                    <div className="product-action" style={{ display: 'flex', alignItems: 'center' }}>
                                        <button 
                                            className="cart-btn"
                                            onClick={() => addToCart({
                                                id: 2,
                                                title: "WHEY PROTEIN POWDER",
                                                price: 49.99,
                                                image: shopDetailsThumb04
                                            })}
                                        >
                                            <i className="fas fa-shopping-basket"></i>
                                        </button>
                                        <button 
                                            className="buy-now-btn"
                                            onClick={() => {
                                                addToCart({
                                                    id: 2,
                                                    title: "WHEY PROTEIN POWDER",
                                                    price: 49.99,
                                                    image: shopDetailsThumb04
                                                });
                                                navigate('/cart');
                                            }}
                                        >
                                            Buy Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="related-product-item">
                                <div className="product-thumb">
                                    <img src={shopDetailsThumb06} alt="" />
                                </div>
                                <div className="product-content">
                                    <h4 className="title"><a href="#">SERIOUR MASS 2KG</a></h4>
                                    <span className="price" style={{marginTop:"0"}}>Tk 49.99</span>
                                    <div className="rating">
                                        <span>(0)</span>
                                    </div>
                                    <div className="product-action" style={{ display: 'flex', alignItems: 'center' }}>
                                        <button 
                                            className="cart-btn"
                                            onClick={() => addToCart({
                                                id: 3,
                                                title: "SERIOUR MASS 2KG",
                                                price: 49.99,
                                                image: shopDetailsThumb06
                                            })}
                                        >
                                            <i className="fas fa-shopping-basket"></i>
                                        </button>
                                        <button 
                                            className="buy-now-btn"
                                            onClick={() => {
                                                addToCart({
                                                    id: 3,
                                                    title: "SERIOUR MASS 2KG",
                                                    price: 49.99,
                                                    image: shopDetailsThumb06
                                                });
                                                navigate('/cart');
                                            }}
                                        >
                                            Buy Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ShopDetails;
